// Page templates. Everything that depends on saved progress is drawn by assets/app.js.
const fs = require('fs'), path = require('path');
const page = f => fs.readFileSync(path.join(__dirname, 'pages', f), 'utf8');
const NAV = [['index', 'Today', 'today'], ['plan', 'Plan'], ['lessons', 'Lessons'], ['drill', 'Drill'], ['long', 'Long problems'], ['papers', 'Past papers'], ['mistakes', 'Mistakes'], ['formulas', 'Formulas'], ['guide', 'Guide']];

function shell({ title, at, kind, body, depth = 0, id = '', scripts = '' }) {
  const b = '../'.repeat(depth);
  return `<!DOCTYPE html>
<html lang="en-CA">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title}</title>
<meta name="description" content="Study plan, lessons and problems for the CAP High School Prize Exam and the Canadian Physics Olympiad camp.">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' fill='%23141414'/%3E%3Ccircle cx='6' cy='16' r='3' fill='%23ffffff'/%3E%3Ccircle cx='13' cy='16' r='3' fill='%23ffffff'/%3E%3Ccircle cx='25' cy='16' r='3' fill='%23ffffff'/%3E%3C/svg%3E">
<script>try{var s=JSON.parse(localStorage.getItem('cpho.v1')||'{}'),t=s.set&&s.set.theme;document.documentElement.dataset.theme=t||'light'}catch(e){document.documentElement.dataset.theme='light'}</script>
<link rel="stylesheet" href="${b}assets/katex.css">
<link rel="stylesheet" href="${b}assets/site.css">
</head>
<body data-page="${kind || at}" data-base="${b}" data-id="${id}">
<a class="skip" href="#main">Skip to content</a>
<header class="top"><div class="wrap"><a class="brand" href="${b}index.html">CPhO training log</a>
<nav aria-label="Main">${NAV.map(([f, t]) => `<a href="${b}${f}.html"${f === at ? ' aria-current="page"' : ''}>${t}</a>`).join('')}</nav>
<div class="clock" id="clock" role="timer"><span>0:00</span><button data-pause>Pause</button><button data-stop aria-label="Stop the timer">Stop</button></div><a id="sync" href="${b}guide.html#sync-setup" hidden>Synced</a><button id="theme" type="button">Dark mode</button></div></header>
<main id="main"><div class="wrap">${body}</div></main>
<footer><div class="wrap">Original lessons and problems. Past papers belong to their publishers and are linked, not copied. Not affiliated with CAP, UBC or AAPT.</div></footer>
<script src="${b}assets/data.js"></script>${scripts.replace(/\{b\}/g, b)}
<script src="${b}assets/app.js"></script>
<script src="${b}assets/sync.js"></script>
</body>
</html>
`;
}
const noscript = '<noscript><p>This page needs JavaScript, because your progress is kept in this browser.</p></noscript>';

