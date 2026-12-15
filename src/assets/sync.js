'use strict';
/* Optional sync between computers, through one secret gist in the person's own GitHub account.
   The token stays in this browser. Nothing is sent anywhere unless sync has been connected.

   How merging works: each computer remembers the last version both sides agreed on (base). A sync reads the
   gist, works out what changed here and what changed there since base, keeps both, and writes the result back.
   Every write carries a counter per computer (v), so a computer can tell whether the gist already includes
   everything it knew about. If it doesn't, base isn't trusted and the two sides are combined without deleting. */
(() => {
  const SK = 'cpho.sync', FILE = 'cpho-progress.json', API = 'https://api.github.com';
  const load = () => { try { return JSON.parse(localStorage.getItem(SK) || 'null'); } catch (e) { return null; } };
  const store = c => localStorage.setItem(SK, JSON.stringify(c));
  const clone = x => JSON.parse(JSON.stringify(x));
  const isO = x => !!x && typeof x === 'object' && !Array.isArray(x);

  /* ---------- merging ---------- */
  const empty = x => x == null || x === '' || (Array.isArray(x) ? x.every(empty) : isO(x) && Object.values(x).every(empty));
  function eq(a, b) {
    if (a === b || (empty(a) && empty(b))) return true;
    if (Array.isArray(a) && Array.isArray(b)) return a.length === b.length && a.every((x, i) => eq(x, b[i]));
    if (isO(a) && isO(b)) return [...new Set([...Object.keys(a), ...Object.keys(b)])].every(k => eq(a[k], b[k]));
    return false;
  }
  function merge(o, a, b, key) { // o: last agreed, a: here, b: there
    if (eq(a, b)) return a === undefined ? b : a;
    if (eq(b, o)) return a;
    if (eq(a, o)) return b;
    if (!(Array.isArray(a) && Array.isArray(b)) && !(isO(a) && isO(b))) { // deleted on one side, changed on the other: keep the change
      if (empty(a)) return b;
      if (empty(b)) return a;
    }
    if (Array.isArray(a) && Array.isArray(b)) {
      const was = Array.isArray(o) ? o : [];
      if (key === 'steps' || key === 'flag') return [...new Set([...a, ...b])].filter(x => !was.includes(x) || (a.includes(x) && b.includes(x)));
      return a.length === b.length ? a.map((x, i) => merge(was[i], x, b[i])) : a;
    }
    if (isO(a) && isO(b)) {
      if (a.d && b.d && a.n != null && b.n != null) { // an attempt or a mistake: the later one wins
        const [last, first] = b.d > a.d || (b.d === a.d && b.n > a.n) ? [b, a] : [a, b], out = { ...first };
        for (const k in last) if (!empty(last[k]) || empty(out[k])) out[k] = last[k];
        out.n = Math.max(a.n, b.n); return out;
      }
      const out = {}, was = isO(o) ? o : {};
      for (const k of new Set([...Object.keys(a), ...Object.keys(b)])) { const x = merge(was[k], a[k], b[k], k); if (x !== undefined) out[k] = x; }
      return out;
    }
    return a;
  }

  /* ---------- between the page's data and the synced copy. The timer and the theme stay on each computer. ---------- */
  const out = () => ({ sess: S.sess, p: S.p, papers: S.papers, long: S.long, exam: S.set.exam, m: Object.fromEntries(S.m.map(x => [x.ref || x.id, x])) });
  function apply(x) {
    for (const k of ['sess', 'p', 'papers', 'long']) patch(S[k], x[k] || {});
    if (x.exam) S.set.exam = x.exam;
    const list = Object.values(x.m || {}), have = Object.fromEntries(S.m.map(m => [m.ref || m.id, m]));
    const next = list.map(m => { const h = have[m.ref || m.id]; return h ? patch(h, m) : m; }).sort((a, b) => (a.d < b.d ? 1 : a.d > b.d ? -1 : 0));
    S.m.splice(0, S.m.length, ...next);
    quiet = true; save(); quiet = false;
  }

  /* ---------- GitHub ---------- */
  async function api(token, method, path, body) {
    const r = await fetch(API + path, { method, cache: 'no-store', headers: { Authorization: 'Bearer ' + token, Accept: 'application/vnd.github+json', ...(body ? { 'Content-Type': 'application/json' } : {}) }, body: body && JSON.stringify(body) });
    if (!r.ok) throw Object.assign(new Error('GitHub ' + r.status), { status: r.status });
    return r.json();
  }
  const pack = (v, data) => ({ files: { [FILE]: { content: JSON.stringify({ app: 'cpho', v, data }) } } });
  function unpack(g) {
    const f = g.files && g.files[FILE]; if (!f || f.truncated) throw Object.assign(new Error('file'), { status: 'file' });
    let x; try { x = JSON.parse(f.content); } catch (e) { /* handled below */ }
    if (!x || x.app !== 'cpho' || !isO(x.data)) throw Object.assign(new Error('file'), { status: 'file' });
    return { v: x.v || {}, data: x.data };
  }
  const why = e => ({ 401: 'GitHub no longer accepts this token. It may have expired. Make a new one and connect again.', 403: 'GitHub refused for now, probably because of too many requests. It will try again by itself.', 429: 'GitHub refused for now, probably because of too many requests. It will try again by itself.', 404: 'The progress file can\'t be found or changed. The gist may have been deleted, or the token may lack the Gists permission.', file: 'The progress file in your gist is damaged, so nothing was changed. Open the gist\'s revisions on GitHub to restore an older version.' }[e.status] || 'GitHub can\'t be reached. Progress is saved on this computer and will sync later.');

  /* ---------- one sync ---------- */
  let quiet = false, timer = null, wrote = 0, pulled = 0, leaving = false, touched = false, running = null, again = false, problem = '';
  const lock = f => (navigator.locks ? navigator.locks.request('cpho-sync', f) : f());
  const max = (a, b) => { const v = { ...a }; for (const k in b) v[k] = Math.max(v[k] || 0, b[k]); return v; };
  async function once() {
    let c = load(); if (!c) return false;
    const there = unpack(await api(c.token, 'GET', '/gists/' + c.gist)); pulled = Date.now();
    c = load(); if (!c) return false;
    let base = c.base || {}, bv = c.v || {};
    if (c.pend && (there.v[c.dev] || 0) >= c.pend.v[c.dev]) { base = c.pend.data; bv = c.pend.v; }
    if (Object.keys(bv).some(k => (there.v[k] || 0) < bv[k])) base = {};
    const here = out(), both = merge(base, here, there.data) || {}, news = !eq(both, here), v = max(there.v, bv), snap = clone(both), send = !eq(both, there.data);
    apply(both);
    if (send) {
      v[c.dev] = Math.max(v[c.dev] || 0, c.pend ? c.pend.v[c.dev] : 0) + 1;
      c.pend = { v, data: snap }; store(c); wrote = Date.now();
      await api(c.token, 'PATCH', '/gists/' + c.gist, pack(v, snap));
      if (!(c = load())) return false;
    }
    Object.assign(c, { base: snap, v, last: Date.now() }); delete c.pend; store(c);
    return news;
  }
  async function run() {
    if (!load()) return; if (running) { again = true; return running; }
    clearTimeout(timer); timer = null; show('Syncing');
    running = lock(once).then(news => { problem = ''; if (news) refresh(); }, e => { problem = why(e); if (![401, 404, 'file'].includes(e.status)) timer = setTimeout(run, 6e4); });
    await running; running = null; show(); if (again) { again = false; later(); }
  }
  const dirty = c => !eq(out(), c.base || {}) && !(c.pend && eq(out(), c.pend.data));
  function later() { const c = load(); if (c && !timer && !problem) timer = setTimeout(() => { timer = null; run(); }, Math.max(4e3, wrote + 15e3 - Date.now())); }
  function flush() { // the page is closing: send what's here without waiting for an answer
    const c = load(); if (!c || leaving || running || !dirty(c)) return;
    const v = max(c.v || {}, c.pend ? c.pend.v : {}), data = clone(out()); v[c.dev] = (v[c.dev] || 0) + 1;
    const body = JSON.stringify(pack(v, data)); if (body.length > 6e4) return;
    c.pend = { v, data }; store(c); clearTimeout(timer); timer = null;
    fetch(API + '/gists/' + c.gist, { method: 'PATCH', keepalive: true, headers: { Authorization: 'Bearer ' + c.token, 'Content-Type': 'application/json' }, body }).catch(() => {});
  }

  /* ---------- what the person sees ---------- */
  function show(s) {
    const el = $('#sync'), c = load(); if (el) { el.hidden = !c; if (c) { el.textContent = s || (problem ? 'Not synced' : dirty(c) ? 'Saving' : 'Synced'); el.title = problem; } }
    if (document.body.dataset.page === 'guide') panel();
  }
  function refresh() { // progress arrived from another computer
    const c = load(), sig = c && JSON.stringify(c.v); let seen = sig; // refresh once per version, so a page can never loop
    try { seen = sessionStorage.getItem('cpho.seen'); sessionStorage.setItem('cpho.seen', sig); } catch (e) { /* no session storage: ask instead */ }
    if (!touched && document.body.dataset.page !== 'drill' && seen !== sig) { leaving = true; location.reload(); return; }
    if ($('#news')) return;
    const n = document.createElement('div'); n.id = 'news'; n.className = 'news'; n.setAttribute('role', 'status'); n.innerHTML = 'Progress from another computer is in. <button class="btn small">Show it</button>';
    $('button', n).onclick = () => { leaving = true; location.reload(); }; document.body.append(n);
  }
  let ask = null; // a token that works but has no progress file yet
  const form = `<form id="syncform"><input type="text" name="username" value="cpho-sync" autocomplete="username" hidden><div class="row"><label class="f" style="flex:1 1 18rem">Token<input type="password" name="password" autocomplete="current-password" required placeholder="github_pat_..."></label><button class="btn main" style="align-self:flex-end">Connect</button></div></form>`;
  function panel(msg) {
    const el = $('#syncbox'), c = load(); if (!el) return;
    if (c) el.innerHTML = `<p><b>${problem ? 'Sync has a problem' : 'Sync is on'}</b>${c.user ? ` for ${esc(c.user)}` : ''}. ${problem ? esc(problem) : c.last ? `Last synced ${new Date(c.last).toLocaleString('en-CA', { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit', hourCycle: 'h23' })}.` : ''}</p><p class="muted">Your progress file: <a href="https://gist.github.com/${esc(c.gist)}" target="_blank" rel="noopener">gist.github.com/${esc(c.gist)}</a></p>${problem && /token/.test(problem) ? form : ''}<div class="row"><button class="btn" data-now>Sync now</button><button class="btn" data-off>Disconnect this computer</button><button class="btn no" data-wipe>Disconnect and erase this computer</button></div>`;
    else if (ask) el.innerHTML = `<p><b>The token works, but this GitHub account has no progress file that it can see.</b></p><p>Is this the first computer you're connecting?</p><p><button class="btn main" data-first>Yes, start syncing from here</button></p><form id="gistform"><p>If another computer is already connected, copy the progress file's link from its Guide page:</p><div class="row"><input name="g" required aria-label="Progress file link" placeholder="gist.github.com/..." style="flex:1 1 18rem"><button class="btn">Use that file</button></div></form>`;
    else el.innerHTML = form;
    if (msg) el.insertAdjacentHTML('beforeend', `<p class="say wrong" role="alert">${esc(msg)}</p>`);
  }
  const fail = e => (e.status === 401 ? 'GitHub didn\'t accept that token. Copy it again, or make a new one.' : e.status === 403 || e.status === 404 || e.status === 422 ? 'The token works but can\'t save gists. Make a new one with the Gists permission set to read and write.' : e.status === 'file' ? 'That gist doesn\'t hold progress from this site.' : 'GitHub can\'t be reached. Check your connection and try again.');
  async function join(token, g) {
    const old = load();
    store({ token, gist: g.id, user: g.owner && g.owner.login, dev: (old && old.dev) || newId(), ...(old && old.gist === g.id ? { base: old.base, v: old.v, pend: old.pend } : {}) });
    ask = null; problem = ''; await run(); if (!problem) { leaving = true; location.reload(); }
  }
  async function connect(token) {
    const old = load(); if (old) { const g = await api(token, 'GET', '/gists/' + old.gist); unpack(g); return join(token, g); }
    let found = [];
    for (let p = 1; p <= 5; p++) { const l = await api(token, 'GET', `/gists?per_page=100&page=${p}`); found.push(...l.filter(g => g.files && g.files[FILE])); if (l.length < 100) break; }
    found.sort((a, b) => (a.created_at < b.created_at ? -1 : 1));
    if (found.length) return join(token, found[0]);
    ask = token; panel();
  }
  const busy = async f => { const el = $('#syncbox'); $$('button,input', el).forEach(b => (b.disabled = true)); try { await f(); } catch (e) { panel(fail(e)); } };
  const box = $('#syncbox');
  if (box) {
    box.addEventListener('submit', e => {
      e.preventDefault();
      if (e.target.id === 'syncform') { const t = e.target.password.value.trim(); busy(() => connect(t)); }
      if (e.target.id === 'gistform') { const id = (e.target.g.value.match(/([0-9a-f]{20,})\W*$/i) || [])[1]; if (!id) return panel('That doesn\'t look like a gist link.'); const t = ask; busy(async () => { const g = await api(t, 'GET', '/gists/' + id); unpack(g); await join(t, g); }); }
    });
    box.addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b) return;
      if (b.dataset.first != null) { const t = ask; busy(async () => join(t, await api(t, 'POST', '/gists', { description: 'CPhO study progress. The site reads and writes this file, so leave it as it is.', public: false, ...pack({}, {}) }))); }
      if (b.dataset.now != null) { problem = ''; run(); }
      if (b.dataset.off != null || b.dataset.wipe != null) {
        const wipe = b.dataset.wipe != null;
        (async () => {
          await run(); const c = load(), risk = problem || (c && dirty(c));
          if (!confirm(`${risk ? 'Warning: the latest progress on this computer has NOT reached GitHub.\n\n' : ''}${wipe ? 'Remove the token and the progress stored on this computer? The copy on GitHub and your other computers are not affected.' : 'Stop syncing on this computer? Its progress stays here, and the copy on GitHub is not affected.'}`)) return;
          leaving = true; localStorage.removeItem(SK); if (wipe) localStorage.removeItem(KEY); location.reload();
        })();
      }
    });
  }

  /* ---------- when to sync ---------- */
  for (const t of ['pointerdown', 'keydown']) addEventListener(t, () => { touched = true; }, true);
  addEventListener('click', e => { const a = e.target.closest && e.target.closest('a[href]'); if (a && a.origin === location.origin && !a.target && !e.ctrlKey && !e.metaKey && !e.shiftKey) { leaving = true; setTimeout(() => { leaving = false; }, 2e3); } }, true);
  let hid = 0;
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') { hid = Date.now(); flush(); } else { leaving = false; if (Date.now() - hid > 6e4) touched = false; if (Date.now() - pulled > 2e4) run(); } });
  addEventListener('pageshow', e => { leaving = false; if (e.persisted) run(); });
  addEventListener('online', () => { problem = ''; run(); });
  window.cphoSaved = () => { if (quiet) return; later(); if (!running) show(); };
  show(); run();
})();
