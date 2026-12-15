// Static Hush — Spot the Difference. Game logic: levels, clicking either
// picture, markers on both, remaining counter, timer, score, misses, hints,
// keyboard crosshair, WebAudio sound effects, and screenshot staging via
// ?shot=play|level2|level3|win (used to render screenshots/ deterministically).

import { LEVELS, sceneSVG } from './scenes.js';

const $ = (id) => document.getElementById(id);
const stages = [$('stageA'), $('stageB')];
const params = new URLSearchParams(location.search);
const shot = params.get('shot');

const state = {
  level: 0,
  found: new Set(),
  score: 0,
  misses: 0,
  hints: 3,
  startedAt: null,
  elapsedBefore: 0,
  timerId: null,
  finished: false,
  sound: true,
  kb: { stage: 0, x: 400, y: 300 },
};

const level = () => LEVELS[state.level];
const remaining = () => level().diffs.length - state.found.size;
const fmtTime = (ms) => {
  const s = Math.floor(ms / 1000);
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
};
const elapsed = () => state.elapsedBefore + (state.startedAt ? Date.now() - state.startedAt : 0);

/* ---------------- sound: tiny WebAudio synth, no audio files ---------------- */
let audioCtx = null;
function tone(freq, dur = 0.16, type = 'sine', gain = 0.12, delay = 0) {
  if (!state.sound) return;
  try {
    audioCtx ??= new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === 'suspended') audioCtx.resume();
    const t = audioCtx.currentTime + delay;
    const osc = audioCtx.createOscillator();
    const g = audioCtx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t);
    g.gain.setValueAtTime(gain, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    osc.connect(g).connect(audioCtx.destination);
    osc.start(t);
    osc.stop(t + dur + 0.02);
  } catch { /* sound is optional */ }
}
const sfx = {
  found: () => { tone(880, 0.18); tone(1318, 0.24, 'sine', 0.1, 0.09); },
  miss: () => tone(160, 0.22, 'triangle', 0.14),
  hint: () => { tone(660, 0.14); tone(990, 0.18, 'sine', 0.09, 0.1); },
  win: () => [523, 659, 784, 1046].forEach((f, i) => tone(f, 0.3, 'sine', 0.11, i * 0.13)),
  click: () => tone(520, 0.07, 'sine', 0.05),
};

/* ---------------- rendering ---------------- */
function renderBoards() {
  stages.forEach((stage, i) => {
    stage.innerHTML = sceneSVG(level(), i) +
      '<div class="crosshair"><i></i></div>';
  });
  for (const idx of state.found) drawMarkers(idx);
  placeCrosshair();
}

function drawMarkers(idx) {
  const d = level().diffs[idx];
  for (const stage of stages) {
    const m = document.createElement('div');
    m.className = 'marker';
    m.style.left = `${(d.x / 800) * 100}%`;
    m.style.top = `${(d.y / 600) * 100}%`;
    const size = `${(d.r * 2 / 800) * 100}%`;
    m.style.width = size;
    m.style.aspectRatio = '1';
    stage.appendChild(m);
  }
}

function updateHUD() {
  $('remaining').textContent = remaining();
  $('found').textContent = `${state.found.size}/${level().diffs.length}`;
  $('score').textContent = state.score;
  $('misses').textContent = state.misses;
  $('hintsLeft').textContent = `(${state.hints})`;
  $('hintBtn').disabled = state.hints <= 0 || state.finished;
  $('dots').innerHTML = level().diffs
    .map((_, i) => `<i class="${state.found.has(i) ? 'on' : ''}"></i>`).join('');
}

function say(text, kind = '') {
  const el = $('message');
  el.textContent = text;
  el.className = `message ${kind}`;
}

function startTimer() {
  stopTimer();
  state.startedAt = Date.now();
  state.timerId = setInterval(() => { $('time').textContent = fmtTime(elapsed()); }, 250);
  $('time').textContent = fmtTime(elapsed());
}
function stopTimer() {
  if (state.timerId) clearInterval(state.timerId);
  state.timerId = null;
  if (state.startedAt) state.elapsedBefore = elapsed();
  state.startedAt = null;
}

