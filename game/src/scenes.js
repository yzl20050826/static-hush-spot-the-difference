// Original code-drawn scenes for "Static Hush — Spot the Difference".
// Every picture is inline SVG generated here: no image files, no network.
// render(level, variant) draws the left picture for variant 0 and the right
// picture for variant 1; variant 1 applies that level's differences, whose
// click targets live in LEVELS[i].diffs (800x600 picture coordinates).

const R = (x, y, w, h, fill, extra = '') =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" ${extra}/>`;
const C = (cx, cy, r, fill, extra = '') => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}" ${extra}/>`;
const L = (x1, y1, x2, y2, stroke, w = 3, extra = '') =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${stroke}" stroke-width="${w}" stroke-linecap="round" ${extra}/>`;
const T = (x, y, text, size, fill, extra = '') =>
  `<text x="${x}" y="${y}" font-family="Georgia, 'Times New Roman', serif" font-size="${size}" fill="${fill}" ${extra}>${text}</text>`;
const P = (points, fill, extra = '') => `<polygon points="${points}" fill="${fill}" ${extra}/>`;
const E = (cx, cy, rx, ry, fill, extra = '') =>
  `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${fill}" ${extra}/>`;

function stars(seed, n, w, h, color = '#f7ead0') {
  let s = seed, out = '';
  const rnd = () => ((s = (s * 1103515245 + 12345) % 2147483648) / 2147483648);
  for (let i = 0; i < n; i++) {
    const x = Math.round(rnd() * w), y = Math.round(rnd() * h), r = (rnd() * 1.8 + 0.7).toFixed(1);
    out += C(x, y, r, color, `opacity="${(0.35 + rnd() * 0.6).toFixed(2)}"`);
  }
  return out;
}

function bookRow(x, y, n, seed) {
  const cols = ['#b5524a', '#4a7a8c', '#c9a24b', '#5d7a52', '#7a5d8c', '#a86a4a', '#4a5d8c'];
  let s = seed, out = '';
  for (let i = 0; i < n; i++) {
    s = (s * 1103515245 + 12345) % 2147483648;
    const bw = 13 + (s % 9), bh = 44 + (s % 22);
    out += R(x, y - bh, bw, bh, cols[(s >> 4) % cols.length], 'rx="2"');
    out += R(x + 3, y - bh + 6, bw - 6, 3, '#e8dcc0', 'opacity="0.55"');
    x += bw + 3;
  }
  return out;
}

/* ---------------- Level 1: the empty classroom at 3:33 ---------------- */

