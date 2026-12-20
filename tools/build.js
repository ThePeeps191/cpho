#!/usr/bin/env node
// Builds the site from src/ into the repository root.   Usage: npm install && npm run build
const fs = require('fs'), path = require('path');
const katex = require('katex'), MD = require('markdown-it');
const root = path.join(__dirname, '..'), src = path.join(root, 'src');
const figure = require('../src/figures.js'), plan = require('../src/data/plan.js'), papers = require('../src/data/papers.js');
const map = JSON.parse(fs.readFileSync(path.join(src, 'data/papermap.json')));
// Official F=ma keys. They ship lightly scrambled, so opening the page source doesn't spoil a paper.
const fmakeys = JSON.parse(fs.readFileSync(path.join(src, 'data/fmakeys.json')));
const scramble = k => [...k].map((c, i) => String.fromCharCode(65 + (c.charCodeAt(0) - 65 + 7 * i + 3) % 26)).join('');
// Unofficial CAP keys with a short explanation for each question. Also published as /cpho-cap-keys.json.
const capkeyFile = fs.readFileSync(path.join(src, 'data/cpho-cap-keys.json'), 'utf8'), capkeys = JSON.parse(capkeyFile).papers;
fs.writeFileSync(path.join(root, 'cpho-cap-keys.json'), capkeyFile);
const tpl = require('../src/templates.js');
const md = new MD({ html: true, typographer: true }).disable('replacements');
const fail = m => { throw new Error(m); };

/* ---------- text with math ---------- */
function math(s, up) {
  const keep = [], lens = [];
  const hold = h => `@@${keep.push(h) - 1}@@`;
  const tex = (t, d) => (lens[keep.length] = d ? 99 : t.length) && hold(katex.renderToString(t.trim(), { displayMode: d, throwOnError: true, strict: 'ignore', output: 'html' }).replace('class="katex"', `class="katex" role="math" aria-label="${t.trim().replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')}"`));
  s = s.replace(/\$\$([\s\S]+?)\$\$/g, (_, t) => tex(t, true)).replace(/\$([^$\n]+?)\$/g, (_, t) => tex(t, false));
  s = s.replace(/(\(?)(@@(\d+)@@)([.,;:)]*)/g, (m, a, k, i, z) => (a || z) && lens[i] < 28 ? `<span class="nb">${m}</span>` : m); // keep brackets and punctuation with short maths
  s = s.replace(/^!fig (\S+)(?: \| (.*))?$/gm, (_, n, c) => '\n' + hold(figure(n, c ? c : '')) + '\n');
  return { s, back: h => h.replace(/<p>(@@\d+@@)<\/p>/g, (m, k) => /^<figure/.test(keep[+k.slice(2, -2)]) ? k : m).replace(/@@(\d+)@@/g, (_, i) => keep[i]) };
}
const block = s => { const m = math(s); return m.back(md.render(m.s)).trim(); };
const inline = s => { const m = math(s); return m.back(md.renderInline(m.s)).trim(); };
function prose(s) { // lesson body with ::: boxes
  return s.split(/^(?=:::)/m).map(p => {
    const m = p.match(/^:::(ex|trap)[ \t]*(.*)\n([\s\S]*)$/);
    if (m && !m[3].trim()) fail('empty box');
    if (m) return m[1] === 'ex' ? `<section class="ex"><h4>Example: ${inline(m[2])}</h4>${block(m[3])}</section>` : `<section class="trap"><h4>Watch out</h4>${block(m[3])}</section>`;
    return block(p.replace(/^:::\s*\n?/, ''));
  }).join('\n');
}

