// Line diagrams for the lessons. Each entry is [width, height, alt text, svg body].
// Classes (styled in site.css): k ink line, a accent line, d dashed, s soft fill, K ink fill, A accent fill, t text.
const n = v => +v.toFixed(1);
const L = (x1, y1, x2, y2, c = 'k') => `<line x1="${n(x1)}" y1="${n(y1)}" x2="${n(x2)}" y2="${n(y2)}" class="${c}"/>`;
const P = (d, c = 'k') => `<path d="${d}" class="${c}"/>`;
const C = (x, y, r, c = 'k') => `<circle cx="${n(x)}" cy="${n(y)}" r="${n(r)}" class="${c}"/>`;
const R = (x, y, w, h, c = 'k', rx = 0) => `<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" rx="${rx}" class="${c}"/>`;
const T = (x, y, s, anchor = 'middle', c = 't') => `<text x="${n(x)}" y="${n(y)}" text-anchor="${anchor}" class="${c}">${s}</text>`;
const V = s => `<tspan class="v">${s}</tspan>`; // variable, italic
const sub = s => `<tspan class="sub" dy="4">${s}</tspan><tspan dy="-4"></tspan>`;
function A(x1, y1, x2, y2, c = 'a') { // arrow
  const a = Math.atan2(y2 - y1, x2 - x1), h = 8, w = 0.42;
  const p = (t) => `${n(x2 - h * Math.cos(a + t))},${n(y2 - h * Math.sin(a + t))}`;
  return L(x1, y1, x2 - 5 * Math.cos(a), y2 - 5 * Math.sin(a), c) +
    `<polygon points="${n(x2)},${n(y2)} ${p(w)} ${p(-w)}" class="${c === 'a' ? 'A' : 'K'}"/>`;
}
function Z(x1, y1, x2, y2, c = 'k') { // resistor with leads
  const len = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / len, uy = (y2 - y1) / len, body = Math.min(44, len * 0.6), s = (len - body) / 2;
  let d = `M${n(x1)} ${n(y1)}L${n(x1 + ux * s)} ${n(y1 + uy * s)}`;
  for (let i = 0; i < 6; i++) { const t = s + body * (i + 0.5) / 6, o = i % 2 ? -7 : 7; d += `L${n(x1 + ux * t - uy * o)} ${n(y1 + uy * t + ux * o)}`; }
  return P(d + `L${n(x2 - ux * s)} ${n(y2 - uy * s)}L${n(x2)} ${n(y2)}`, c);
}
function H(x1, x2, y, dir = 1) { // hatched ground
  let s = L(x1, y, x2, y);
  for (let x = x1 + 6; x <= x2; x += 10) s += L(x, y, x - 6, y + 7 * dir, 'h');
  return s;
}
const rad = d => d * Math.PI / 180;