exports.pages = c => {
  const out = {}, U = c.units, total = c.mapped * 25, nLong = Object.values(c.freq).reduce((a, b) => a + b[1], 0);
  const add = (file, o) => (out[file] = shell(o));
  add('index.html', { title: 'Today: CPhO training log', at: 'index', kind: 'today', body: `<div id="app"></div>${noscript}` });
  add('plan.html', { title: 'Plan', at: 'plan', body: `<h1>The plan</h1><p style="max-width:44rem">Three sessions a week until mid-March, then about an hour a day. Do a week's sessions on whatever days suit you. Papers are saved for March so that they're still new to you then.</p><div id="app"></div>${noscript}` });

  const per = (n) => (n / c.mapped < 0.95 ? (n / c.mapped).toFixed(1) : (n / c.mapped).toFixed(1));
  add('lessons.html', { title: 'Lessons', at: 'lessons', body: `<div class="lessons"><h1>Lessons</h1><p style="max-width:46rem">Every question on ${c.mapped} past papers (2012 to 2019, then 2022 to 2025) was tagged by topic: ${total} multiple-choice questions and ${nLong} long problems. The middle columns show how often each topic came up. The tags are approximate, but they show where the marks are.</p>${Object.entries(U).map(([u, nm]) => {
    const ls = c.lessons.filter(l => l.unit === u), s = ls.reduce((a, l) => a + l.freq[0], 0);
    return `<h2>${nm}</h2><p class="muted">${Math.round(100 * s / total)}% of the multiple choice</p><table><colgroup><col><col class="n"><col class="n"><col class="st"></colgroup><thead><tr><th>Lesson</th><th class="num">Questions per paper</th><th class="num">Long problems</th><th>Progress</th></tr></thead><tbody>${ls.map(l => `<tr><td><a href="lessons/${l.id}.html">${l.title}</a><br><span class="muted hide-s">${c.inline(l.goal)}</span></td><td class="num">${per(l.freq[0])}</td><td class="num">${l.freq[1] || ''}</td><td data-status="${l.id}"></td></tr>`).join('')}</tbody></table>`;
  }).join('')}</div>` });

  c.lessons.forEach((l, i) => {
    const mc = l.probs.filter(p => p.kind === 'mc' && !p.more), more = l.probs.filter(p => p.more), fr = l.probs.filter(p => p.kind === 'fr'), prev = c.lessons[i - 1], next = c.lessons[i + 1];
    const lv = ['', 'warm-up', 'contest level', 'hard'];
    const top = p => `<div class="n">${p.id.toUpperCase().replace('-', '.')}<span>${lv[p.d]}</span><span class="was"></span></div>`;
    const check = p => `<section class="prob" id="${p.id}" data-a="${p.a}">${top(p)}${p.q}<ul class="opts">${p.opts.map((o, j) => `<li><button class="opt" data-o="${j}"><b>${'ABCDE'[j]}</b><span>${o}</span></button></li>`).join('')}</ul><p class="say" hidden role="status"></p><div class="reveal" hidden>${p.sol}</div><button class="btn small" data-again hidden>Try it again</button></section>`;
    const ref = (y, k, n) => `<button class="ltr real" data-real="cap${y}-${k}${n}" aria-label="${y}, ${k === 'q' ? 'question' : 'long problem'} ${n}">${k === 'q' ? n : 'B' + n}</button>`;
    const real = l.real.length ? `<h2 id="real">Real CAP questions</h2><p>From papers that aren't saved for timed practice. With the answer key file added, tap a number and choose your answer to have it marked. Without it, tap once if you got it right and twice if you missed it.</p><div class="reals ui">${l.real.map(r => `<div><a href="${r.p.exam}" target="_blank" rel="noopener">CAP ${r.p.year}</a><span>${r.q.map(n => ref(r.p.year, 'q', n)).join('')}${r.b.map(n => ref(r.p.year, 'b', n)).join('')}</span></div>`).join('')}</div><div id="realpick" class="realpick ui" hidden></div>` : '';
    const heads = [...l.body.matchAll(/<h3>(.*?)<\/h3>/g)].map(m => m[1]); let k = 0;
    const body = l.body.replace(/<h3>/g, () => `<h3 id="h${++k}">`);
    add(`lessons/${l.id}.html`, { title: l.title, at: 'lessons', kind: 'lesson', id: l.id, depth: 1, body: `<div class="lesson"><article class="read"><h1>${l.title}</h1><p class="goal">${c.inline(l.goal)}</p>
${mc.length ? `<div class="note ui"><p>Think you know this already? <a href="#checks">Do the checks first.</a> If you get ${Math.min(4, mc.length)} or more right, skip to the <a href="#written">written problems</a>.</p></div>` : ''}${body}
${mc.length ? `<h2 id="checks">Checks</h2><p>About 3 minutes each. Commit to an answer before you look.</p>${mc.map(check).join('')}` : ''}
<h2 id="written">Written problems</h2><p>Work on paper. Give each one 10 to 15 honest minutes before opening anything.</p>${fr.map(p => `<section class="prob" id="${p.id}">${top(p)}${p.q}<div class="row">${p.hint ? '<button class="btn small" data-show="hint" aria-expanded="false">Hint</button>' : ''}<button class="btn small" data-show="ans" aria-expanded="false">Answer</button><button class="btn small" data-show="sol" aria-expanded="false">Solution</button></div>${p.hint ? `<div class="reveal" data-box="hint" hidden><p>${p.hint}</p></div>` : ''}<div class="reveal" data-box="ans" hidden><p>${p.ans}</p></div><div class="reveal" data-box="sol" hidden>${p.sol}</div><div class="row self" hidden style="margin-top:.6rem"><span class="ui">How did it go?</span><button class="btn small ok" data-self="1">I got it</button><button class="btn small no" data-self="0">I missed it</button></div><p class="say" hidden role="status"></p></section>`).join('')}
${real}${more.length ? `<details class="more"><summary class="ui">${more.length} more ${more.length === 1 ? 'question' : 'questions'}, kept for drills</summary>${more.map(check).join('')}</details>` : ''}
<nav class="pn ui" aria-label="Lessons">${prev ? `<a href="${prev.id}.html">Previous: ${prev.title}</a>` : '<span></span>'}${next ? `<a href="${next.id}.html">Next: ${next.title}</a>` : ''}</nav></article>
<aside class="rail"><p><b>On past papers</b><br>${l.freq[0]} of ${total} multiple choice<br>${l.freq[1]} of ${nLong} long problems</p><p><b>Your progress</b><br><span id="railstat"></span></p><ul>${heads.map((h, j) => `<li><a href="#h${j + 1}">${h}</a></li>`).join('')}${mc.length ? '<li><a href="#checks"><b>Checks</b></a></li>' : ''}<li><a href="#written"><b>Written problems</b></a></li>${l.real.length ? '<li><a href="#real"><b>Real CAP questions</b></a></li>' : ''}</ul></aside></div>` });
  });

  add('long.html', { title: 'Long problems', at: 'long', body: `<h1>Long problems</h1><p style="max-width:44rem">Twelve original problems in the style of Section B, each out of 20. Section B is 60% of the exam, so write these out in full and mark yourself with the scheme. Time is what a strong answer should take.</p><p>${c.longs.map(l => `<a href="#${l.id}">${l.title}</a>`).join(', ')}</p>${c.longs.map(l => `<article class="read lp" id="${l.id}" style="max-width:50rem;margin-bottom:1.5rem"><h2 style="border:0;margin:0;padding:0;font-size:1.8rem">${l.title}</h2><p class="goal" style="margin-bottom:.8rem">${c.inline(l.intro)}</p><p class="ui">Uses ${l.topics.split(' ').map(t => `<a href="lessons/${t}.html">${c.byId[t].title.toLowerCase()}</a>`).join(', ')}. <button class="btn small" data-clock="${l.time}">Start ${l.time} min timer</button> <b class="total"></b></p>${l.body}${l.parts.map((p, i) => `<section class="part prob"><div class="n">Part (${'abcdef'[i]})<span>${p.marks_n} marks</span></div>${p.q}<button class="btn small" data-show="1">Show solution and marking</button><div class="reveal" hidden><p><b>${p.ans}</b></p>${p.sol}<p class="ui"><b>Marks:</b> ${p.marks}</p><p class="ui"><label>Your mark <select data-max="${p.marks_n}"><option value=""></option>${Array.from({ length: p.marks_n + 1 }, (_, n) => `<option>${n}</option>`).join('')}</select> of ${p.marks_n}</label></p></div></section>`).join('')}</article>`).join('')}` });

  add('drill.html', { title: 'Drill', at: 'drill', body: `<div id="app"></div>${noscript}`, scripts: '<script src="{b}assets/bank.js"></script>' });

  const role = { full: 'Save for a full timed paper', mc: 'Save the multiple choice for a checkpoint', base: 'Baseline', open: 'Free to use any time', mix: 'Mixed practice in March', topic: 'By topic, at the end of each lesson', check: 'Save for the mid-February checkpoint' };
  const x = (h, t) => `<a href="${h}" target="_blank" rel="noopener">${t}</a>`;
  add('papers.html', { title: 'Past papers', at: 'papers', body: `<h1>Past papers</h1><p style="max-width:46rem">Each paper opens on its publisher's site. Use the answer sheet here to time yourself and mark it, and it will sort your misses by lesson. F=ma papers mark themselves with AAPT's keys, and CAP papers from 2012 to 2025 do too once you <a href="guide.html#keys">add the answer key file</a>.</p><h2 style="margin-top:1.5rem">Your results</h2><div id="history"></div>
<h2 style="margin-top:2rem">CAP High School Prize Exam</h2><p style="max-width:46rem">There was no exam in 2020 or 2021. Solutions for 2024 and later are open on ${x(c.papers.index, "UBC's page")}. For older ones, email capexam@physics.ubc.ca with "password" in the subject line.</p>
<div class="scroll"><table><thead><tr><th>Paper</th><th>Use</th><th>Answer sheet</th><th>Open</th><th>Result</th></tr></thead><tbody>${c.papers.cap.map(p => `<tr><td><b>${p.year}</b></td><td>${role[p.role]}</td><td><a href="paper.html?id=${p.id}&amp;mode=${p.role === 'full' ? 'full' : 'mc'}">Time and mark it</a></td><td>${p.exam ? x(p.exam, 'Paper') : x(c.papers.index, "On UBC's page")}${p.sol ? ', ' + x(p.sol, 'solutions') : ''}</td><td data-paper="${p.id}"></td></tr>`).join('')}</tbody></table></div>
<h2 style="margin-top:2rem">F=ma, the first round in the United States</h2><p style="max-width:46rem">25 mechanics questions in 75 minutes, the same pace as CAP's Section A. Good practice for the ${Math.round(100 * c.lessons.filter(l => l.unit === 'm').reduce((a, l) => a + l.freq[0], 0) / total)}% of CAP that is mechanics, and no help with the rest. Newer papers are harder.</p>
<div class="scroll"><table><thead><tr><th>Paper</th><th>Use</th><th>Answer sheet</th><th>Open</th><th>Result</th></tr></thead><tbody>${c.papers.fma.map(p => `<tr><td><b>${p.name.replace('F=ma ', '')}</b></td><td>${role[p.role]}</td><td><a href="paper.html?id=${p.id}&amp;mode=mc">Time and mark it</a></td><td>${x(p.exam, 'Paper')}, ${x(p.sol, 'solutions')}</td><td data-paper="${p.id}"></td></tr>`).join('')}</tbody></table></div>
<h2 style="margin-top:2rem">USAPhO, the second round</h2><p style="max-width:46rem">Harder than CAP and calculus-based. Use single problems as a stretch once your CAP long problems are going well, or to get ready for camp if you're invited.</p><p>${c.papers.usapho.map(p => `${x(p.exam, p.name.replace('USAPhO ', ''))} (${x(p.sol, 'solutions')})`).join(', ')}</p>
<h2 style="margin-top:2rem">Other practice</h2><ul><li>${x('https://www.aapt.org/programs/physicsbowl/', 'PhysicsBowl')}: easier and faster than CAP, with wide topic coverage. Good for speed.</li><li>${x('https://knzhou.github.io/', "Kevin Zhou's olympiad handouts")}: excellent, and well past CAP level. Save them for after the exam or for camp.</li></ul>` });
  add('paper.html', { title: 'Paper', at: 'papers', kind: 'paper', body: `<div id="app"></div>${noscript}` });
  add('mistakes.html', { title: 'Mistakes', at: 'mistakes', body: `<div id="app"></div>${noscript}` });
  add('formulas.html', { title: 'Formulas', at: 'formulas', body: `<article class="read" style="max-width:54rem">${c.block(page('formulas.md'))}</article>` });
  add('guide.html', { title: 'Guide', at: 'guide', body: `<article class="read" style="max-width:48rem">${c.block(page('guide.md').replace(/%%(\w)%%/g, (_, u) => Math.round(100 * c.lessons.filter(l => l.unit === u).reduce((a, l) => a + l.freq[0], 0) / total) + '%'))}</article>` });
  return out;
};