function loadLevel(index, keepScore = true) {
  state.level = index;
  state.found = new Set();
  state.misses = 0;
  state.hints = 3;
  state.finished = false;
  state.elapsedBefore = 0;
  if (!keepScore) state.score = 0;
  $('levelName').textContent = level().name;
  $('levelSub').textContent = level().sub;
  $('overlay').hidden = true;
  renderBoards();
  updateHUD();
  startTimer();
  say(`Find ${level().diffs.length} differences. Click either picture — several are still hiding.`);
}

/* ---------------- gameplay ---------------- */
function guess(x, y, stageIndex) {
  if (state.finished) return;
  const diffs = level().diffs;
  let best = -1, bestDist = Infinity;
  diffs.forEach((d, i) => {
    if (state.found.has(i)) return;
    const dist = Math.hypot(x - d.x, y - d.y);
    if (dist < bestDist) { bestDist = dist; best = i; }
  });
  if (best >= 0 && bestDist <= diffs[best].r + 16) {
    state.found.add(best);
    const speedBonus = Math.max(0, 60 - Math.floor(elapsed() / 1000));
    state.score += 100 + speedBonus;
    drawMarkers(best);
    sfx.found();
    updateHUD();
    if (remaining() === 0) return finishLevel();
    say(`Found: ${diffs[best].label}. ${remaining()} still hiding.`, 'good');
  } else {
    state.misses += 1;
    state.score = Math.max(0, state.score - 25);
    const stage = stages[stageIndex];
    stage.classList.remove('shake');
    void stage.offsetWidth;
    stage.classList.add('shake');
    const xEl = document.createElement('div');
    xEl.className = 'miss-x';
    xEl.textContent = '✕';
    xEl.style.left = `${(x / 800) * 100}%`;
    xEl.style.top = `${(y / 600) * 100}%`;
    stage.appendChild(xEl);
    setTimeout(() => xEl.remove(), 850);
    sfx.miss();
    updateHUD();
    say(`Nothing changed there. ${remaining()} differences still hiding.`, 'bad');
  }
}

function finishLevel() {
  state.finished = true;
  stopTimer();
  const timeBonus = Math.max(0, 300 - Math.floor(state.elapsedBefore / 1000) * 2);
  state.score += timeBonus;
  updateHUD();
  sfx.win();
  const last = state.level === LEVELS.length - 1;
  $('cardKicker').textContent = last ? 'Dream complete' : 'Level complete';
  $('cardTitle').textContent = last ? 'You woke up. Probably.' : 'You counted every shadow.';
  $('cardBody').textContent = last
    ? 'All three dreams match again — classroom, corridor, rooftop. The static fades.'
    : `${level().name.split('·')[1].trim()} is whole again. The next dream is stranger.`;
  $('cardStats').innerHTML =
    `<div><b>${fmtTime(state.elapsedBefore)}</b><span>Time</span></div>` +
    `<div><b>${state.misses}</b><span>Misses</span></div>` +
    `<div><b>+${timeBonus}</b><span>Time bonus</span></div>` +
    `<div><b>${state.score}</b><span>Score</span></div>`;
  $('nextBtn').textContent = last ? 'Dream again ↺' : 'Next level →';
  $('overlay').hidden = false;
  $('nextBtn').focus();
  say('Every difference found.', 'good');
}

function useHint() {
  if (state.finished || state.hints <= 0) return;
  const hidden = level().diffs.map((d, i) => [d, i]).filter(([, i]) => !state.found.has(i));
  if (!hidden.length) return;
  const [d] = hidden[Math.floor(Math.random() * hidden.length)];
  state.hints -= 1;
  state.score = Math.max(0, state.score - 50);
  for (const stage of stages) {
    const ring = document.createElement('div');
    ring.className = 'hint-ring';
    ring.style.left = `${(d.x / 800) * 100}%`;
    ring.style.top = `${(d.y / 600) * 100}%`;
    ring.style.width = `${(d.r * 2.6 / 800) * 100}%`;
    ring.style.aspectRatio = '1';
    stage.appendChild(ring);
    setTimeout(() => ring.remove(), 2200);
  }
  sfx.hint();
  updateHUD();
  say('The static crackles near one of them…', 'good');
}

/* ---------------- input: mouse + keyboard ---------------- */
stages.forEach((stage, i) => {
  stage.addEventListener('click', (ev) => {
    const rect = stage.getBoundingClientRect();
    const x = ((ev.clientX - rect.left) / rect.width) * 800;
    const y = ((ev.clientY - rect.top) / rect.height) * 600;
    state.kb = { stage: i, x, y };
    guess(x, y, i);
  });
  stage.addEventListener('focus', () => {
    state.kb.stage = i;
    stages.forEach((s, j) => s.classList.toggle('kb', j === i));
    placeCrosshair();
  });
});