const F = {
  slope() {
    const al = rad(28), x0 = 40, y0 = 200, len = 290, ex = x0 + len * Math.cos(al), ey = y0 - len * Math.sin(al);
    const th = al / 2 + Math.PI / 4, Rr = 215, v2 = Rr * (1 + Math.sin(al)); // g = 1 units
    let d = '';
    for (let i = 0; i <= 40; i++) { const x = Rr * Math.cos(al) * i / 40, y = x * Math.tan(th) - x * x * (1 + Math.tan(th) ** 2) / (2 * v2); d += (i ? 'L' : 'M') + n(x0 + x) + ' ' + n(y0 - y); }
    return [350, 225, 'Projectile launched up a slope, with its launch direction halfway between the slope and the vertical',
      P(`M${x0} ${y0}L${n(ex)} ${n(ey)}L${n(ex)} ${y0}Z`, 's') + L(x0, y0, ex, ey) + L(x0, y0, ex, y0) + L(x0, y0, x0, 28, 'k d') +
      P(d, 'a') + A(x0, y0, x0 + 78 * Math.cos(th), y0 - 78 * Math.sin(th), 'a') +
      P(`M${x0 + 60} ${y0}A60 60 0 0 0 ${n(x0 + 60 * Math.cos(al))} ${n(y0 - 60 * Math.sin(al))}`) + T(x0 + 76, y0 - 11, V('α')) +
      T(x0 + 64, y0 - 72, V('v'), 'start') + T(x0 + Rr * Math.cos(al) + 4, y0 - Rr * Math.sin(al) + 24, V('R'), 'start') + T(x0 + 6, 38, 'vertical', 'start', 't m')];
  },
  pulley() {
    return [350, 215, 'A block on a table joined by a string over a fixed pulley and under a movable pulley that carries mass M',
      H(20, 190, 90) + R(45, 56, 52, 34, 's') + R(45, 56, 52, 34) + T(71, 78, V('m')) + L(97, 70, 205, 70, 'a') +
      C(205, 82, 12) + L(190, 90, 205, 82) + L(217, 82, 217, 140, 'a') + P('M217 140A15 15 0 0 0 247 140', 'a') + L(247, 140, 247, 34, 'a') + H(228, 268, 34, -1) +
      C(232, 140, 15) + L(232, 140, 232, 172) + R(212, 172, 40, 30, 's') + R(212, 172, 40, 30) + T(232, 192, V('M')) +
      A(285, 150, 285, 192) + T(294, 176, V('a'), 'start') + A(55, 44, 92, 44) + T(73, 36, '2' + V('a'))];
  },
  orbit() {
    const cx = 175, cy = 100, a = 130, b = 78, c = Math.sqrt(a * a - b * b), fx = cx - c;
    return [350, 205, 'Elliptical orbit with velocities at the nearest and farthest points',
      `<ellipse cx="${cx}" cy="${cy}" rx="${a}" ry="${b}" class="k"/>` + C(fx, cy, 12, 'K') + L(cx - a, cy, cx + a, cy, 'k d') +
      C(cx - a, cy, 4, 'A') + C(cx + a, cy, 4, 'A') + A(cx - a, cy, cx - a, cy - 74) + A(cx + a, cy, cx + a, cy + 32) +
      T(cx - a + 8, cy - 62, V('v') + sub('p'), 'start') + T(cx + a + 8, cy + 28, V('v') + sub('a'), 'start') +
      T((cx - a + fx) / 2 + 1, cy + 18, V('r') + sub('p')) + T((fx + cx + a) / 2, cy + 18, V('r') + sub('a'))];
  },
  ladder() {
    const th = rad(60), l = 190, fx = 95, fy = 205, tx = fx + l * Math.cos(th), ty = fy - l * Math.sin(th), mx = (fx + tx) / 2, my = (fy + ty) / 2;
    return [350, 240, 'Forces on a ladder leaning against a smooth wall',
      H(40, tx, fy) + L(tx, fy, tx, 20) + [...Array(17)].map((_, i) => L(tx, 28 + i * 10, tx + 7, 22 + i * 10, 'h')).join('') +
      L(fx, fy, tx, ty, 'k w') + A(mx, my, mx, my + 62) + T(mx + 8, my + 54, V('mg'), 'start') +
      A(tx, ty, tx - 55, ty) + T(tx - 50, ty - 8, V('N') + sub('w'), 'end') + A(fx, fy, fx, fy - 70) + T(fx - 8, fy - 60, V('N'), 'end') +
      A(fx, fy, fx + 55, fy) + T(fx + 62, fy - 8, V('f'), 'start') + T(fx + 24, fy - 12, V('θ'))];
  },
  atwood() {
    return [350, 225, 'Two masses hanging over a heavy pulley with different tensions on each side',
      H(140, 210, 20, -1) + L(175, 20, 175, 60) + C(175, 60, 34, 's') + C(175, 60, 34) + C(175, 60, 3, 'K') +
      L(141, 60, 141, 130) + L(209, 60, 209, 165) + R(122, 130, 38, 28, 's') + R(122, 130, 38, 28) + T(141, 149, V('m') + sub('2')) +
      R(186, 165, 46, 36, 's') + R(186, 165, 46, 36) + T(209, 188, V('m') + sub('1')) +
      A(141, 130, 141, 92) + T(132, 104, V('T') + sub('2'), 'end') + A(209, 165, 209, 112) + T(218, 128, V('T') + sub('1'), 'start') +
      A(252, 158, 252, 200) + T(260, 184, V('a'), 'start') + T(175, 84, V('I'))];
  },
  rolling() {
    const y = 120, r = 62, x = 130;
    return [350, 215, 'Velocity arrows on a rolling wheel',
      C(x, y, r, 's') + C(x, y, r) + H(40, 300, y + r) + A(x, y - r, x + 130, y - r) + A(x, y, x + 65, y) + C(x, y, 3, 'K') + C(x, y + r, 4, 'A') +
      T(x + 138, y - r + 5, '2' + V('v'), 'start') + T(x + 73, y + 5, V('v'), 'start') + T(x - 8, y + r - 14, 'at rest', 'end', 't m') + L(x, y - r, x, y + r, 'k d') + L(x, y + r, x + 130, y - r, 'a d')];
  },
  rodhit() {
    const a = rad(40), l = 150, x = 190, y = 30;
    return [350, 215, 'Clay hits the bottom of a hanging rod, which then swings up',
      H(165, 215, y, -1) + C(x, y + 4, 4, 'K') + L(x, y + 4, x, y + l, 'k w') + L(x, y + 4, x + l * Math.sin(a), y + l * Math.cos(a), 'k w g') +
      C(x + l * Math.sin(a), y + l * Math.cos(a), 8, 'g K') + C(90, y + l, 8, 'A') + A(100, y + l, 155, y + l) + T(125, y + l - 9, V('v')) + T(90, y + l + 24, V('m')) +
      P(`M${x} ${y + 50}A46 46 0 0 0 ${n(x + 46 * Math.sin(a))} ${n(y + 4 + 46 * Math.cos(a))}`) + T(x + 20, y + 68, V('θ')) + T(x - 10, y + 84, V('M') + ', ' + V('L'), 'end')];
  },
  heating() {
    const p = [[45, 175], [85, 140], [150, 140], [215, 75], [300, 75], [325, 50]];
    return [350, 220, 'Temperature against time while heating at constant power',
      A(45, 195, 45, 20, 'k') + A(45, 195, 338, 195, 'k') + P('M' + p.map(q => q.join(' ')).join('L'), 'a') +
      T(52, 26, 'temperature', 'start') + T(334, 212, 'time', 'end') + T(118, 131, 'melting') + T(258, 66, 'boiling') +
      T(62, 178, 'solid', 'start', 't m') + T(188, 118, 'liquid', 'start', 't m') + T(322, 44, 'gas', 'end', 't m')];
  },
  pv() {
    const x0 = 60, y0 = 190, sx = 75, sy = 120, pts = f => { let d = ''; for (let i = 0; i <= 30; i++) { const v = 1 + 2.1 * i / 30; d += (i ? 'L' : 'M') + n(x0 + sx * v) + ' ' + n(y0 - sy * f(v)); } return d; };
    return [350, 220, 'Constant pressure, isothermal and adiabatic expansions on a P-V diagram',
      A(x0, y0, x0, 20, 'k') + A(x0, y0, 335, y0, 'k') + T(x0 - 10, 30, V('P'), 'end') + T(330, y0 + 18, V('V'), 'end') +
      P(pts(() => 1), 'k') + P(pts(v => 1 / v), 'a') + P(pts(v => v ** (-5 / 3)), 'k d') + L(x0 + sx, y0 - sy, x0 + sx, y0 - 20, 'k') + C(x0 + sx, y0 - sy, 4, 'K') +
      T(250, y0 - sy - 8, 'constant pressure') + T(232, y0 - 66, 'isothermal', 'start') + T(206, y0 - 13, 'adiabatic', 'start') + T(x0 + sx - 8, y0 - 70, 'constant', 'end', 't m') + T(x0 + sx - 8, y0 - 56, 'volume', 'end', 't m')];
  },
  beaker() {
    return [350, 225, 'Ball on a string submerged in a beaker of water standing on a scale',
      H(140, 210, 14, -1) + L(175, 14, 175, 100) + P('M110 60L110 170L240 170L240 60') + R(111, 80, 128, 89, 's') + L(110, 80, 240, 80) + C(175, 116, 16, 'K') +
      A(175, 100, 175, 72) + T(250, 96, 'water pushes up', 'start', 't m') + A(175, 132, 175, 162) + T(250, 152, 'ball pushes down', 'start', 't m') +
      R(95, 172, 160, 24, 'k', 3) + T(175, 189, 'reading + ' + V('F') + sub('B')) + H(70, 280, 197)];
  },
  capillary() {
    return [350, 220, 'Water rising inside a thin tube above the level outside',
      R(50, 130, 250, 70, 's') + P('M50 90L50 200L300 200L300 90') + L(50, 130, 160, 130) + L(190, 130, 300, 130) + R(160.5, 62, 29, 90, 's') + L(160, 25, 160, 165) + L(190, 25, 190, 165) +
      P('M160 54Q175 74 190 54') + A(160, 54, 160, 28) + A(190, 54, 190, 28) + T(198, 40, V('γ') + ' pulls up', 'start') +
      A(225, 95, 225, 66, 'k') + A(225, 95, 225, 130, 'k') + T(233, 102, V('h'), 'start') + T(175, 182, '2' + V('r'))];
  },
  image() {
    return [350, 205, 'A charge near a grounded plate and its image charge',
      L(175, 15, 175, 180, 'k w') + L(175, 180, 175, 188) + L(163, 188, 187, 188) + L(167, 193, 183, 193) + L(171, 198, 179, 198) +
      C(85, 95, 13, 'A') + T(85, 100, '+', 'middle', 't i') + C(265, 95, 13, 'k d') + T(265, 100, '−') + L(98, 95, 252, 95, 'k d') +
      T(130, 88, V('d')) + T(218, 88, V('d')) + T(85, 72, V('q')) + T(265, 72, '−' + V('q')) + A(85, 122, 135, 122) + T(110, 140, V('F')) + T(265, 125, 'image', 'middle', 't m')];
  },
  bridge() {
    return [350, 230, 'Bridge circuit with five resistors',
      Z(175, 25, 90, 115) + Z(175, 25, 260, 115) + Z(90, 115, 175, 205) + Z(260, 115, 175, 205) + Z(90, 115, 260, 115, 'a') +
      [[175, 25], [90, 115], [260, 115], [175, 205]].map(p => C(...p, 3.5, 'K')).join('') +
      T(112, 64, '1.0 Ω', 'end') + T(238, 64, '2.0 Ω', 'start') + T(112, 172, '2.0 Ω', 'end') + T(238, 172, '1.0 Ω', 'start') + T(175, 100, '1.0 Ω') +
      T(78, 120, 'A', 'end') + T(272, 120, 'B', 'start') + T(187, 24, '10 V', 'start') + T(187, 214, '0 V', 'start')];
  },
  rc() {
    const x0 = 55, y0 = 180; let d = '';
    for (let i = 0; i <= 40; i++) { const t = i / 40 * 5; d += (i ? 'L' : 'M') + n(x0 + t * 52) + ' ' + n(y0 - 125 * (1 - Math.exp(-t))); }
    return [350, 215, 'Capacitor voltage rising to its final value, reaching 63 percent after one time constant',
      A(x0, y0, x0, 20, 'k') + A(x0, y0, 338, y0, 'k') + L(x0, y0 - 125, x0 + 265, y0 - 125, 'k d') + P(d, 'a') + L(x0 + 52, y0, x0 + 52, y0 - 79, 'k d') + L(x0, y0 - 79, x0 + 52, y0 - 79, 'k d') +
      T(x0 - 8, y0 - 75, '63%', 'end', 't m') + T(x0 - 8, y0 - 121, V('V') + sub('f'), 'end') + T(x0 + 52, y0 + 18, V('τ')) + T(332, y0 + 18, V('t'), 'end') + T(x0 + 160, y0 - 133, 'capacitor acts like a gap', 'middle', 't m') + T(x0 + 62, y0 - 10, 'at first it acts like a wire', 'start', 't m')];
  },
  spec() {
    const dots = []; for (let x = 178; x < 345; x += 22) for (let y = 24; y < 215; y += 22) dots.push(L(x - 2.5, y - 2.5, x + 2.5, y + 2.5, 'k g'), L(x - 2.5, y + 2.5, x + 2.5, y - 2.5, 'k g'));
    return [350, 225, 'Velocity selector followed by semicircular ion paths of two sizes',
      dots.join('') + L(40, 150, 140, 150) + L(40, 186, 140, 186) + T(90, 142, '+ + + +') + T(90, 203, '− − − −') + T(90, 124, V('v') + ' = ' + V('E') + '/' + V('B')) +
      A(20, 168, 160, 168) + L(168, 10, 168, 158) + L(168, 178, 168, 215) + P('M168 168A50 50 0 0 0 168 68', 'a') + P('M168 168A66 66 0 0 0 168 36', 'a') +
      T(191, 122, 'light', 'middle', 't m') + T(242, 104, 'heavy', 'start', 't m') + T(160, 72, '2' + V('r') + sub('1'), 'end') + T(160, 40, '2' + V('r') + sub('2'), 'end') + T(338, 221, V('B') + ' in', 'end')];
  },
  rails() {
    const x = []; for (let i = 0; i < 5; i++) for (let j = 0; j < 6; j++) { const a = 128 + i * 24, b = 52 + j * 26; x.push(L(a - 3, b - 3, a + 3, b + 3, 'g k'), L(a - 3, b + 3, a + 3, b - 3, 'g k')); }
    return [350, 230, 'Rod sliding down two vertical rails joined by a resistor, in a field pointing into the page',
      x.join('') + Z(112, 22, 238, 22) + L(112, 22, 112, 215) + L(238, 22, 238, 215) + T(175, 12, V('R')) + L(106, 130, 244, 130, 'k w') +
      A(175, 130, 175, 82) + T(184, 96, V('F') + ' = ' + V('BIL'), 'start') + A(175, 130, 175, 176, 'k') + T(184, 170, V('mg'), 'start') + A(262, 130, 262, 170) + T(270, 156, V('v'), 'start') + T(96, 70, V('B') + ' in', 'end')];
  },
  wave() {
    const w = s => { let d = ''; for (let x = 0; x <= 280; x += 4) d += (x ? 'L' : 'M') + (35 + x) + ' ' + n(95 - 48 * Math.sin((x - s) * 2 * Math.PI / 160)); return d; };
    const px = 35 + 160, qx = 35 + 80;
    return [350, 180, 'Snapshot of a wave moving right, with a dashed copy a moment later',
      L(25, 95, 330, 95, 'k g') + P(w(0), 'k') + P(w(14), 'a d') + C(px, 95, 4.5, 'K') + C(qx, 95, 4.5, 'K') + A(px, 95, px, 128) + A(qx, 95, qx, 62) +
      T(px + 9, 92, 'P', 'start') + T(qx - 9, 112, 'Q', 'end') + A(250, 22, 305, 22, 'k') + T(242, 27, 'wave moves', 'end')];
  },
  pool() {
    const sx = 165, sy = 185, y = 95, d = sy - y, n1 = 1.33, r = d * Math.tan(Math.asin(1 / n1));
    const ray = a => { const x = sx + d * Math.tan(rad(a)), b = Math.asin(n1 * Math.sin(rad(a))); return L(sx, sy, x, y, 'a') + A(x, y, x + 60 * Math.sin(b), y - 60 * Math.cos(b)); };
    const rx = sx + d * Math.tan(rad(56));
    return [350, 210, 'Rays from a lamp under water: refracted, at the critical angle, and totally reflected',
      R(10, y, 330, 105, 's') + L(10, y, 340, y) + L(10, 200, 340, 200) + ray(0) + ray(-27) + ray(27) + L(sx, sy, sx - r, y, 'a') + A(sx - r, y, 14, y - 2) +
      L(sx, sy, rx, y, 'a') + A(rx, y, rx + 38, y + 38 / Math.tan(rad(56))) + C(sx, sy, 6, 'K') + T(sx - r - 6, y - 12, 'critical angle', 'middle', 't m') +
      T(rx - 8, y - 10, 'all reflected', 'middle', 't m') + T(330, 24, 'air', 'end') + T(330, 190, 'water', 'end')];
  },
  film() {
    const y1 = 85, y2 = 145;
    return [350, 225, 'Light reflecting from the top and bottom surfaces of a thin film',
      R(30, y1, 290, y2 - y1, 's') + L(30, y1, 320, y1) + L(30, y2, 320, y2) + A(70, 20, 120, y1, 'k') + A(120, y1, 170, 20) +
      L(120, y1, 148, y2, 'k') + L(148, y2, 176, y1, 'k') + A(176, y1, 226, 20) + T(236, 30, 'these two interfere', 'start', 't m') +
      A(285, 115, 285, y1, 'k') + A(285, 115, 285, y2, 'k') + T(294, 120, V('t'), 'start') + T(40, 120, V('n') + sub('film'), 'start') + T(40, 60, 'air', 'start') + T(40, 175, 'below', 'start') +
      T(204, 78, 'flip if the film is denser', 'start', 't x') + T(162, 162, 'flip if the lower layer is denser', 'start', 't x')];
  },
  compton() {
    const wv = (x, y, a, len) => { let d = ''; for (let i = 0; i <= 60; i++) { const s = len * i / 60, o = 6 * Math.sin(s / 5.2); d += (i ? 'L' : 'M') + n(x + s * Math.cos(a) - o * Math.sin(a)) + ' ' + n(y + s * Math.sin(a) + o * Math.cos(a)); } return P(d, 'a'); };
    const th = rad(-50);
    return [350, 210, 'A photon scattering from an electron at rest',
      wv(20, 115, 0, 120) + A(140, 115, 158, 115) + C(172, 115, 8, 'K') + L(185, 115, 330, 115, 'k d') + wv(181, 106, th, 95) + A(181 + 95 * Math.cos(th), 106 + 95 * Math.sin(th), 181 + 112 * Math.cos(th), 106 + 112 * Math.sin(th)) +
      A(178, 121, 262, 172, 'k') + T(270, 182, 'electron', 'start') + T(75, 96, V('λ')) + T(228, 40, V('λ′'), 'end') + P('M222 115A50 50 0 0 0 204 77') + T(232, 100, V('θ'))];
  },
};
module.exports = function figure(name, caption) {
  if (!F[name]) throw new Error('no figure ' + name);
  const [w, h, alt, body] = F[name]();
  const svg = `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${alt}">${body}</svg>`;
  return `<figure class="fig">${svg}${caption ? `<figcaption>${caption}</figcaption>` : ''}</figure>`;
};
module.exports.names = Object.keys(F);