function classroom(v) {
  const d = (id) => v === 1 && id; // truthy only on the changed picture
  let s = '';
  s += `<defs>
    <linearGradient id="wall1" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#cfd6c8"/><stop offset="1" stop-color="#a9b39b"/></linearGradient>
    <linearGradient id="floor1" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#8a6f52"/><stop offset="1" stop-color="#5f4630"/></linearGradient>
    <linearGradient id="win1" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#fdf6dd"/><stop offset="1" stop-color="#f2d492"/></linearGradient>
  </defs>`;
  s += R(0, 0, 800, 405, 'url(#wall1)');
  s += R(0, 405, 800, 195, 'url(#floor1)');
  for (let i = 0; i <= 8; i++) s += L(400 + (i - 4) * 55, 405, 400 + (i - 4) * 165, 600, '#4e3826', 2, 'opacity="0.5"');
  for (let i = 0; i < 4; i++) s += L(0, 440 + i * 48, 800, 440 + i * 48, '#4e3826', 2, 'opacity="0.35"');
  s += R(0, 398, 800, 10, '#7c8a6e');

  // ceiling lights (diff: middle lamp dark on the right)
  for (const x of [190, 400, 610]) {
    const off = d(x === 400);
    s += L(x, 0, x, 26, '#5a5a52', 4);
    s += P(`${x - 46},52 ${x + 46},52 ${x + 30},26 ${x - 30},26`, '#e8e4d4');
    s += E(x, 56, 40, 8, off ? '#9a968a' : '#fff3c4', off ? '' : 'opacity="0.95"');
    if (!off) s += P(`${x - 70},60 ${x + 70},60 ${x + 130},405 ${x - 130},405`, '#fff3c4', 'opacity="0.07"');
  }

  // windows with curtains (diff: curtain colour)
  for (const wx of [38, 132]) {
    const curtain = v === 1 && wx === 38 ? '#8c4a6e' : '#4a7a72';
    s += R(wx, 78, 84, 228, 'url(#win1)', 'stroke="#6e7a62" stroke-width="6"');
    s += L(wx + 42, 78, wx + 42, 306, '#6e7a62', 5);
    s += L(wx, 192, wx + 84, 192, '#6e7a62', 5);
    s += C(wx + 62, 118, 17, '#fff8e0', 'opacity="0.9"');
    s += P(`${wx - 4},70 ${wx + 26},70 ${wx + 18},240 ${wx - 2},300`, curtain);
    s += P(`${wx + 88},70 ${wx + 58},70 ${wx + 66},240 ${wx + 86},300`, curtain);
  }
  s += R(28, 62, 200, 8, '#5a6650', 'rx="4"');

  // blackboard (diff: chalk moon becomes a star)
  s += R(262, 92, 300, 182, '#33523f', 'stroke="#7a5c3e" stroke-width="10" rx="4"');
  s += T(288, 138, 'dream log — day 33', 25, '#e9f2e4', 'font-style="italic"');
  s += T(288, 182, 'if the clock stops,', 21, '#cfe0cc');
  s += T(288, 212, 'count your shadows.', 21, '#cfe0cc');
  s += T(288, 252, '3 : 33', 30, '#f2d492');
  if (v === 1) {
    s += P('508,118 516,140 539,140 521,154 528,177 508,163 488,177 495,154 477,140 500,140', '#f7ead0');
  } else {
    s += C(508, 146, 24, '#f7ead0');
    s += C(520, 138, 20, '#33523f');
  }
  s += R(262, 276, 300, 8, '#7a5c3e');
  s += R(300, 268, 34, 8, '#e9f2e4', 'rx="3"');
  s += R(470, 266, 44, 10, '#8c4a4a', 'rx="3"');

  // wall clock (diff: minute hand moves)
  s += C(652, 128, 46, '#f4efe0', 'stroke="#5a4a38" stroke-width="7"');
  for (let i = 0; i < 12; i++) {
    const a = (i * Math.PI) / 6;
    s += C(652 + Math.sin(a) * 36, 128 - Math.cos(a) * 36, i % 3 === 0 ? 3.4 : 1.8, '#5a4a38');
  }
  const minA = ((v === 1 ? 44 : 33) / 60) * Math.PI * 2;
  const hrA = ((3 + 33 / 60) / 12) * Math.PI * 2;
  s += L(652, 128, 652 + Math.sin(hrA) * 22, 128 - Math.cos(hrA) * 22, '#33302a', 6);
  s += L(652, 128, 652 + Math.sin(minA) * 33, 128 - Math.cos(minA) * 33, '#33302a', 4);
  s += C(652, 128, 4.5, '#b5524a');

  // poster (diff: sun becomes moon) and door (diff: sign arrow flips)
  s += R(606, 206, 92, 118, '#e9dfc8', 'stroke="#8a7a5c" stroke-width="4"');
  if (v === 1) {
    s += C(652, 248, 22, '#4a5d8c'); s += C(663, 240, 18, '#e9dfc8');
  } else {
    s += C(652, 248, 20, '#e0a83c');
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4;
      s += L(652 + Math.cos(a) * 25, 248 + Math.sin(a) * 25, 652 + Math.cos(a) * 33, 248 + Math.sin(a) * 33, '#e0a83c', 4);
    }
  }
  s += T(652, 306, 'wake up', 17, '#6e5c42', 'text-anchor="middle" font-style="italic"');
  s += R(716, 140, 72, 268, '#7a5c3e', 'stroke="#5c4430" stroke-width="5"');
  s += R(730, 162, 44, 96, '#a8c4c9', 'stroke="#5c4430" stroke-width="4"');
  s += R(728, 108, 48, 24, '#33523f', 'rx="4"');
  s += T(752, 125, v === 1 ? '←' : '→', 19, '#f7ead0', 'text-anchor="middle"');
  s += C(728, 282, 6, '#c9a24b');

  // plant (diff: one flower missing)
  s += P('34,392 92,392 84,336 42,336', '#a86a4a');
  s += R(30, 328, 66, 14, '#8c5638', 'rx="4"');
  for (const [x, y, r] of [[63, 292, -18], [44, 306, -38], [82, 306, 34], [63, 272, 0]]) {
    s += E(x, y, 11, 30, '#4e7a4a', `transform="rotate(${r} ${x} ${y})"`);
  }
  if (v === 0) s += C(48, 282, 9, '#d97a8c') + C(48, 282, 3.5, '#f7ead0');
  s += C(80, 292, 9, '#d97a8c') + C(80, 292, 3.5, '#f7ead0');

  // teacher's desk, apple (diff), globe
  s += R(306, 344, 212, 18, '#8a6a48', 'rx="4"');
  s += R(320, 362, 184, 52, '#75573a');
  s += R(336, 374, 66, 28, '#65492e'); s += R(422, 374, 66, 28, '#65492e');
  s += C(456, 388, 4, '#c9a24b'); s += C(368, 388, 4, '#c9a24b');
  if (v === 0) {
    s += C(352, 332, 13, '#b5524a'); s += L(352, 320, 356, 310, '#4e3826', 3);
    s += E(364, 314, 8, 4, '#5d7a52', 'transform="rotate(-24 364 314)"');
  }
  s += R(408, 330, 58, 14, '#4a5d8c', 'rx="3"'); s += R(414, 318, 46, 12, '#b5524a', 'rx="3"');
  s += C(566, 322, 30, '#7aa8b8', 'stroke="#5a7a86" stroke-width="3"');
  s += P('544,306 566,296 580,312 560,326 544,320', '#7a9a62');
  s += P('556,336 578,330 584,344 564,350', '#7a9a62');
  s += L(566, 352, 566, 366, '#5a4a38', 5); s += R(544, 366, 44, 7, '#5a4a38', 'rx="3"');

  // student desks (diff: one book changes colour; diff: extra shadow)
  const desk = (x, y, sc, bookFill) => {
    let t = E(x + 62 * sc, y + 66 * sc, 74 * sc, 13 * sc, '#000', 'opacity="0.22"');
    t += R(x, y, 124 * sc, 14 * sc, '#9a7a54', 'rx="4"');
    t += R(x + 8 * sc, y + 14 * sc, 10 * sc, 52 * sc, '#6e5638');
    t += R(x + 106 * sc, y + 14 * sc, 10 * sc, 52 * sc, '#6e5638');
    t += R(x + 30 * sc, y - 34 * sc, 64 * sc, 34 * sc, '#7a6248', 'rx="6"');
    if (bookFill) t += R(x + 18 * sc, y - 12 * sc, 40 * sc, 11 * sc, bookFill, 'rx="2"');
    t += R(x + 76 * sc, y - 9 * sc, 30 * sc, 8 * sc, '#e9dfc8', 'rx="2"');
    return t;
  };
  s += desk(96, 452, 0.92, v === 1 ? '#4a5d8c' : '#b5524a');
  s += desk(330, 452, 0.92, '#5d7a52');
  s += desk(564, 452, 0.92, '#c9a24b');
  s += desk(60, 540, 1.12, '#7a5d8c');
  s += desk(316, 540, 1.12, null);
  s += desk(572, 540, 1.12, '#4a7a8c');
  if (v === 1) s += E(640, 548, 58, 12, '#1c1410', 'opacity="0.45"');
  s += E(150, 428, 200, 26, '#fff3c4', 'opacity="0.10"');
  return s;
}