function placeCrosshair() {
  stages.forEach((stage, i) => {
    const cross = stage.querySelector('.crosshair');
    if (!cross) return;
    cross.style.left = `${(state.kb.x / 800) * 100}%`;
    cross.style.top = `${(state.kb.y / 600) * 100}%`;
    stage.classList.toggle('kb', i === state.kb.stage && document.activeElement === stage);
  });
}

document.addEventListener('keydown', (ev) => {
  const step = ev.shiftKey ? 42 : 14;
  const moves = { ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, -step], ArrowDown: [0, step] };
  if (moves[ev.key]) {
    ev.preventDefault();
    if (!stages.includes(document.activeElement)) stages[state.kb.stage].focus();
    state.kb.x = Math.min(792, Math.max(8, state.kb.x + moves[ev.key][0]));
    state.kb.y = Math.min(592, Math.max(8, state.kb.y + moves[ev.key][1]));
    placeCrosshair();
  } else if ((ev.key === 'Enter' || ev.key === ' ') && stages.includes(document.activeElement)) {
    ev.preventDefault();
    guess(state.kb.x, state.kb.y, state.kb.stage);
  } else if (ev.key.toLowerCase() === 'h') {
    useHint();
  } else if (ev.key.toLowerCase() === 'r') {
    loadLevel(state.level);
  }
});

$('hintBtn').addEventListener('click', useHint);
$('restartBtn').addEventListener('click', () => { sfx.click(); loadLevel(state.level); });
$('soundBtn').addEventListener('click', (ev) => {
  state.sound = !state.sound;
  ev.currentTarget.textContent = state.sound ? 'Sound on' : 'Sound off';
  ev.currentTarget.setAttribute('aria-pressed', String(state.sound));
  if (state.sound) sfx.click();
});
$('nextBtn').addEventListener('click', () => {
  sfx.click();
  if (state.level === LEVELS.length - 1) loadLevel(0, false);
  else loadLevel(state.level + 1);
});

/* ---------------- screenshot staging (deterministic, offline) ---------------- */
function stageShot(kind) {
  const plan = {
    play:   { level: 0, find: [0, 3, 6, 8], score: 612, misses: 1, hints: 2, seconds: 74 },
    level2: { level: 1, find: [2, 3, 6, 8, 10], score: 1480, misses: 2, hints: 2, seconds: 131 },
    level3: { level: 2, find: [0, 4, 7, 9], score: 2315, misses: 1, hints: 1, seconds: 96 },
    win:    { level: 2, find: 'all', score: 3120, misses: 3, hints: 1, seconds: 402 },
  }[kind];
  if (!plan) return false;
  loadLevel(plan.level, false);
  state.score = plan.score;
  state.misses = plan.misses;
  state.hints = plan.hints;
  const picks = plan.find === 'all' ? level().diffs.map((_, i) => i) : plan.find;
  for (const i of picks) { state.found.add(i); drawMarkers(i); }
  stopTimer();
  state.elapsedBefore = plan.seconds * 1000;
  $('time').textContent = fmtTime(state.elapsedBefore);
  updateHUD();
  if (plan.find === 'all') {
    state.finished = true;
    $('cardKicker').textContent = 'Dream complete';
    $('cardTitle').textContent = 'You woke up. Probably.';
    $('cardBody').textContent = 'All three dreams match again — classroom, corridor, rooftop. The static fades.';
    $('cardStats').innerHTML =
      `<div><b>${fmtTime(state.elapsedBefore)}</b><span>Time</span></div>` +
      `<div><b>${state.misses}</b><span>Misses</span></div>` +
      `<div><b>${level().diffs.length}/${level().diffs.length}</b><span>Found</span></div>` +
      `<div><b>${state.score}</b><span>Score</span></div>`;
    $('nextBtn').textContent = 'Dream again ↺';
    $('overlay').hidden = false;
    say('Every difference found.', 'good');
  } else {
    say(`Found: ${level().diffs[picks[picks.length - 1]].label}. ${remaining()} still hiding.`, 'good');
  }
  return true;
}

if (!shot || !stageShot(shot)) loadLevel(0, false);
