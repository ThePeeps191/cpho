'use strict';
/* Progress lives in this browser (localStorage). sync.js can also keep a copy in the person's own GitHub account. */
const $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)];
const base = document.body.dataset.base || '', params = new URLSearchParams(location.search);
const KEY = 'cpho.v1', DAY = 864e5, EXAM0 = '2027-04-07';
const fresh = () => ({ sess: {}, p: {}, m: [], papers: {}, long: {}, set: { exam: EXAM0 }, timer: null });
let S = fresh(), canSave = true;
try { S = Object.assign(fresh(), JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) { canSave = false; }
function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); if (window.cphoSaved) window.cphoSaved(); } catch (e) { if (canSave) alert('This browser is blocking saved data, so your progress will be lost when you close the page. Turn off private browsing for this site.'); canSave = false; } }
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

/* ---------- dates ---------- */
const at = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const plus = (s, n) => { const d = at(s); d.setDate(d.getDate() + n); return iso(d); };
const gap = (a, b) => Math.round((at(b) - at(a)) / DAY);
const today = () => params.get('now') || iso(new Date());
const say = (s, o = { month: 'short', day: 'numeric' }) => at(s).toLocaleDateString('en-CA', o);
const days = n => n === 0 ? 'today' : n === 1 ? 'tomorrow' : `${n} days`;

/* ---------- the plan, moved to fit the exam date ---------- */
const exam = () => S.set.exam || EXAM0;
const L = Object.fromEntries(SITE.lessons.map(l => [l.id, l]));
function weeks() {
  const shift = Math.round(gap(EXAM0, exam()) / 7), drop = shift < 0 ? ['w12', 'w14', 'w11'].slice(0, -shift) : [];
  let cut = 0; const out = [];
  for (const w of SITE.plan) {
    if (drop.includes(w.id)) { cut++; continue; }
    if (w.id === 'w10') for (let i = 0; i < shift; i++) out.push({ id: 'x' + i, start: plus(w.start, 7 * i), title: 'Spare week', goal: 'The exam is later than the plan assumed. Use this week to finish anything left over, or rest.', sessions: [] });
    out.push({ ...w, start: w.shift ? plus(w.start, 7 * (shift > 0 ? shift : -cut)) : w.start });
  }
  return out;
}
const allSessions = ws => ws.flatMap(w => w.sessions.map(s => ({ ...s, week: w })));
const isDone = id => !!(S.sess[id] && S.sess[id].done);
function setDone(s, on) {
  const r = S.sess[s.id] ||= { steps: [] };
  r.done = on ? today() : null; if (on) r.steps = s.steps.map((_, i) => i); else r.steps = [];
  save();
}
const weekOf = (ws, d) => { let k = 0; ws.forEach((w, i) => { if (w.start <= d) k = i; }); return k; };
const mins = m => m < 60 ? `${m} min` : m % 60 ? `${Math.floor(m / 60)} h ${m % 60} min` : `${m / 60} h`;

/* ---------- problems and mistakes ---------- */
const refLink = r => {
  let m;
  if ((m = r.match(/^(\w\d)-(\d+)$/)) && L[m[1]]) return { t: `${L[m[1]].title}, problem ${m[2]}`, h: `lessons/${m[1]}.html#${r}`, topic: m[1] };
  if ((m = r.match(/^(L\d+)-(\d)$/))) { const l = SITE.longs.find(x => x.id === m[1]); return { t: `${l.title}, part ${'abcdef'[m[2]]}`, h: `long.html#${m[1]}`, topic: l.topics[0] }; }
  if ((m = r.match(/^(cap|fma)(\w+)-(q|b)(\d+)$/))) { const id = m[1] + m[2], map = SITE.map[id]; return { t: `${m[1] === 'cap' ? 'CAP' : 'F=ma'} ${m[2]}, ${m[3] === 'q' ? 'question' : 'long problem'} ${m[4]}`, h: `paper.html?id=${id}`, topic: map && (m[3] === 'q' ? map.mc : map.long)[m[4] - 1] }; }
  return { t: 'Your note', h: null };
};
const newId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 5);
function miss(ref, why) {
  let x = S.m.find(m => m.ref === ref);
  if (!x) S.m.unshift(x = { id: newId(), ref, note: '', why: '', n: 0 });
  Object.assign(x, { d: today(), due: plus(today(), 7), stage: 0, n: (x.n || 0) + 1, gone: false }); if (why) x.why = why;
}
function record(id, ok) {
  const r = S.p[id] ||= { n: 0 }; r.n++; r.ok = ok; r.d = today(); if (ok) r.ever = true; else miss(id);
  save();
}
/* ---------- answer keys ----------
   F=ma keys are AAPT's official ones and ship with the site, lightly scrambled so the source doesn't spoil them.
   CAP keys are unofficial (solved by AI and checked), with a short note on each question: src/data/cpho-cap-keys.json. */
const LET = 'ABCDEF';
const CK = SITE.ck || {};
function keyOf(id) {
  const f = SITE.fk && SITE.fk[id];
  if (f) return { k: [...f.k].map((c, i) => ((c.charCodeAt(0) - 65 - 7 * i - 3) % 26 + 52) % 26), o: Array(f.k.length).fill(5), why: [], unsure: f.u || [], alt: f.alt || {}, official: true };
  const c = CK[id];
  if (!c || !c.k) return null;
  return { k: [...c.k].map(x => LET.indexOf(x)), o: [...(c.o || '')].map(Number), why: c.w || [], unsure: c.u || [], alt: c.alt || {}, official: !!c.official };
}
const accepts = (K, i, a) => a != null && (K.k[i] === a || (K.alt[i + 1] || '').includes(LET[a]));
const dueNow = () => S.m.filter(m => !m.gone && m.due <= today());
function status(l) {
  const got = k => k.filter(i => S.p[i] && S.p[i].ok).length, mc = got(l.mc), fr = got(l.fr);
  const tried = [...l.mc, ...l.fr].filter(i => S.p[i]).length;
  return { mc, fr, tried, done: mc >= Math.min(4, l.mc.length) && fr >= Math.min(2, l.fr.length) };
}
function weakest(n) {
  const w = {}; const add = (t, v) => { if (L[t] && L[t].mc.length) w[t] = (w[t] || 0) + v; };
  S.m.filter(m => !m.gone && m.ref).forEach(m => add(refLink(m.ref).topic, 2));
  SITE.lessons.forEach(l => [...l.mc, ...l.more].forEach(i => { if (S.p[i] && !S.p[i].ok) add(l.id, 1); }));
  return Object.entries(w).sort((a, b) => b[1] - a[1]).slice(0, n).map(x => x[0]);
}