/* ---------- parse lessons ---------- */
const units = { m: 'Mechanics', r: 'Rotation', t: 'Heat and gases', f: 'Fluids', e: 'Electricity and magnetism', w: 'Waves and optics', q: 'Modern physics', s: 'Exam skills' };
const lessons = [], longs = [];
function fields(lines) {
  const o = { q: [] }; let cur = 'q';
  for (const l of lines) {
    let m;
    if (/^check: /.test(l)) continue;
    if (l === 'sol:') { cur = 'sol'; o.sol = []; continue; }
    if ((m = l.match(/^(ans|hint|marks): (.*)$/))) { o[m[1]] = m[2]; continue; }
    if (cur === 'q' && (m = l.match(/^([a-e])\) (.*)$/))) { (o.opts ||= []).push(inline(m[2])); continue; }
    o[cur].push(l);
  }
  o.q = block(o.q.join('\n')); if (o.sol) o.sol = block(o.sol.join('\n'));
  for (const k of ['ans', 'hint', 'marks']) if (o[k]) o[k] = inline(o[k]);
  return o;
}
for (const f of fs.readdirSync(path.join(src, 'lessons')).sort()) {
  const text = fs.readFileSync(path.join(src, 'lessons', f), 'utf8');
  for (const chunk of text.split(/^=== /m).slice(1)) {
    const nl = chunk.indexOf('\n'), id = chunk.slice(0, nl).trim(), [head, ...rest] = chunk.slice(nl + 1).split(/^---$/m);
    const meta = Object.fromEntries(head.trim().split('\n').map(l => { const i = l.indexOf(':'); return [l.slice(0, i), l.slice(i + 1).trim()]; }));
    let body = rest.join('---'); const probs = [];
    body = body.replace(/^\?(mc|fr|part)\b(.*)\n([\s\S]*?)^\?end$/gm, (_, kind, arg, inner) => {
      const a = arg.trim().split(/\s+/), p = { kind, ...fields(inner.replace(/\n$/, '').split('\n')) };
      if (kind === 'part') p.marks_n = +a[0]; else p.d = +a[0].slice(1);
      if (kind === 'mc') p.a = 'ABCDE'.indexOf(a[1]);
      probs.push(p); return '';
    });
    if (id[0] === 'L') { if (probs.reduce((s, p) => s + p.marks_n, 0) !== 20) fail(id + ' marks do not add to 20'); longs.push({ id, ...meta, body: block(body), parts: probs }); }
    else { const f = probs.findIndex(p => p.kind === 'fr'); probs.forEach((p, i) => { p.id = `${id}-${i + 1}`; if (p.kind === 'mc' && i > f) p.more = true; }); lessons.push({ id, ...meta, unit: id[0], body: prose(body), probs }); }
  }
}
const order = 'm1 m2 m3 m4 m5 r1 r2 r3 r4 t1 t2 t3 t4 f1 f2 e1 e2 e3 e4 e5 w1 w2 w3 q1 q2 s1 s2 s3'.split(' ');
lessons.sort((a, b) => order.indexOf(a.id) - order.indexOf(b.id));
if (lessons.map(l => l.id).join(' ') !== order.join(' ')) fail('lesson list mismatch');

/* ---------- how often each topic appears ---------- */
const freq = {}; let mapped = 0;
for (const y in map) { mapped++; const q = map[y].mc.split(' '); if (q.length !== 25) fail('map ' + y); q.forEach(t => ((freq[t] ||= [0, 0])[0]++)); map[y].long.forEach(t => ((freq[t] ||= [0, 0])[1]++)); }
lessons.forEach(l => (l.freq = freq[l.id] || [0, 0]));

/* ---------- links inside plan steps ---------- */
const byId = Object.fromEntries(lessons.map(l => [l.id, l])), paperBy = Object.fromEntries([...papers.cap, ...papers.fma].map(p => [p.id, p])), longBy = Object.fromEntries(longs.map(l => [l.id, l]));
// Papers whose questions are free to use topic by topic. 2017 and 2018 are kept for mixed practice in March.
const OPEN = [2012, 2013, 2014, 2015, 2016];
lessons.forEach(l => (l.real = OPEN.map(y => ({ p: papers.cap.find(p => p.year === y), q: map[y].mc.split(' ').flatMap((t, i) => (t === l.id ? [i + 1] : [])), b: map[y].long.flatMap((t, i) => (t === l.id ? [i + 1] : [])) })).filter(x => x.q.length || x.b.length)));
const pages = { mistakes: 'Mistakes', guide: 'the guide', formulas: 'Formulas' };
const usedProblems = new Set(), usedLong = new Set();
function link(t) {
  return t.replace(/\{([^}]+)\}/g, (_, k) => {
    let m;
    if (byId[k]) return `<a href="lessons/${k}.html">${byId[k].title}</a>`;
    if ((m = k.match(/^(\w+)-(\d+)$/)) && byId[m[1]]) { const p = byId[m[1]].probs[m[2] - 1] || fail('no problem ' + k); if (p.kind !== 'fr') fail(k + ' is not a written problem'); usedProblems.add(k); return `<a href="lessons/${m[1]}.html#${k}">${m[1].toUpperCase()}.${m[2]}</a>`; }
    if (longBy[k]) { usedLong.add(k); return `<a href="long.html#${k}">${longBy[k].title}</a>`; }
    if ((m = k.match(/^real:(\w+)$/))) { if (!byId[m[1]].real.length) fail('no real questions for ' + k); return `<a href="lessons/${m[1]}.html#real">real CAP questions on ${byId[m[1]].title.toLowerCase()}</a>`; }
    if ((m = k.match(/^paper:(\w+):q(\d+)-(\d+)$/))) { const p = paperBy[m[1]] || fail('no paper ' + k); return `<a href="paper.html?id=${p.id}&amp;mode=mc&amp;q=${m[2]}-${m[3]}${m[1] === 'cap2018' ? '&amp;min=45' : ''}">${p.name}, questions ${m[2]} to ${m[3]}</a>`; }
    if ((m = k.match(/^paper:(\w+):(\w+)$/))) { const p = paperBy[m[1]] || fail('no paper ' + k); return `<a href="paper.html?id=${p.id}&amp;mode=${m[2]}">${p.name}${m[2] === 'mc' && p.kind === 'cap' ? ' multiple choice' : ''}</a>`; }
    if ((m = k.match(/^drill:([\w,]+):(\d+)$/))) { m[1].split(',').forEach(x => x === 'all' || x === 'weak' || byId[x] || fail(k)); return `<a href="drill.html?topics=${m[1]}&amp;n=${m[2]}">${m[2]} drill questions</a>`; }
    if (pages[k.slice(5)]) return `<a href="${k.slice(5)}.html">${pages[k.slice(5)]}</a>`;
    fail('bad link ' + k);
  });
}
const planOut = plan.map(w => ({ ...w, extra: w.extra && link(w.extra), sessions: w.sessions.map(s => { const sum = s.steps.reduce((a, b) => a + b[0], 0); if (sum !== s.min) fail(`${s.id}: steps add to ${sum}, not ${s.min}`); return { ...s, steps: s.steps.map(([m, t]) => [m, link(t)]) }; }) }));
plan.forEach((w, i) => { if (new Date(w.start + 'T12:00Z').getUTCDay() !== 1) fail(w.id + ' is not a Monday'); if (i && (new Date(w.start) - new Date(plan[i - 1].start)) !== 6048e5) fail(w.id + ' gap'); });