/* ---------------- Level 2: the corridor of doors ---------------- */

function corridor(v) {
  let s = '';
  s += `<defs>
    <linearGradient id="wall2" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#b8c4c9"/><stop offset="1" stop-color="#8fa3ab"/></linearGradient>
    <linearGradient id="floor2" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#7d8a8f"/><stop offset="1" stop-color="#4c5a60"/></linearGradient>
    <radialGradient id="glow2"><stop offset="0" stop-color="#fff6d8"/><stop offset="1" stop-color="#f2d492"/></radialGradient>
  </defs>`;
  s += R(0, 0, 800, 600, 'url(#wall2)');
  // far end: glowing doorway and window
  s += P('300,90 500,90 500,430 300,430', '#9db2ba');
  s += R(356, 150, 88, 280, 'url(#glow2)', 'stroke="#5c6e76" stroke-width="6"');
  s += L(400, 150, 400, 430, '#5c6e76', 4);
  s += C(326, 196, 24, '#f4efe0', 'stroke="#5a4a38" stroke-width="5"');
  const minA = ((v === 1 ? 33 : 20) / 60) * Math.PI * 2; // diff: far clock
  s += L(326, 196, 326 + Math.sin(minA) * 16, 196 - Math.cos(minA) * 16, '#33302a', 3.5);
  s += L(326, 196, 326 + Math.sin(1.75) * 11, 196 - Math.cos(1.75) * 11, '#33302a', 5);
  // side walls in perspective
  s += P('0,0 300,90 300,430 0,600', '#a7b8be');
  s += P('800,0 500,90 500,430 800,600', '#93a8b0');
  s += P('300,430 500,430 800,600 0,600', 'url(#floor2)');
  for (let i = 0; i <= 6; i++) s += L(300 + i * 33, 430, i * 133, 600, '#39464c', 2, 'opacity="0.55"');
  for (let i = 0; i < 4; i++) {
    const y = 452 + i * 42, inset = 300 - i * 78;
    s += L(Math.max(0, inset - 40), y, Math.min(800, 800 - inset + 40), y, '#39464c', 2, 'opacity="0.4"');
  }
  s += P('0,0 800,0 500,90 300,90', '#c3d0d5');

  // ceiling lamps (diff: one lamp colour)
  for (const [x, y, sc] of [[400, 34, 1], [400, 66, 0.66]]) {
    s += L(x, y - 26 * sc, x, y, '#5c6e76', 4);
    s += E(x, y + 8 * sc, 52 * sc, 13 * sc, v === 1 && sc === 1 ? '#b8d8e8' : '#fff3c4');
    s += P(`${x - 60 * sc},${y + 14 * sc} ${x + 60 * sc},${y + 14 * sc} ${x + 150 * sc},430 ${x - 150 * sc},430`, '#fff3c4', 'opacity="0.06"');
  }

  // doors left and right (diff: one door number; diff: one door ajar with light)
  const door = (x, y, w, h, num, ajar) => {
    let t = R(x, y, w, h, ajar ? '#f7e3ae' : '#6e7f8c', 'stroke="#4c5a60" stroke-width="5"');
    t += R(x + w * 0.16, y + h * 0.1, w * 0.68, h * 0.34, ajar ? '#fff6d8' : '#87a3ad', 'stroke="#4c5a60" stroke-width="3"');
    t += R(x + w * 0.2, y + h * 0.56, w * 0.6, h * 0.34, 'none', 'stroke="#4c5a60" stroke-width="3"');
    t += R(x + w * 0.3, y - 26, w * 0.4, 20, '#33523f', 'rx="4"');
    t += T(x + w / 2, y - 11, num, 15, '#f7ead0', 'text-anchor="middle"');
    t += C(x + w * 0.84, y + h * 0.52, 5, '#c9a24b');
    return t;
  };
  s += door(36, 150, 104, 330, '101', false);
  s += door(176, 196, 74, 262, v === 1 ? '103' : '102', false);
  s += door(660, 150, 104, 330, '104', v === 1);
  s += door(550, 196, 74, 262, '105', false);

  // bulletin board (diff: one pinned note colour / missing)
  s += R(258, 150, 34, 120, '#c9b18c', 'stroke="#8a7a5c" stroke-width="4"');
  s += R(264, 160, 22, 30, '#f4efe0'); s += R(264, 198, 22, 30, '#f2d492');
  if (v === 0) s += R(264, 236, 22, 26, '#d97a8c');

  // water fountain (diff: droplet)
  s += P('96,512 168,512 156,552 108,552', '#9db2ba', 'stroke="#5c6e76" stroke-width="4"');
  s += R(122, 552, 20, 34, '#7d949e');
  s += C(132, 500, 7, '#5c6e76');
  if (v === 1) s += P('132,468 140,488 132,496 124,488', '#7ac4d8');

  // backpack on the floor (diff: strap / pocket colour)
  s += R(560, 500, 74, 86, '#8c4a6e', 'rx="18"');
  s += R(576, 532, 42, 38, v === 1 ? '#4a7a72' : '#c9a24b', 'rx="10"');
  s += P('576,500 618,500 606,478 588,478', 'none', 'stroke="#6e3854" stroke-width="7"');
  s += E(597, 592, 52, 9, '#000', 'opacity="0.25"');

  // plant by the far door (diff: flower)
  s += P('508,430 548,430 542,392 514,392', '#a86a4a');
  for (const [x, y, r] of [[528, 362, 0], [512, 376, -30], [544, 376, 30]]) {
    s += E(x, y, 9, 24, '#4e7a4a', `transform="rotate(${r} ${x} ${y})"`);
  }
  if (v === 0) s += C(528, 348, 8, '#d97a8c') + C(528, 348, 3, '#f7ead0');

  // poster left wall (diff: arrow direction), exit sign (diff: letter)
  s += R(452, 176, 42, 104, '#e9dfc8', 'stroke="#8a7a5c" stroke-width="4"');
  s += T(473, 240, v === 1 ? '←' : '→', 36, '#b5524a', 'text-anchor="middle"');
  s += R(352, 96, 96, 26, v === 1 ? '#8c4a4a' : '#33523f', 'rx="5"');
  s += T(400, 115, 'EXIT', 17, '#f7ead0', 'text-anchor="middle" letter-spacing="3"');

  // paper plane on floor (diff: present only right) + long shadow (diff)
  if (v === 1) {
    s += P('250,540 312,522 272,556', '#f4efe0', 'stroke="#b8b0a0" stroke-width="2"');
    s += P('272,556 312,522 288,548', '#ddd4c0');
  }
  if (v === 0) s += P('356,430 444,430 520,600 300,600', '#1c2428', 'opacity="0.4"');
  return s;
}