/* ---------- clock in the top bar, shared by every page ---------- */
function startClock(min, label) { S.timer = { end: Date.now() + min * 6e4, label }; save(); tick(); }
function tick() {
  const c = $('#clock'); if (!c) return; const t = S.timer;
  c.classList.toggle('on', !!t); if (!t) return;
  const left = t.left != null ? t.left : t.end - Date.now(), a = Math.abs(Math.round(left / 1000)), h = Math.floor(a / 3600);
  $('span', c).textContent = `${left < 0 ? '+' : ''}${h ? h + ':' : ''}${String(Math.floor(a / 60) % 60).padStart(h ? 2 : 1, '0')}:${String(a % 60).padStart(2, '0')}`;
  c.title = t.label; c.classList.toggle('over', left < 0); $('[data-pause]', c).textContent = t.left != null ? 'Resume' : 'Pause';
}
$('#clock').addEventListener('click', e => {
  const t = S.timer; if (!t) return;
  if (e.target.dataset.pause != null) { if (t.left != null) { t.end = Date.now() + t.left; delete t.left; } else t.left = t.end - Date.now(); }
  if (e.target.dataset.stop != null) S.timer = null;
  save(); tick();
});
setInterval(tick, 500); tick();
$('#theme').addEventListener('click', () => { const d = document.documentElement, t = d.dataset.theme === 'dark' ? 'light' : 'dark'; d.dataset.theme = t; S.set.theme = t; save(); themeName(); });
const themeName = () => { $('#theme').textContent = document.documentElement.dataset.theme === 'dark' ? 'Light mode' : 'Dark mode'; }; themeName();
// Copy new data into the existing objects, so a page that is holding one of them keeps working.
function patch(t, x) {
  if (t === x) return t;
  if (Array.isArray(t)) { t.splice(0, t.length, ...x); return t; }
  for (const k of Object.keys(t)) if (!(k in x)) delete t[k];
  for (const k of Object.keys(x)) { const a = t[k], b = x[k]; if (a && b && typeof a === 'object' && typeof b === 'object' && Array.isArray(a) === Array.isArray(b)) patch(a, b); else t[k] = b; }
  return t;
}
addEventListener('storage', e => { if (e.key === KEY && e.newValue) { patch(S, Object.assign(fresh(), JSON.parse(e.newValue))); tick(); } });

/* ---------- pages ---------- */
const P = {};

function tape(el, ws) {
  const total = allSessions(ws).reduce((a, s) => a + s.min, 0), done = allSessions(ws).filter(s => isDone(s.id)).reduce((a, s) => a + s.min, 0);
  const wi = weekOf(ws, today()), before = allSessions(ws.slice(0, wi)).reduce((a, s) => a + s.min, 0), cur = ws[wi].sessions.reduce((a, s) => a + s.min, 0);
  const into = Math.max(0, Math.min(7, gap(ws[wi].start, today()))) / 7, plan = today() < ws[0].start ? 0 : before + cur * into;
  const W = Math.max(300, el.clientWidth), pad = 12, x = m => pad + (W - 2 * pad) * m / total, y = 52, h = 46;
  let run = 0, dots = '', small = W < 620;
  const name = { w9: 'CCC', w13: small ? '' : 'First full paper', w16: 'CAP' };
  ws.forEach((w, i) => {
    run += w.sessions.reduce((a, s) => a + s.min, 0); const px = x(run);
    if (w.sessions.length) dots += `<circle class="dot ${done >= run ? 'in' : ''}" cx="${px.toFixed(1)}" cy="${y}" r="5.5"><title>${esc(w.title)}</title></circle>`;
    if (name[w.id]) dots += `<line class="lead" x1="${px}" x2="${px}" y1="${y - 10}" y2="18"/><text x="${px}" y="13" text-anchor="${i === ws.length - 1 ? 'end' : 'middle'}">${name[w.id]}</text>`;
  });
  el.innerHTML = `<svg viewBox="0 0 ${W} 96" height="96" role="img" aria-label="Study hours: ${(done / 60).toFixed(1)} of ${Math.round(total / 60)} done"><rect class="strip" x="0" y="${y - h / 2}" width="${W}" height="${h}"/><rect class="done" x="0" y="${y - h / 2}" width="${done ? x(done).toFixed(1) : 0}" height="${h}"/>${dots}<line class="now" x1="${x(plan)}" x2="${x(plan)}" y1="${y - h / 2 - 3}" y2="${y + h / 2 + 3}"/><text class="q" x="${Math.min(W - 2, Math.max(2, x(plan)))}" y="${y + h / 2 + 18}" text-anchor="${x(plan) > W - 60 ? 'end' : x(plan) < 60 ? 'start' : 'middle'}">plan, today</text></svg>
  <p class="muted">You've done ${(done / 60).toFixed(1)} of ${Math.round(total / 60)} hours. Each dot ends a week. The gaps are hours of study, so they stretch as the exam gets closer.</p>`;
}

const sessionSteps = s => `<ol class="steps">${s.steps.map(([m, t], i) => { const on = S.sess[s.id] && (S.sess[s.id].steps || []).includes(i); return `<li class="${on ? 'did' : ''}"><input type="checkbox" id="st${s.id}${i}" data-step="${i}" ${on ? 'checked' : ''}><label for="st${s.id}${i}">${t}</label><span class="min">${m} min</span></li>`; }).join('')}</ol>`;