/* ---------- write ---------- */
const out = (p, s) => { p = path.join(root, p); fs.mkdirSync(path.dirname(p), { recursive: true }); fs.writeFileSync(p, s); };
const js = (n, v) => `window.${n}=${JSON.stringify(v).replace(/</g, '\\u003c')};\n`;
for (const d of ['lessons', 'assets']) fs.rmSync(path.join(root, d), { recursive: true, force: true });
const site = { plan: planOut, units, mapped,
  lessons: lessons.map(l => ({ id: l.id, title: l.title, unit: l.unit, freq: l.freq, mc: l.probs.filter(p => p.kind === 'mc' && !p.more).map(p => p.id), more: l.probs.filter(p => p.more).map(p => p.id), fr: l.probs.filter(p => p.kind === 'fr').map(p => p.id) })),
  longs: longs.map(l => ({ id: l.id, title: l.title, time: +l.time, topics: l.topics.split(' ') })),
  fk: Object.fromEntries(Object.entries(fmakeys).map(([id, v]) => [id, { ...v, k: scramble(v.k) }])), ck: capkeys,
  papers: { cap: papers.cap, fma: papers.fma }, map: Object.fromEntries(Object.entries(map).map(([y, m]) => ['cap' + y, { mc: m.mc.split(' '), long: m.long }])) };
out('assets/data.js', js('SITE', site) + js('SITE_INDEX', papers.index));
out('assets/bank.js', js('BANK', lessons.flatMap(l => l.probs.filter(p => p.kind === 'mc').map(p => ({ id: p.id, t: l.id, d: p.d, q: p.q, o: p.opts, a: p.a, s: p.sol })))));
const ctx = { lessons, longs, papers, plan: planOut, units, mapped, freq, byId, block, inline };
// A version tag makes browsers fetch new styles and scripts after each change.
const tag = require('crypto').createHash('sha1').update(['site.css', 'app.js', 'sync.js'].map(f => fs.readFileSync(path.join(src, 'assets', f))).join('') + JSON.stringify(site)).digest('hex').slice(0, 8);
for (const [name, html] of Object.entries(tpl.pages(ctx))) out(name, html.replace(/(assets\/[\w]+\.(?:css|js))"/g, `$1?v=${tag}"`));
fs.cpSync(path.join(src, 'assets'), path.join(root, 'assets'), { recursive: true });
const nm = path.join(root, 'node_modules');
fs.mkdirSync(path.join(root, 'assets/fonts'), { recursive: true });
const font = (pkg, file) => fs.copyFileSync(path.join(nm, '@fontsource', pkg, 'files', file), path.join(root, 'assets/fonts', file));
for (const [w, s] of [[400, 'normal'], [400, 'italic'], [700, 'normal']]) font('stix-two-text', `stix-two-text-latin-${w}-${s}.woff2`);
for (const w of [400, 500, 600, 700]) font('barlow-semi-condensed', `barlow-semi-condensed-latin-${w}-normal.woff2`);
let kc = fs.readFileSync(path.join(nm, 'katex/dist/katex.min.css'), 'utf8').replace(/,url\(fonts\/[^)]+\.(?:woff|ttf)\) format\("(?:woff|truetype)"\)/g, '').replace(/url\(fonts\//g, 'url(fonts/');
out('assets/katex.css', kc);
for (const f of fs.readdirSync(path.join(nm, 'katex/dist/fonts'))) if (f.endsWith('.woff2')) fs.copyFileSync(path.join(nm, 'katex/dist/fonts', f), path.join(root, 'assets/fonts', f));
out('.nojekyll', '');

const fr = lessons.flatMap(l => l.probs.filter(p => p.kind === 'fr').map(p => p.id));
const hours = plan.reduce((a, w) => a + w.sessions.reduce((b, s) => b + s.min, 0), 0) / 60;
console.log(`${lessons.length} lessons, ${lessons.flatMap(l => l.probs).length} problems, ${longs.length} long problems, ${plan.reduce((a, w) => a + w.sessions.length, 0)} sessions, ${hours.toFixed(1)} hours`);
console.log('Written problems not in the plan:', fr.filter(i => !usedProblems.has(i)).join(' ') || 'none');
console.log('Long problems not in the plan:', longs.map(l => l.id).filter(i => !usedLong.has(i)).join(' ') || 'none');
