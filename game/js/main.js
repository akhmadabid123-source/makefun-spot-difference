// Pasar Malam Twins — Spot the Difference. Two twin stalls under the
// lanterns; find every change before the lanterns go out. Campaign of
// twelve levels over six scenes, plus Blitz and Zen modes.
'use strict';

const state = {
  mode: 'campaign',
  level: LEVELS[0],
  mutations: new Set(),
  found: new Set(),
  timeLeft: 180, totalTime: 180, elapsed: 0,
  score: 0, combo: 0, hints: 3, hintsUsed: 0, wrongClicks: 0,
  paused: false, over: false, frozen: false,
  crosshair: { x: 300, y: 220, visible: false },
  hintGlow: null, particles: [], wrongMarks: [],
  progress: loadCampaignProgress(),
  blitzFinds: 0,
};
const ctxA = document.getElementById('panel-a').getContext('2d');
const ctxB = document.getElementById('panel-b').getContext('2d');

function startGame() {
  bindInput(state);
  document.getElementById('hint-button').addEventListener('click', () => useHint(state));
  document.getElementById('pause-button').addEventListener('click', () => togglePause(state));
  document.getElementById('mute-button').addEventListener('click', () => toggleMute());
  document.getElementById('map-button').addEventListener('click', showMap);
  document.getElementById('overlay-map-button').addEventListener('click', showMap);
  document.getElementById('next-button').addEventListener('click', nextLevel);
  document.getElementById('replay-button').addEventListener('click', () => restartLevel(state));
  document.getElementById('blitz-button').addEventListener('click', startBlitzMode);
  document.getElementById('zen-button').addEventListener('click', startZenMode);
  const shot = new URLSearchParams(location.search).get('shot');
  if (shot) setupShot(shot); else loadLevel(0, 'campaign');
  requestAnimationFrame(gameLoop);
}
function loadLevel(index, mode) {
  state.mode = mode || 'campaign';
  state.level = LEVELS[index];
  state.mutations = new Set(state.level.differences.map((d) => d.id));
  state.found = new Set();
  state.totalTime = state.mode === 'blitz' ? 60 : state.level.seconds;
  state.timeLeft = state.totalTime;
  state.elapsed = 0; state.combo = 0; state.hints = 3;
  state.hintsUsed = 0; state.wrongClicks = 0;
  state.paused = false; state.over = false;
  state.hintGlow = null; state.particles = []; state.wrongMarks = [];
  if (state.mode !== 'blitz') state.score = 0;
  document.getElementById('map-view').classList.add('hidden');
  document.getElementById('play-view').classList.remove('hidden');
  hideOverlay();
  updateFoundCounter(state); updateTimerBar(state);
}
function startMode(mode, index) {
  state.blitzFinds = 0; state.score = 0;
  loadLevel(index, mode);
}
function restartLevel(s) { if (!s.frozen) loadLevel(s.level.index, s.mode); }
function nextLevel() {
  const next = Math.min(LEVELS.length - 1, state.level.index + 1);
  loadLevel(next, 'campaign');
}
function showMap() {
  state.paused = true;
  document.getElementById('play-view').classList.add('hidden');
  document.getElementById('map-view').classList.remove('hidden');
  renderLevelMap(state.progress, (index) => loadLevel(index, 'campaign'));
}
function togglePause(s) {
  if (s.over || s.frozen) return;
  s.paused = !s.paused;
  document.getElementById('pause-button').textContent = s.paused ? '▶ Resume' : '⏸ Pause';
  if (s.paused) showOverlay('Paused', 0, 'The lanterns wait for you.');
  else hideOverlay();
}
function markAt(s, x, y) {
  if (s.paused || s.over || s.frozen) return;
  ensureAudio();
  const hit = hitTestDifference(s.level, s.found, x, y);
  if (hit) {
    markDifferenceFound(s, hit);
    s.combo += 1;
    s.score += 100 * Math.max(1, s.combo);
    playFoundChime(s.combo);
    spawnSparkles(s, hit.x, hit.y);
    if (s.mode === 'blitz') { s.timeLeft += 8; s.blitzFinds += 1; }
    updateFoundCounter(s);
    if (s.found.size >= s.level.differences.length) levelCleared(s);
  } else {
    s.combo = 0; s.wrongClicks += 1;
    s.wrongMarks.push({ x, y, until: performance.now() + 650 });
    playWrongBuzz();
    if (s.mode !== 'zen') s.timeLeft = Math.max(0, s.timeLeft - 5);
    updateFoundCounter(s); updateTimerBar(s);
  }
}
function useHint(s) {
  if (s.paused || s.over || s.hints <= 0) return;
  const remaining = s.level.differences.filter((d) => !s.found.has(differenceKey(d)));
  if (!remaining.length) return;
  s.hints -= 1; s.hintsUsed += 1;
  s.score = Math.max(0, s.score - 100);
  showHintQuadrantGlow(s, remaining[0]);
  playHintShimmer();
  updateFoundCounter(s);
}
function levelCleared(s) {
  if (s.mode === 'blitz') {
    const nextScene = (s.level.index + 1) % 6;
    const keepScore = s.score, keepTime = s.timeLeft, keepFinds = s.blitzFinds;
    loadLevel(nextScene, 'blitz');
    s.score = keepScore; s.timeLeft = keepTime; s.blitzFinds = keepFinds;
    updateFoundCounter(s); updateTimerBar(s);
    return;
  }
  s.over = true;
  const stars = awardStars(s.timeLeft, s.totalTime, s.hintsUsed, s.wrongClicks);
  if (s.mode === 'campaign') recordLevelClear(s.progress, s.level.index, stars);
  playWinFanfare();
  const mins = Math.floor(s.elapsed / 60), secs = Math.floor(s.elapsed % 60);
  showOverlay('Level Complete! 🏮', stars,
    'Score ' + s.score + ' · Time ' + mins + ':' + String(secs).padStart(2, '0') +
    ' · ' + s.level.differences.length + ' differences found');
}
function timeExpired(s) {
  s.over = true;
  playWrongBuzz();
  const remain = s.level.differences.length - s.found.size;
  showOverlay('The Lanterns Went Out…', 0,
    remain + ' difference' + (remain === 1 ? '' : 's') + ' still hiding · Score ' + s.score);
}
function spawnSparkles(s, x, y) {
  for (let i = 0; i < 16; i++) {
    const a = Math.random() * Math.PI * 2, v = 0.6 + Math.random() * 2.2;
    s.particles.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 0.8, born: performance.now() });
  }
}
function drawPanel(ctx, mutations, now) {
  SCENE_PAINTERS[state.level.scene](ctx, mutations);
  drawHintGlow(ctx, state, now);
  // Gold rings on every difference found, mirrored on both twins.
  for (const d of state.level.differences) {
    if (!state.found.has(differenceKey(d))) continue;
    const pulse = 30 + Math.sin(now / 240) * 3;
    ctx.strokeStyle = '#ffd23e'; ctx.lineWidth = 6;
    ctx.beginPath(); ctx.arc(d.x, d.y, pulse, 0, 7); ctx.stroke();
    ctx.strokeStyle = 'rgba(255,140,0,0.85)'; ctx.lineWidth = 2.6;
    ctx.beginPath(); ctx.arc(d.x, d.y, pulse + 6, 0, 7); ctx.stroke();
    circle(ctx, d.x + pulse * 0.72, d.y - pulse * 0.72, 11, '#ffd23e');
    label(ctx, '✓', d.x + pulse * 0.72, d.y - pulse * 0.72 + 1, 15, '#7a3b00');
  }
  for (const m of state.wrongMarks) {
    if (now > m.until) continue;
    line(ctx, m.x - 13, m.y - 13, m.x + 13, m.y + 13, '#ff4d4d', 6);
    line(ctx, m.x + 13, m.y - 13, m.x - 13, m.y + 13, '#ff4d4d', 6);
  }
  for (const p of state.particles) {
    const age = (now - p.born) / 700;
    if (age > 1) continue;
    circle(ctx, p.x + p.vx * age * 46, p.y + p.vy * age * 46 + age * age * 30,
      4.4 * (1 - age) + 1, 'rgba(255,210,62,' + (1 - age).toFixed(2) + ')');
  }
  drawCrosshair(ctx, state);
  if (state.paused && !state.over) {
    ctx.fillStyle = 'rgba(6,18,30,0.45)'; ctx.fillRect(0, 0, 600, 440);
  }
}
let lastTs = 0;
function gameLoop(ts) {
  const dt = Math.min(0.05, (ts - lastTs) / 1000 || 0);
  lastTs = ts;
  if (!state.paused && !state.over && !state.frozen) {
    state.elapsed += dt;
    if (state.mode !== 'zen') {
      state.timeLeft -= dt;
      if (state.timeLeft <= 0) { state.timeLeft = 0; timeExpired(state); }
      updateTimerBar(state);
    }
  }
  state.wrongMarks = state.wrongMarks.filter((m) => ts <= m.until);
  state.particles = state.particles.filter((p) => ts - p.born < 720);
  drawPanel(ctxA, new Set(), ts);
  drawPanel(ctxB, state.mutations, ts);
  requestAnimationFrame(gameLoop);
}
// Deterministic staged states for the dossier screenshots (real renders of
// this game, frozen mid-hunt so every frame shows the hunt in progress).
function setupShot(shot) {
  state.frozen = true;
  if (shot === 'map') {
    state.progress = { unlocked: 8, stars: { 0: 3, 1: 3, 2: 2, 3: 3, 4: 2, 5: 2, 6: 1 }, bestBlitz: 0 };
    loadLevel(0, 'campaign'); state.frozen = true; showMap();
    return;
  }
  if (shot === 'harbor') {
    loadLevel(7, 'campaign'); state.frozen = true;
    state.level.differences.slice(0, 6).forEach((d) => state.found.add(differenceKey(d)));
    state.score = 2400; state.combo = 4; state.hints = 2;
    state.timeLeft = 19; state.totalTime = 150;
    state.crosshair = { x: 382, y: 96, visible: true };
    showHintQuadrantGlow(state, state.level.differences[6]);
    state.hintGlow.until = performance.now() + 60000;
  } else if (shot === 'greenhouse') {
    loadLevel(3, 'zen'); state.frozen = true;
    state.level.differences.forEach((d) => state.found.add(differenceKey(d)));
    state.score = 2100; state.combo = 3; state.elapsed = 96;
    showOverlay('Level Complete! 🏮', 3, 'Score 2100 · Time 1:36 · 7 differences found');
  } else if (['station', 'bakery', 'observatory'].includes(shot)) {
    const idx = { station: 2, bakery: 4, observatory: 5 }[shot];
    loadLevel(idx, 'campaign'); state.frozen = true;
    state.level.differences.slice(0, 3).forEach((d) => state.found.add(differenceKey(d)));
    state.score = 900; state.combo = 3; state.timeLeft = 95;
  } else { // cover: night market mid-hunt, 3 of 7 found, timer amber
    loadLevel(0, 'campaign'); state.frozen = true;
    [0, 1, 3].forEach((i) => state.found.add(differenceKey(state.level.differences[i])));
    state.score = 900; state.combo = 3;
    state.timeLeft = 72; state.totalTime = 180;
  }
  updateFoundCounter(state); updateTimerBar(state);
}
startGame();