/* ---------------- Level 3: the rooftop at dusk ---------------- */

function rooftop(v) {
  let s = '';
  s += `<defs>
    <linearGradient id="sky3" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#2c3558"/><stop offset="0.55" stop-color="#7a5d7e"/>
      <stop offset="1" stop-color="#e09a6e"/></linearGradient>
    <linearGradient id="roof3" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#5c5468"/><stop offset="1" stop-color="#38324a"/></linearGradient>
  </defs>`;
  s += R(0, 0, 800, 430, 'url(#sky3)');
  s += stars(42, 90, 800, 300);
  if (v === 1) s += stars(777, 1, 0, 0) + C(238, 84, 3.2, '#fff6d8'); // diff: one bright star
  // moon (diff: crescent phase)
  s += C(668, 104, 40, '#f7ead0');
  s += C(v === 1 ? 644 : 690, 92, 34, v === 1 ? '#3a4066' : '#454a70', 'opacity="0.92"');
  // clouds (diff: one cloud shape)
  const cloud = (x, y, sc, col) =>
    E(x, y, 62 * sc, 20 * sc, col, 'opacity="0.8"') + E(x + 38 * sc, y - 12 * sc, 42 * sc, 17 * sc, col, 'opacity="0.8"') +
    E(x - 42 * sc, y - 6 * sc, 38 * sc, 15 * sc, col, 'opacity="0.8"');
  s += cloud(170, 120, 1, '#5c5478');
  s += cloud(460, v === 1 ? 66 : 92, 0.8, '#6e5c80');
  s += cloud(700, 210, 0.7, '#8c6a80');

  // skyline with lit windows (diff: one window lit/unlit; diff: antenna light)
  const buildings = [[0, 300, 92], [92, 262, 74], [166, 322, 108], [274, 282, 66], [340, 330, 96], [436, 272, 78], [514, 316, 104], [618, 288, 72], [690, 326, 110]];
  let seed = 9;
  for (const [x, top, w] of buildings) {
    s += R(x, top, w, 430 - top, '#2e2a44');
    for (let wy = top + 16; wy < 416; wy += 26) {
      for (let wx = x + 12; wx < x + w - 14; wx += 24) {
        seed = (seed * 1103515245 + 12345) % 2147483648;
        const lit = seed % 3 !== 0;
        const special = wx > 440 && wx < 470 && wy > 300 && wy < 330;
        s += R(wx, wy, 12, 15, special ? (v === 1 ? '#2e2a44' : '#ffd98c') : lit ? '#ffd98c' : '#45405e',
          special && v === 0 ? 'stroke="#fff3c4" stroke-width="1"' : '');
      }
    }
  }
  s += L(475, 272, 475, 214, '#2e2a44', 5);
  s += C(475, 210, 6, v === 1 ? '#ff6e6e' : '#8c4a4a');
  if (v === 1) s += C(475, 210, 13, '#ff6e6e', 'opacity="0.3"');

  // water tower (diff: painted star)
  s += L(96, 430, 118, 330, '#38324a', 8); s += L(176, 430, 154, 330, '#38324a', 8);
  s += L(104, 386, 168, 386, '#38324a', 5);
  s += P('82,330 190,330 178,262 94,262', '#6e5c6e', 'stroke="#4a3f52" stroke-width="4"');
  s += P('88,262 184,262 136,222', '#54465e');
  if (v === 0) s += P('136,282 142,300 161,300 146,312 151,330 136,319 121,330 126,312 111,300 130,300', '#f2d492');

  // roof floor, parapet, fence
  s += R(0, 430, 800, 170, 'url(#roof3)');
  s += R(0, 424, 800, 14, '#6e647e');
  for (let i = 0; i <= 10; i++) s += L(i * 80, 438, i * 80 - 30, 600, '#2c283e', 2, 'opacity="0.6"');
  s += L(0, 500, 800, 500, '#2c283e', 2, 'opacity="0.5"');
  s += L(0, 556, 800, 556, '#2c283e', 2, 'opacity="0.5"');

  // string lights (diff: one bulb colour / missing bulb)
  s += P('40,452 400,512 760,452', 'none', 'stroke="#2c283e" stroke-width="3"');
  for (let i = 0; i <= 12; i++) {
    const t = i / 12, x = 40 + t * 720, y = 452 + Math.sin(t * Math.PI) * 52;
    if (v === 1 && i === 8) continue;
    const cols = ['#ffd98c', '#ff9a8c', '#9ad8c4', '#a8c4ff'];
    s += L(x, y, x, y + 10, '#2c283e', 2);
    s += C(x, y + 17, 7, cols[i % 4]);
    s += C(x, y + 17, 13, cols[i % 4], 'opacity="0.22"');
  }

  // telescope (diff: pointing angle)
  const ang = v === 1 ? -38 : -24;
  s += `<g transform="rotate(${ang} 596 486)">` +
    R(548, 472, 118, 27, '#c9c2b4', 'rx="12" stroke="#8a8474" stroke-width="3"') +
    R(648, 468, 26, 35, '#8a8474', 'rx="6"') + R(534, 478, 18, 15, '#5c5648', 'rx="4"') + '</g>';
  s += L(596, 500, 566, 566, '#4a4458', 7); s += L(596, 500, 626, 566, '#4a4458', 7);
  s += L(596, 500, 596, 570, '#4a4458', 7); s += C(596, 498, 10, '#6e647e');

  // bench with book and mug (diff: mug colour), cat (diff: tail / present)
  s += R(120, 512, 210, 16, '#7a5c48', 'rx="5"');
  s += R(120, 478, 210, 13, '#8a6a52', 'rx="5"'); s += R(120, 496, 210, 11, '#7a5c48', 'rx="5"');
  s += R(136, 528, 14, 44, '#4a3f38'); s += R(300, 528, 14, 44, '#4a3f38');
  s += R(168, 494, 52, 16, '#b5524a', 'rx="3"'); s += R(174, 486, 42, 10, '#e9dfc8', 'rx="2"');
  s += R(262, 488, 26, 24, v === 1 ? '#4a7a72' : '#d97a8c', 'rx="4"');
  s += P('288,494 300,498 288,506', 'none', 'stroke="#8a8474" stroke-width="4"');
  if (v === 0) {
    s += E(716, 548, 34, 20, '#2c283e');
    s += C(746, 530, 17, '#2c283e');
    s += P('734,518 738,502 748,514', '#2c283e'); s += P('748,514 758,502 760,518', '#2c283e');
    s += P('684,544 652,528 648,542 680,556', '#2c283e');
    s += C(742, 528, 2.6, '#ffd98c'); s += C(752, 528, 2.6, '#ffd98c');
  }
  // puddle with moon reflection (diff: reflection present)
  s += E(420, 562, 104, 20, '#7a86b8', 'opacity="0.5"');
  if (v === 0) s += E(452, 560, 26, 7, '#f7ead0', 'opacity="0.75"');
  s += E(392, 568, 40, 5, '#a8c4ff', 'opacity="0.4"');
  // potted tree (diff: fruit count)
  s += P('36,576 96,576 88,524 44,524', '#8c5638');
  s += L(66, 524, 66, 470, '#4a3826', 8);
  s += C(66, 442, 40, '#3f5c4a'); s += C(38, 464, 28, '#4a6a54'); s += C(94, 464, 28, '#4a6a54');
  s += C(50, 438, 6, '#e09a4a'); s += C(84, 452, 6, '#e09a4a');
  if (v === 0) s += C(66, 468, 6, '#e09a4a');
  return s;
}