P.today = () => {
  const main = $('#app'); let chosen = null;
  const draw = () => {
    const ws = weeks(), d = today(), wi = weekOf(ws, d), w = ws[wi], left = gap(d, exam()), todo = allSessions(ws.slice(0, wi)).filter(s => !isDone(s.id));
    const open = w.sessions.filter(s => !isDone(s.id)), ready = open.filter(s => !s.after || isDone(s.after));
    const s = w.sessions.find(x => x.id === chosen) || ready[0] || open[0];
    const head = left > 0 ? `${left} ${left === 1 ? 'day' : 'days'} until CAP${exam() === EXAM0 ? ', if it falls on April 7' : ''}.` : left === 0 ? 'CAP is today. Good luck.' : 'CAP is done.';
    const n = w.sessions.length, dn = n - open.length, due = dueNow().length;
    const chk = [['fma2024', 15, 'F=ma 2024', 'w9'], ['cap2022', 17, 'CAP 2022 multiple choice', 'w11'], ['cap2025', 20, 'CAP 2025 multiple choice', 'w14']].filter(c => ws.some(x => x.id === c[3])).map(([id, t, nm, wk]) => { const r = S.papers[id], sc = r && r.saved && r.score != null ? r.score : null; return `<div><dt><a href="paper.html?id=${id}&amp;mode=${id === 'cap2025' ? 'full' : 'mc'}">${nm}</a><br><span class="muted">week of ${say(ws.find(x => x.id === wk).start)}</span></dt><dd>${sc == null ? `aim for ${t}` : `${sc} of 25`}</dd></div>`; }).join('');
    const stand = () => {
      const done = Object.entries(S.papers).filter(([id, r]) => r.saved && r.score != null && id.startsWith('cap')).sort((a, b) => (a[1].saved < b[1].saved ? 1 : -1)).slice(0, 3), focus = weakest(3);
      if (!done.length && !focus.length) return '';
      return `<section><h2>Where you stand</h2>${done.length ? `<dl class="dates">${done.map(([id, r]) => `<div><dt><a href="paper.html?id=${id}&amp;mode=mc">CAP ${id.slice(3)}</a><br><span class="muted">${say(r.saved)}</span></dt><dd>${r.score} of ${r.of}</dd></div>`).join('')}</dl><p class="muted" style="margin-top:.4rem">Camp level is roughly 18 or more out of 25, with solid long answers.</p>` : ''}${focus.length ? `<p><b>Focus on:</b> ${focus.map(t => `<a href="lessons/${t}.html">${esc(L[t].title)}</a>`).join(', ')}.</p>` : ''}</section>`;
    };
    main.innerHTML = `<h1>${at(d).toLocaleDateString('en-CA', { weekday: 'long', month: 'long', day: 'numeric' })}</h1>
      <p>${head} This week: <b>${esc(w.title)}</b>.</p><div class="tape"></div>
      ${todo.length && left > 0 ? `<div class="note"><p>${todo.length} ${todo.length === 1 ? 'session' : 'sessions'} from earlier weeks ${todo.length === 1 ? 'is' : 'are'} unfinished. Make up one extra a week at most, and skip it if you already pass that topic's checks. <a href="plan.html">See the plan</a></p></div>` : ''}
      <div class="two"><section class="sheet next" id="next">${s ? `<p class="muted">${isDone(s.id) ? 'Finished session' : 'Next session'}, ${mins(s.min)}</p><h2>${esc(s.title)}</h2>${s.after && !isDone(s.after) ? '<p class="muted">Do this after the paper it marks.</p>' : ''}${sessionSteps(s)}<div class="row">${isDone(s.id) ? `${ready.length ? `<button class="btn main" data-pick="${ready[0].id}">Next: ${esc(ready[0].title)}</button>` : ''}<button class="btn" data-undo>Mark as not done</button>` : `<button class="btn main" data-done>Mark session done</button><button class="btn" data-clock>Start a ${mins(s.min)} timer</button>`}</div>` : n ? `<h2>This week is finished.</h2><p>${esc(w.goal)}</p><p>${due ? `${due} ${due === 1 ? 'mistake is' : 'mistakes are'} due for another try. <a href="mistakes.html">Open the list</a>` : 'Rest, or go back to your other contests. Working ahead is fine too: <a href="plan.html">the plan has next week</a>.'}</p>` : `<h2>${esc(w.title)}</h2><p>${esc(w.goal)}</p>`}</section>
      <div class="side"><section><h2>This week, any day and any order: ${dn} of ${n}</h2><ul class="pick">${w.sessions.map(x => `<li><input type="checkbox" aria-label="${esc(x.title)}" data-sess="${x.id}" ${isDone(x.id) ? 'checked' : ''}><a href="#next" data-pick="${x.id}" class="${isDone(x.id) ? 'did' : ''}">${esc(x.title)}</a><span class="muted">${isDone(x.id) ? say(S.sess[x.id].done) : mins(x.min)}</span></li>`).join('')}</ul></section>
      <section><h2>Dates</h2><dl class="dates">${[['2027-02-17', 'CCC'], ['2027-04-06', 'Euclid'], [exam(), `CAP${exam() === EXAM0 ? ' (estimate)' : ''}`]].filter(x => x[0] >= d).map(x => `<div><dt>${x[1]}<br><span class="muted">${say(x[0], { weekday: 'short', month: 'short', day: 'numeric' })}</span></dt><dd>${days(gap(d, x[0]))}</dd></div>`).join('') || '<div><dt>Nothing left</dt><dd></dd></div>'}</dl><p class="muted" style="margin-top:.5rem">${exam() === EXAM0 ? 'No 2027 date was posted as of December 2026. ' : ''}<a href="guide.html#settings">${exam() === EXAM0 ? 'Set the real date' : 'Change the date'}</a> and the plan will move with it.</p></section>
      ${stand()}<section><h2>Checkpoints</h2><dl class="dates">${chk}</dl></section>
      <section id="nosync" hidden><h2>Other computers</h2><p>Your progress is only on this computer. <a href="guide.html#sync-setup">Set up sync</a></p></section>${due ? `<section><h2>Mistakes</h2><p>${due} due for another try. <a href="mistakes.html">Open the list</a></p></section>` : ''}</div></div>`;
    $('#nosync').hidden = !!localStorage.getItem('cpho.sync');
    tape($('.tape'), ws);
    main.onclick = e => {
      const t = e.target;
      if (t.dataset.done != null) { setDone(s, true); chosen = null; draw(); $('#next').scrollIntoView({ block: 'nearest' }); }
      if (t.dataset.undo != null) { setDone(s, false); chosen = s.id; draw(); }
      if (t.dataset.clock != null) startClock(s.min, s.title);
      if (t.dataset.pick) { chosen = t.dataset.pick; draw(); e.preventDefault(); $('#next').scrollIntoView({ block: 'nearest' }); }
    };
    main.onchange = e => {
      const t = e.target;
      if (t.dataset.sess) { setDone(w.sessions.find(x => x.id === t.dataset.sess), t.checked); chosen = null; draw(); }
      if (t.dataset.step) {
        const r = S.sess[s.id] ||= { steps: [] }, i = +t.dataset.step; r.steps = (r.steps || []).filter(x => x !== i); if (t.checked) r.steps.push(i);
        if (r.steps.length === s.steps.length) r.done ||= d; else r.done = null;
        chosen = s.id; save(); draw();
      }
    };
  };
  draw(); let rw = innerWidth; addEventListener('resize', () => { if (innerWidth !== rw) { rw = innerWidth; tape($('.tape'), weeks()); } });
};

P.plan = () => {
  const el = $('#app');
  const draw = keep => {
    const ws = weeks(), wi = weekOf(ws, today());
    el.innerHTML = ws.map((w, i) => {
      const dn = w.sessions.filter(s => isDone(s.id)).length, t = w.sessions.reduce((a, s) => a + s.min, 0), open = keep ? keep.includes(w.id) : i === wi;
      return `<details class="week ${i === wi ? 'now' : ''}" data-w="${w.id}" ${open ? 'open' : ''}><summary><span class="muted">${say(w.start)} to ${say(plus(w.start, 6))}</span><b>${esc(w.title)}</b><span class="${dn && dn === w.sessions.length ? 'tag ok' : 'muted'}">${w.sessions.length ? `${dn} of ${w.sessions.length} done, ${mins(t)}` : 'nothing planned'}</span></summary><div class="in"><p>${esc(w.goal)}</p>${w.sessions.map(s => `<div class="sess"><div class="head"><input type="checkbox" id="s${s.id}" data-sess="${s.id}" ${isDone(s.id) ? 'checked' : ''}><label for="s${s.id}"><h3>${esc(s.title)}</h3></label><span class="muted">${isDone(s.id) ? 'done ' + say(S.sess[s.id].done) : mins(s.min)}</span></div><ol>${s.steps.map(([m, x]) => `<li><span>${m} min</span><div>${x}</div></li>`).join('')}</ol></div>`).join('')}${w.extra ? `<p class="extra"><b>Extra, if you have time:</b> ${w.extra}</p>` : ''}</div></details>`;
    }).join('');
    el.onchange = e => { const id = e.target.dataset.sess; if (!id) return; setDone(allSessions(ws).find(s => s.id === id), e.target.checked); draw($$('details[open]', el).map(x => x.dataset.w)); const b = $(`[data-sess="${id}"]`); if (b) b.focus({ preventScroll: true }); };
  };
  draw();
};

P.lessons = () => $$('[data-status]').forEach(c => {
  const st = status(L[c.dataset.status]), l = L[c.dataset.status];
  c.innerHTML = st.done ? '<span class="tag ok">Passed</span>' : st.tried ? `<span class="tag mid">${st.mc + st.fr} of ${l.mc.length + l.fr.length} right</span>` : '<span class="muted">Not started</span>';
});

/* problems on lesson pages */
P.lesson = () => {
  const id = document.body.dataset.id, l = L[id];
  const rail = () => { const st = status(l), b = $('#railstat'); if (b) b.innerHTML = `${l.mc.length ? `Checks: ${st.mc} of ${l.mc.length}<br>` : ''}${l.fr.length ? `Written: ${st.fr} of ${l.fr.length}<br>` : ''}${st.done ? '<span class="tag ok">Passed</span>' : `<span class="muted">Pass with ${l.mc.length ? `${Math.min(4, l.mc.length)} checks and ` : ''}${Math.min(2, l.fr.length)} written</span>`}`; };
  const draw = p => {
    const r = S.p[p.id], st = $('.was', p); if (st) st.textContent = r ? (r.ok ? `solved ${say(r.d)}` : `missed ${say(r.d)}`) : '';
    $$('.self .btn', p).forEach(b => b.classList.toggle('on', !!r && (b.dataset.self === '1') === r.ok));
  };
  $$('.prob').forEach(p => {
    draw(p);
    p.addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b) return;
      if (b.dataset.o != null) {
        const ok = b.dataset.o === p.dataset.a; record(p.id, ok);
        $$('.opt', p).forEach(o => { o.disabled = true; if (o.dataset.o === p.dataset.a) o.classList.add('right'); }); if (!ok) b.classList.add('wrong');
        const m = $('.say', p); m.hidden = false; m.className = 'say ' + (ok ? 'right' : 'wrong'); m.textContent = ok ? 'Right.' : `The answer is ${'ABCDE'[p.dataset.a]}. Added to your mistakes.`;
        $('.reveal', p).hidden = false; $('[data-again]', p).hidden = false; draw(p); rail();
      }
      if (b.dataset.again != null) { $$('.opt', p).forEach(o => { o.disabled = false; o.classList.remove('right', 'wrong'); }); $('.say', p).hidden = true; $('.reveal', p).hidden = true; b.hidden = true; }
      if (b.dataset.show) { const t = $(`[data-box=${b.dataset.show}]`, p); t.hidden = !t.hidden; b.setAttribute('aria-expanded', String(!t.hidden)); if (b.dataset.show !== 'hint') $('.self', p).hidden = false; }
      if (b.dataset.self) { const ok = b.dataset.self === '1'; record(p.id, ok); const m = $('.say', p); m.hidden = false; m.className = 'say ' + (ok ? 'right' : 'wrong'); m.textContent = ok ? 'Marked as solved.' : 'Added to your mistakes. It will come back in a week.'; draw(p); rail(); }
    });
  });
  const pick = $('#realpick');
  $$('[data-real]').forEach(b => {
    const id = b.dataset.real, [, pid, kind, n] = id.match(/^(\w+)-(q|b)(\d+)$/), K = kind === 'q' && keyOf(pid);
    if (K && pick) {
      const paint = () => { const r = S.p[id]; b.classList.toggle('right', !!r && r.ok); b.classList.toggle('wrong', !!r && !r.ok); b.title = r ? (r.ok ? 'Right' : 'Missed') : 'Not tried'; };
      b.onclick = () => {
        const i = n - 1, open = pick.dataset.for === id && !pick.hidden;
        $$('[data-real]').forEach(x => x.classList.remove('at')); if (open) { pick.hidden = true; return; } b.classList.add('at');
        pick.dataset.for = id; pick.hidden = false;
        pick.innerHTML = `<p><b>${pid.slice(3)}, question ${n}.</b> Work it out from the paper, then choose your answer.</p><div class="ls">${Array.from({ length: Math.max(K.o[i] || 6, K.k[i] + 1) }, (_, j) => `<button class="ltr" data-pickj="${j}" aria-label="${LET[j]}">${LET[j]}</button>`).join('')}</div><div class="said" role="status"></div>`;
        pick.onclick = e => {
          const c = e.target.closest('[data-pickj]'); if (!c) return; const j = +c.dataset.pickj, ok = accepts(K, i, j);
          record(id, ok); paint(); $$('[data-pickj]', pick).forEach(x => { x.disabled = true; if (+x.dataset.pickj === K.k[i]) x.classList.add('right'); }); if (!ok) c.classList.add('wrong');
          $('.said', pick).innerHTML = `<p class="say ${ok ? 'right' : 'wrong'}">${ok ? 'Right.' : `The key says ${LET[K.k[i]]}. Added to your mistakes.`}${K.unsure.includes(+n) ? ' The key isn\'t sure about this one.' : ''}</p>${K.why[i] ? `<details><summary>Why</summary><p>${esc(K.why[i])}</p></details>` : ''}`;
          rail();
        };
      };
      paint(); return;
    }
    const paint = () => { const r = S.p[id]; b.classList.toggle('right', !!r && r.ok); b.classList.toggle('wrong', !!r && !r.ok); b.title = r ? (r.ok ? 'Right' : 'Missed') : 'Not tried'; };
    b.onclick = () => { // blank, right, missed, blank
      const r = S.p[id]; if (!r) record(id, true); else if (r.ok) record(id, false); else { delete S.p[id]; S.m = S.m.filter(m => m.ref !== id); save(); } paint();
    }; paint();
  });
  const target = location.hash && document.getElementById(location.hash.slice(1)), shut = target && target.closest('details');
  if (shut) { shut.open = true; target.scrollIntoView(); }
  rail();
};

/* long problems */
P.long = () => $$('.lp').forEach(p => {
  const id = p.id, sum = () => { const r = S.long[id]; const t = $('.total', p); if (!r) { t.textContent = ''; return; } const n = Object.values(r.s).reduce((a, b) => a + b, 0), k = Object.keys(r.s).length; t.textContent = k === $$('.part', p).length ? `Your mark: ${n} of 20` : `${n} marks so far`; };
  $$('.part select', p).forEach((s, i) => { const r = S.long[id]; if (r && r.s[i] != null) s.value = r.s[i]; s.onchange = () => { const x = S.long[id] ||= { s: {} }; x.d = today(); if (s.value === '') delete x.s[i]; else { x.s[i] = +s.value; if (+s.value < +s.dataset.max / 2) miss(`${id}-${i}`); } save(); sum(); }; });
  p.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.show) { const t = b.closest('.part').querySelector('.reveal'); t.hidden = !t.hidden; b.textContent = t.hidden ? 'Show solution and marking' : 'Hide solution'; } if (b.dataset.clock) startClock(+b.dataset.clock, $('h2', p).textContent); });
  sum();
});

/* drill */
P.drill = () => {
  const el = $('#app'), bank = Object.fromEntries(BANK.map(q => [q.id, q])); let run = null;
  const want = params.get('topics'), n0 = +params.get('n') || 10;
  const setup = () => {
    const weak = weakest(5), pre = !want || want === 'all' ? null : want === 'weak' ? weak : want.split(',');
    el.innerHTML = `<h1>Drill</h1><p>Random multiple choice from the lessons, with no feedback until the end. Questions you haven't seen come first.</p>${want === 'weak' ? `<div class="note"><p>${weak.length ? `Your weakest topics right now: ${weak.map(t => esc(L[t].title)).join('; ')}.` : 'No misses recorded yet, so this drill uses every topic.'}</p></div>` : ''}<form class="sheet">${Object.entries(SITE.units).map(([u, nm]) => { const ls = SITE.lessons.filter(l => l.unit === u && l.mc.length); return `<fieldset><legend>${nm}</legend><div class="topics">${ls.map(l => `<label class="chip"><input type="checkbox" value="${l.id}" ${!pre || !pre.length || pre.includes(l.id) ? 'checked' : ''}><span>${esc(l.title)}</span></label>`).join('')}</div></fieldset>`; }).join('')}
      <div class="row"><button type="button" class="btn small" data-all="1">Select all</button><button type="button" class="btn small" data-all="0">Clear</button></div><div class="row" style="margin-top:1.2rem"><label class="f">Questions<select id="n">${[5, 10, 15, 20, 25].concat([4].filter(x => x === n0)).sort((a, b) => a - b).map(x => `<option ${x === n0 ? 'selected' : ''}>${x}</option>`).join('')}</select></label><label class="f">Time per question<select id="pace"><option value="3">3 min (exam pace)</option><option value="2.5">2.5 min</option><option value="2">2 min</option></select></label></div><p style="margin-top:1.2rem"><button class="btn main">Start drill</button></p></form>`;
    el.onclick = e => { const a = e.target.dataset.all; if (a) $$('.chip input', el).forEach(c => (c.checked = a === '1')); };
    $('form', el).onsubmit = e => {
      e.preventDefault(); const t = $$('.chip input:checked', el).map(c => c.value); if (!t.length) { alert('Pick at least one topic.'); return; }
      const rank = q => { const r = S.p[q.id]; return (!r ? 0 : !r.ok ? 1 : 2 + gap(r.d, today()) * -0.01) + Math.random() * 0.9; };
      const qs = BANK.filter(q => t.includes(q.t)).map(q => [rank(q), q]).sort((a, b) => a[0] - b[0]).slice(0, +$('#n').value).map(x => x[1]).sort(() => Math.random() - 0.5);
      run = { qs, a: Array(qs.length).fill(null), i: 0 }; startClock(Math.round(qs.length * +$('#pace').value), 'Drill'); ask();
    };
  };
  const ask = () => {
    const q = run.qs[run.i];
    el.innerHTML = `<div class="read"><p class="ui muted">Question ${run.i + 1} of ${run.qs.length}</p>${q.q}<ul class="opts">${q.o.map((o, i) => `<li><button class="opt ${run.a[run.i] === i ? 'sel' : ''}" data-o="${i}"><b>${'ABCDE'[i]}</b><span>${o}</span></button></li>`).join('')}</ul><div class="row"><button class="btn" data-go="-1" ${run.i ? '' : 'disabled'}>Back</button>${run.i < run.qs.length - 1 ? '<button class="btn main" data-go="1">Next question</button>' : '<button class="btn main" data-end>Finish and mark</button>'}</div></div>`;
    el.onclick = e => {
      const b = e.target.closest('button'); if (!b) return;
      if (b.dataset.o) { run.a[run.i] = +b.dataset.o; ask(); }
      if (b.dataset.go) { run.i += +b.dataset.go; ask(); scrollTo(0, 0); }
      if (b.dataset.end != null) { const k = run.a.filter(x => x == null).length; if (k && !confirm(`${k} ${k === 1 ? 'question is' : 'questions are'} blank. On the real paper, always guess. Mark it anyway?`)) return; end(); }
    };
  };
  const end = () => {
    S.timer = null; let right = 0; run.qs.forEach((q, i) => { const ok = run.a[i] === q.a; if (ok) right++; record(q.id, ok); }); tick(); scrollTo(0, 0);
    el.innerHTML = `<h1>${right} of ${run.qs.length} right</h1><p>${right === run.qs.length ? 'Clean sheet. Pick harder topics next time.' : 'Your misses are in the <a href="mistakes.html">mistakes list</a> and will come back in a week.'}</p><p class="row"><a class="btn main" href="drill.html">New drill</a><a class="btn" href="index.html">Back to today</a></p><div class="read">${run.qs.map((q, i) => `<div class="prob"><div class="n">${i + 1}. <a href="lessons/${q.t}.html">${esc(L[q.t].title)}</a></div>${q.q}<ul class="opts">${q.o.map((o, j) => `<li><div class="opt ${j === q.a ? 'right' : j === run.a[i] ? 'wrong' : ''}"><b>${'ABCDE'[j]}</b><span>${o}</span></div></li>`).join('')}</ul><div class="reveal">${q.s}</div></div>`).join('')}</div>`; el.onclick = null;
  };
  setup();
};

/* past papers */
const paperOf = id => [...SITE.papers.cap, ...SITE.papers.fma].find(p => p.id === id);
P.papers = () => {
  const got = Object.entries(S.papers).filter(([, r]) => r.saved).sort((a, b) => (a[1].saved < b[1].saved ? -1 : 1));
  $('#history').innerHTML = got.length ? `<div class="scroll"><table><thead><tr><th>Paper</th><th>Marked</th><th class="num">Multiple choice</th><th class="num">Long problems</th><th class="num">Total</th></tr></thead><tbody>${got.map(([id, r]) => { const lg = r.long.filter(x => x != null), full = lg.length === 3 && r.score != null; return `<tr><td><a href="paper.html?id=${id}">${paperOf(id).name}</a></td><td>${say(r.saved)}</td><td class="num">${r.score == null ? '' : `${r.score} of ${r.of || 25}`}</td><td class="num">${lg.length ? `${lg.reduce((a, b) => a + b, 0)} of ${lg.length * 20}` : ''}</td><td class="num">${full ? Math.round(r.score / (r.of || 25) * 40 + lg.reduce((a, b) => a + b, 0)) + '%' : ''}</td></tr>`; }).join('')}</tbody></table></div>` : '<p class="muted">No papers marked yet. The first one is the 2019 multiple choice.</p>';
  $$('[data-paper]').forEach(c => { const r = S.papers[c.dataset.paper]; if (r && r.saved) c.innerHTML = `<span class="tag ok">${r.score == null ? 'Marked' : `${r.score} of ${r.of || 25}`}</span>`; });
};
P.paper = () => {
  const el = $('#app'), p = paperOf(params.get('id')); if (!p) { el.innerHTML = '<h1>That paper isn\'t in the list</h1><p><a href="papers.html">All papers</a></p>'; return; }
  const cap = p.kind === 'cap', mode = cap ? params.get('mode') || 'full' : 'mc', map = SITE.map[p.id], part = (params.get('q') || '').match(/^(\d+)-(\d+)$/), rows = Array.from({ length: (keyOf(p.id) || { k: [] }).k.length || 25 }, (_, i) => i).filter(i => !part || (i + 1 >= +part[1] && i + 1 <= +part[2]));
  const r = S.papers[p.id] ||= { ans: Array(25).fill(null), flag: [], key: Array(25).fill(null), long: [null, null, null] }; let marking = rows.some(i => r.key[i] != null);
  const strict = !cap || !!map || p.year > 2011; // papers before 2012 don't all have 25 questions
  const K = keyOf(p.id), nopt = i => Math.max((K && K.o[i]) || (cap ? 6 : 5), K && K.k[i] >= 0 ? K.k[i] + 1 : 0);
  const time = part ? (params.get('min') ? +params.get('min') : rows.length * 3) : mode === 'mc' ? rows.length * 3 : mode === 'long' ? 66 : 180; document.title = p.name;
  const solText = p.sol ? `<a class="btn" href="${p.sol}" target="_blank" rel="noopener">Open the solutions</a>` : `<a class="btn" href="${SITE_INDEX}" target="_blank" rel="noopener">Find the solutions on UBC's page</a>`;
  const draw = () => {
    const showMC = mode !== 'long', known = r.key.filter(x => x != null).length, right = r.key.filter((k, i) => k != null && k === r.ans[i]).length;
    const marked = rows.filter(i => r.key[i] != null), blanks = marked.filter(i => r.ans[i] == null), wrong = marked.length - right - blanks.length, guessed = r.flag.filter(i => r.ans[i] != null && r.key[i] != null), lost = blanks.reduce((a, i) => a + 1 / nopt(i), 0);
    const lg = r.long.filter(x => x != null), lt = lg.reduce((a, b) => a + b, 0), of = strict && !part ? 25 : known, ready = part ? rows.every(i => r.key[i] != null) : strict ? known === 25 : known > 9;
    const bad = r.key.map((k, i) => (k != null && k !== r.ans[i] ? i : -1)).filter(i => i >= 0), by = {};
    if (map) bad.forEach(i => (by[map.mc[i]] ||= []).push(i + 1));
    el.innerHTML = `<h1>${p.name}${part ? `, questions ${part[1]} to ${part[2]}` : mode === 'mc' && cap ? ' multiple choice' : mode === 'long' ? ' long problems' : ''}</h1>
    <p>${part ? `${rows.length} questions in ${time} minutes, mixed topics.` : mode === 'mc' ? `${rows.length} questions in ${time} minutes.${cap ? ' Ignore Section B for now.' : ' Calculators are fine. Mechanics only.'}` : mode === 'long' ? 'Choose two of the three long problems, 33 minutes each. Write them out as if they were being marked.' : 'Three hours for everything. About 65 minutes on the multiple choice, 33 on each long problem, and the rest to check.'}</p>
    <div class="row"><a class="btn main" href="${p.exam || SITE_INDEX}" target="_blank" rel="noopener">${p.exam ? 'Open the paper' : "Find the paper on UBC's page"}</a><button class="btn" data-clock>Start ${mins(time)} timer</button>${cap ? `<span class="muted">Show: ${['mc', 'long', 'full'].filter(m => m !== mode).map(m => `<a href="paper.html?id=${p.id}&amp;mode=${m}">${{ mc: 'multiple choice only', long: 'long problems only', full: 'full paper' }[m]}</a>`).join(', ')}</span>` : ''}</div>
    ${strict || keyOf(p.id) ? '' : '<div class="note"><p>Papers this old don\'t all have 25 questions. Leave the extra rows blank.</p></div>'}${p.id === 'cap2026' ? '<div class="note"><p>The 2026 paper is on UBC\'s page, in one file with its solutions. Stop scrolling before the solutions start.</p></div>' : ''}
    <div class="stack" style="margin-top:1.5rem">${showMC ? `<section class="sheet"><div class="bar"><h2>${marking ? 'Marking' : 'Answer sheet'}</h2><span class="muted">${marking ? `${rows.filter(i => r.key[i] != null).length} of ${rows.length} marked` : `${rows.filter(i => r.ans[i] != null).length} of ${rows.length} answered`}</span></div><p class="muted">${marking ? (K ? (K.official ? 'Marked with the official key. Your own answer has a thick ring.' : 'Marked with the unofficial key. Your own answer has a thick ring. If an official solution disagrees, tap its letter to change the key for this paper.') : 'Choose the <b>official</b> answer for each question. Your own answer has a thick ring.') : `Wrong answers cost nothing, so fill in every row. Use the ? for guesses.${K ? ' It marks itself when you finish.' : ''}`}</p>
      <div class="sheetgrid">${rows.map(i => [r.ans[i], i]).map(([a, i]) => `<div class="q"><b>${i + 1}</b><div class="ls">${Array.from({ length: nopt(i) }, (_, j) => j).map(j => { const k = r.key[i]; let c = ''; if (marking) { if (a === j) c += ' mine'; if (k === j) c += k === a ? ' right' : ' sel'; else if (k != null && a === j) c += ' wrong'; } else if (a === j) c = ' sel'; return `<button class="ltr${c}" data-q="${i}" data-j="${j}" aria-pressed="${marking ? k === j : a === j}" aria-label="Question ${i + 1}, ${LET[j]}">${LET[j]}</button>`; }).join('')}<button class="ltr flag${r.flag.includes(i) ? ' sel' : ''}" data-flag="${i}" aria-label="Question ${i + 1} was a guess" aria-pressed="${r.flag.includes(i)}">?</button></div></div>`).join('')}</div>
      <div class="row">${marking ? `<button class="btn" data-mark="0">Back to my answers</button>${solText}` : '<button class="btn main" data-mark="1">I\'m finished, mark it</button>'}</div></section>` : ''}
    ${mode !== 'mc' ? `<section class="sheet"><h2>Long problems</h2><p class="muted">Give yourself a mark out of 20 for each, after reading the official solution. Leave a problem blank if you didn't try it.</p><div class="row">${r.long.map((v, i) => `<label class="f">Problem ${i + 1}<input type="number" min="0" max="20" data-long="${i}" value="${v == null ? '' : v}" style="width:6rem"></label>`).join('')}${showMC ? '' : solText}</div></section>` : ''}
    ${(marking && known) || (mode === 'long' && lg.length) || (mode === 'full' && lg.length) ? `<section class="sheet"><h2>Result</h2><div class="row" style="gap:2.5rem;margin:.8rem 0">${showMC && known ? `<div><div class="big">${right} of ${of}</div>multiple choice: ${right} right, ${wrong} wrong, ${blanks.length} left blank${guessed.length ? `. Guesses: ${guessed.filter(i => r.key[i] === r.ans[i]).length} of ${guessed.length} right` : ''}${blanks.length ? `<p class="muted" style="margin:.4rem 0 0">Guessing the blanks would have added about ${lost.toFixed(1)} on average. Wrong answers cost nothing, so on the exam leave none blank.</p>` : ''}</div>` : ''}${lg.length ? `<div><div class="big">${lt} of ${lg.length * 20}</div>long problems</div>` : ''}${ready && lg.length === 3 ? `<div><div class="big">${Math.round(right / of * 40 + lt)}%</div>weighted total</div>` : ''}</div>
      <div class="row"><button class="btn main" data-save ${showMC && mode !== 'full' && !ready ? 'disabled' : ''}>${r.saved ? 'Save again' : 'Save result and log misses'}</button>${r.saved ? `<span class="muted">Saved ${say(r.saved)}</span>` : showMC && !ready ? `<span class="muted">${strict || part ? `${rows.filter(i => r.key[i] == null).length} still to mark` : 'Mark every question first'}</span>` : ''}</div>
      ${review()}${r.saved && bad.length && map ? `<h3 style="margin-top:1.4rem">Where the misses came from</h3><div class="scroll"><table><thead><tr><th>Lesson</th><th>Questions</th></tr></thead><tbody>${Object.entries(by).sort((a, b) => b[1].length - a[1].length).map(([t, q]) => `<tr><td><a href="lessons/${t}.html">${esc(L[t].title)}</a></td><td>${q.join(', ')}</td></tr>`).join('')}</tbody></table></div>` : ''}${r.saved && !map && bad.length ? `<p class="muted" style="margin-top:1rem">This paper has no topic map${cap ? '' : ', but every question on it is mechanics or rotation'}. Tag the misses yourself in <a href="mistakes.html">your mistakes</a>.</p>` : ''}</section>` : ''}</div>`;
  };
  function review() {
    if (!K || !r.saved) return '';
    const list = rows.filter(i => r.key[i] != null && (r.key[i] !== r.ans[i] || K.unsure.includes(i + 1)));
    if (!list.length) return '';
    return `<h3 style="margin-top:1.4rem">Review</h3><p class="muted">${K.official ? `Marked with the official answers. Full solutions are ${p.sol ? `in <a href="${p.sol}" target="_blank" rel="noopener">the official solutions</a>` : 'on UBC\'s page'}; the notes here are short summaries.` : 'These notes come with the unofficial key. They are short on purpose: work each miss out yourself first.'}</p><div class="review">${list.map(i => { const ok = r.key[i] === r.ans[i], u = K.unsure.includes(i + 1), changed = r.key[i] !== K.k[i]; return `<details${ok ? '' : ' class="missed"'}><summary><b>${i + 1}</b> ${ok ? 'Right' : `You put ${r.ans[i] == null ? 'nothing' : LET[r.ans[i]]}, the key says ${LET[r.key[i]]}`}${u ? ' <span class="tag">key unsure</span>' : ''}</summary>${changed ? '<p class="muted">You changed the key for this question, so the note below may not match.</p>' : ''}${K.why[i] ? `<p>${esc(K.why[i])}</p>` : ''}${u ? '<p class="muted">The solvers didn\'t all agree on this one. Check it against the official solution before you count it.</p>' : ''}</details>`; }).join('')}</div>`;
  }
  function autoMark() {
    if (!K) return;
    rows.forEach(i => { if (r.key[i] == null && K.k[i] != null && K.k[i] >= 0) r.key[i] = accepts(K, i, r.ans[i]) ? r.ans[i] : K.k[i]; });
    if (rows.every(i => r.key[i] != null)) saveResult();
  }
  function saveResult() {
    if (r.key.some(x => x != null)) {
      r.of = strict && !part ? 25 : r.key.filter(x => x != null).length; r.score = r.key.filter((k, i) => k != null && k === r.ans[i]).length;
      r.key.forEach((k, i) => {
        if (k == null) return; const ref = `${p.id}-q${i + 1}`, ok = k === r.ans[i], x = S.p[ref] ||= { n: 0 };
        if (!r.saved || x.n === 0) x.n++; x.ok = ok; x.d = today(); if (ok) x.ever = true;
        const open = S.m.find(m => m.ref === ref && !m.gone);
        if (!ok && !open) miss(ref, r.ans[i] == null ? 'Left it blank' : '');
        if (ok && open && open.d === today() && !open.stage) S.m = S.m.filter(m => m !== open); // a key correction made it right
      });
    }
    r.long.forEach((v, i) => { const ref = `${p.id}-b${i + 1}`; if (v != null && v < 12 && !S.m.some(m => m.ref === ref && !m.gone)) miss(ref); });
    r.saved = today(); save();
  }
  draw();
  el.onclick = e => {
    const b = e.target.closest('button'); if (!b) return; const y = scrollY;
    if (b.dataset.q) { const i = +b.dataset.q, j = +b.dataset.j, a = marking ? r.key : r.ans; a[i] = a[i] === j ? null : j; save(); draw(); const f = $(`[data-q="${i}"][data-j="${j}"]`); if (f) f.focus({ preventScroll: true }); scrollTo(0, y); }
    if (b.dataset.flag) { const i = +b.dataset.flag; r.flag = r.flag.includes(i) ? r.flag.filter(x => x !== i) : [...r.flag, i]; save(); draw(); scrollTo(0, y); }
    if (b.dataset.mark) { marking = b.dataset.mark === '1'; if (marking) { const k = rows.filter(i => r.ans[i] == null).length; if (k && strict && !confirm(`${k} blank. Blanks always score zero, so guess first. Mark it anyway?`)) { marking = false; return; } if (S.timer && S.timer.label === p.name) S.timer = null; autoMark(); save(); tick(); } draw(); scrollTo(0, 0); }
    if (b.dataset.clock != null) startClock(time, p.name);
    if (b.dataset.save != null) { saveResult(); draw(); scrollTo(0, y); }
  };
  el.addEventListener('change', e => { if (e.target.dataset.long) { const v = e.target.value; r.long[e.target.dataset.long] = v === '' ? null : Math.max(0, Math.min(20, +v)); save(); draw(); } });
};

/* mistakes */
const keyNote = ref => {
  const x = ref && ref.match(/^(\w+)-q(\d+)$/), K = x && keyOf(x[1]); if (!K) return '';
  const i = x[2] - 1; return `<details class="kn"><summary class="muted">Answer${K.why[i] ? ' and why' : ''}</summary><p>The ${K.official ? 'official' : 'unofficial'} key says ${LET[K.k[i]]}.${K.unsure.includes(+x[2]) ? ' It isn\'t sure about this one.' : ''}${K.why[i] ? ' ' + esc(K.why[i]) : ''}</p></details>`;
};
P.mistakes = () => {
  const el = $('#app'), WHY = ['Left it blank', "Didn't know the physics", "Didn't see the idea", 'Algebra or arithmetic', 'Misread the question', 'Ran out of time']; let show = 'due';
  // Paper misses saved before blanks were labelled: label them now
  S.m.forEach(m => { const x = m.ref && m.ref.match(/^(\w+)-q(\d+)$/), r = x && S.papers[x[1]]; if (r && !m.why && r.ans[x[2] - 1] == null) m.why = 'Left it blank'; });
  if (!dueNow().length && S.m.some(m => !m.gone)) show = 'all';
  const from = ref => { const x = ref && ref.match(/^(\w+)-q(\d+)$/), r = x && S.papers[x[1]], i = x && x[2] - 1, K = x && keyOf(x[1]); if (!r || !K) return ''; return `<br><span class="muted">${r.ans[i] == null ? 'You left it blank.' : `You put ${LET[r.ans[i]]}.`}</span>`; };
  const draw = () => {
    const act = S.m.filter(m => !m.gone), due = dueNow(), gone = S.m.filter(m => m.gone), list = show === 'due' ? due : show === 'all' ? act : gone;
    const cnt = WHY.map(w => [w, act.filter(m => m.why === w).length]).filter(x => x[1]).sort((a, b) => b[1] - a[1]);
    el.innerHTML = `<h1>Mistakes</h1><p>Every miss lands here and comes back after 7 days, then after 21. Solve it twice from a blank page and it's cleared.</p>
    ${cnt.length ? `<p><b>Why you miss:</b> ${cnt.map(x => `${x[0].toLowerCase()} (${x[1]})`).join(', ')}.</p>` : ''}${(() => { const t = {}; act.forEach(m => { const k = m.ref && refLink(m.ref).topic; if (k && L[k]) t[k] = (t[k] || 0) + 1; }); const top = Object.entries(t).sort((a, b) => b[1] - a[1]); return top.length ? `<p><b>Where they come from:</b> ${top.map(([k, n]) => `<a href="lessons/${k}.html">${esc(L[k].title)}</a> (${n})`).join(', ')}.</p>` : ''; })()}
    <div class="row" role="group" aria-label="Filter">${[['due', `Due now (${due.length})`], ['all', `All open (${act.length})`], ['gone', `Cleared (${gone.length})`]].map(([k, t]) => `<button class="btn small ${show === k ? 'main' : ''}" data-show="${k}" aria-pressed="${show === k}">${t}</button>`).join('')}</div>
    <div class="sheet" style="margin-top:1rem">${list.length ? list.map(m => { const l = m.ref ? refLink(m.ref) : { t: 'Your note' }; return `<div class="mist" data-id="${esc(m.id)}"><div><b>${l.h ? `<a href="${l.h}">${esc(l.t)}</a>` : esc(l.t)}</b>${from(m.ref)}${l.topic && !/^\w\d-/.test(m.ref) ? `<br><span class="muted">Lesson: <a href="lessons/${l.topic}.html">${esc(L[l.topic].title)}</a>${m.why === 'Left it blank' ? ': read it before you try again' : ''}</span>` : ''}${keyNote(m.ref)}</div><span class="muted">${m.gone ? 'cleared' : m.due <= today() ? 'due now' : 'back ' + say(m.due)}${m.n > 1 ? `, missed ${m.n} times` : ''}</span><div class="row"><select data-why aria-label="Reason"><option value="">Why did you miss it?</option>${WHY.map(w => `<option ${m.why === w ? 'selected' : ''}>${w}</option>`).join('')}</select>${m.gone ? '' : '<button class="btn small ok" data-ok>Solved it this time</button><button class="btn small no" data-no>Missed it again</button>'}<button class="btn small" data-del>Delete</button></div><div class="row"><textarea data-note rows="1" aria-label="Note" placeholder="What would have made you see it?">${esc(m.note || '')}</textarea></div></div>`; }).join('') : `<p>${show === 'due' ? 'Nothing is due. Misses from lessons, drills and papers show up here by themselves.' : show === 'all' ? 'No open mistakes.' : 'Nothing cleared yet.'}</p>`}</div>
    <form class="sheet" style="margin-top:1.5rem"><h2>Add your own</h2><p class="muted">For problems from books, class or other contests.</p><div class="row"><input name="t" required aria-label="Problem" placeholder="For example: Morin 5.12, tension at the top" style="flex:1 1 18rem"><button class="btn">Add it</button></div></form>`;
    $('form', el).onsubmit = e => { e.preventDefault(); S.m.unshift({ id: newId(), ref: null, note: e.target.t.value, why: '', n: 1, stage: 0, d: today(), due: plus(today(), 7), gone: false }); save(); show = 'all'; draw(); };
  };
  el.onclick = e => {
    const b = e.target.closest('button'); if (!b) return; if (b.dataset.show) { show = b.dataset.show; draw(); return; }
    const box = b.closest('.mist'); if (!box) return; const m = S.m.find(x => x.id === box.dataset.id);
    if (b.dataset.ok != null) { m.stage = (m.stage || 0) + 1; if (m.stage >= 2) m.gone = true; else m.due = plus(today(), 21); if (S.p[m.ref]) S.p[m.ref].ok = true; }
    else if (b.dataset.no != null) { m.stage = 0; m.n++; m.due = plus(today(), 7); }
    else if (b.dataset.del != null) { if (!confirm('Delete this entry?')) return; S.m = S.m.filter(x => x !== m); } else return;
    save(); draw();
  };
  el.onchange = e => { const box = e.target.closest('.mist'); if (!box) return; const m = S.m.find(x => x.id === box.dataset.id); if (e.target.dataset.why != null) m.why = e.target.value; if (e.target.dataset.note != null) m.note = e.target.value; save(); };
  draw();
};

P.guide = () => {
  const d = $('#examdate'); d.value = exam();
  d.onchange = () => { if (!d.value) return; S.set.exam = d.value; save(); const n = Math.round(gap(EXAM0, d.value) / 7); $('#examsay').textContent = `Saved. ${n > 0 ? `The plan now has ${n} spare ${n === 1 ? 'week' : 'weeks'} in February.` : n < 0 ? `The plan is ${-n} ${n === -1 ? 'week' : 'weeks'} shorter, with the least important weeks removed.` : 'The plan fits this date as it is.'}`; };
  $('#export').onclick = () => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(S)], { type: 'application/json' })); a.download = `cpho-progress-${today()}.json`; a.click(); };
  $('#import').onchange = async e => { const f = e.target.files[0]; if (!f) return; try { const x = JSON.parse(await f.text()); if (!x || !x.sess || !x.p) throw 0; if (!confirm('Replace the progress in this browser with the file?')) return; S = Object.assign(fresh(), x); save(); alert('Progress loaded.'); location.reload(); } catch (err) { alert('That file isn\'t a progress file from this site.'); } };
  $('#reset').onclick = () => { if (confirm(localStorage.getItem('cpho.sync') ? 'Delete all progress on every synced computer? To clear only this one, use "Disconnect and erase this computer" instead.' : 'Delete all progress in this browser? Export it first if you might want it back.')) { S = fresh(); save(); location.reload(); } };
};

(P[document.body.dataset.page] || (() => {}))();