export const LEVELS = [
  {
    name: 'Level 1 · The Empty Classroom',
    sub: 'The clock stopped at 3:33. Count your shadows.',
    render: classroom,
    diffs: [
      { x: 652, y: 128, r: 52, label: 'The clock minute hand moved' },
      { x: 508, y: 146, r: 44, label: 'Chalk moon became a star' },
      { x: 80, y: 185, r: 62, label: 'Curtains changed colour' },
      { x: 652, y: 252, r: 56, label: 'Poster sun became a moon' },
      { x: 63, y: 300, r: 48, label: 'A flower vanished' },
      { x: 400, y: 44, r: 56, label: 'The middle lamp went dark' },
      { x: 352, y: 330, r: 40, label: 'The apple is gone' },
      { x: 752, y: 120, r: 42, label: 'The sign arrow flipped' },
      { x: 150, y: 452, r: 52, label: 'A desk book changed colour' },
      { x: 640, y: 548, r: 62, label: 'An extra shadow appeared' },
    ],
  },
  {
    name: 'Level 2 · The Corridor of Doors',
    sub: 'Every door is numbered. One of them is lying.',
    render: corridor,
    diffs: [
      { x: 326, y: 196, r: 42, label: 'The far clock changed' },
      { x: 400, y: 42, r: 58, label: 'A ceiling lamp changed colour' },
      { x: 213, y: 182, r: 46, label: 'A door number changed' },
      { x: 712, y: 300, r: 72, label: 'A door is ajar, full of light' },
      { x: 275, y: 248, r: 40, label: 'A pinned note vanished' },
      { x: 132, y: 482, r: 44, label: 'A water droplet appeared' },
      { x: 597, y: 550, r: 58, label: 'The backpack pocket changed' },
      { x: 528, y: 360, r: 46, label: 'The plant lost its flower' },
      { x: 473, y: 228, r: 48, label: 'The poster arrow flipped' },
      { x: 400, y: 109, r: 52, label: 'The EXIT sign changed colour' },
      { x: 280, y: 540, r: 52, label: 'A paper plane landed' },
      { x: 410, y: 520, r: 80, label: 'The long shadow is gone' },
    ],
  },
  {
    name: 'Level 3 · The Rooftop at Dusk',
    sub: 'Static on the radio, a cat that may not be there.',
    render: rooftop,
    diffs: [
      { x: 668, y: 104, r: 58, label: 'The moon phase flipped' },
      { x: 238, y: 84, r: 36, label: 'A bright star appeared' },
      { x: 460, y: 80, r: 70, label: 'A cloud drifted higher' },
      { x: 455, y: 314, r: 40, label: 'A window went dark' },
      { x: 475, y: 210, r: 36, label: 'The antenna light lit up' },
      { x: 136, y: 304, r: 52, label: 'The tower star vanished' },
      { x: 520, y: 500, r: 48, label: 'A string-light bulb is missing' },
      { x: 596, y: 482, r: 72, label: 'The telescope tilted' },
      { x: 275, y: 500, r: 42, label: 'The mug changed colour' },
      { x: 720, y: 538, r: 62, label: 'The cat is gone' },
      { x: 452, y: 560, r: 56, label: 'The moon left the puddle' },
      { x: 66, y: 452, r: 58, label: 'A fruit vanished from the tree' },
    ],
  },
];

export function sceneSVG(level, variant) {
  return `<svg viewBox="0 0 800 600" xmlns="http://www.w3.org/2000/svg" role="img"
    aria-label="${level.name} picture ${variant === 0 ? 'A' : 'B'}">${level.render(variant)}</svg>`;
}
