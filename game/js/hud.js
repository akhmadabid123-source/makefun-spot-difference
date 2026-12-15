// Pasar Malam Twins — HUD: counter, timer bar, dots, hint glow, level map.
'use strict';

function updateFoundCounter(state) {
  const total = state.level.differences.length;
  const found = state.found.size;
  document.getElementById('found-counter').innerHTML =
    'FOUND ' + found + '/' + total + ' · <span id="remain-count">' + (total - found) + ' REMAIN</span>';
  document.getElementById('level-label').textContent =
    (state.mode === 'blitz' ? '⚡ BLITZ · ' : state.mode === 'zen' ? '🌿 ZEN · ' : 'Level ' + (state.level.index + 1) + ' · ') +
    state.level.name;
  document.getElementById('score-value').textContent = state.score;
  document.getElementById('combo-label').textContent = 'COMBO ×' + Math.max(1, state.combo);
  document.getElementById('hint-button').textContent = '💡 Hint (' + state.hints + ')';
  document.getElementById('hint-button').disabled = state.hints <= 0 || state.over;
  const dots = document.getElementById('progress-dots');
  dots.innerHTML = '';
  for (let i = 0; i < total; i++) {
    const d = document.createElement('div');
    d.className = 'dot' + (i < found ? ' filled' : '');
    dots.appendChild(d);
  }
}
function updateTimerBar(state) {
  const bar = document.getElementById('timer-bar');
  const text = document.getElementById('timer-text');
  if (state.mode === 'zen') {
    bar.style.width = '100%'; bar.className = ''; text.textContent = '∞';
    return;
  }
  const ratio = Math.max(0, state.timeLeft / state.totalTime);
  bar.style.width = (ratio * 100).toFixed(1) + '%';
  bar.className = ratio < 0.18 ? 'danger' : ratio < 0.45 ? 'warn' : '';
  bar.id = 'timer-bar';
  const s = Math.ceil(Math.max(0, state.timeLeft));
  text.textContent = Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
}
function markDifferenceFound(state, difference) {
  state.found.add(differenceKey(difference));
  updateFoundCounter(state);
}
function showHintQuadrantGlow(state, difference) {
  // Glow the whole quadrant on both panels — a nudge, never a pinpoint.
  state.hintGlow = {
    x: difference.x < 300 ? 0 : 300,
    y: difference.y < 220 ? 0 : 220,
    until: performance.now() + 1400,
  };
}
function drawHintGlow(ctx, state, now) {
  if (!state.hintGlow || now > state.hintGlow.until) return;
  const pulse = 0.16 + 0.1 * Math.sin(now / 90);
  ctx.fillStyle = 'rgba(255,210,62,' + pulse.toFixed(3) + ')';
  ctx.fillRect(state.hintGlow.x, state.hintGlow.y, 300, 220);
  ctx.strokeStyle = 'rgba(255,210,62,0.9)'; ctx.lineWidth = 5;
  ctx.strokeRect(state.hintGlow.x + 3, state.hintGlow.y + 3, 294, 214);
}
function renderLevelMap(progress, onPick) {
  const grid = document.getElementById('level-grid');
  grid.innerHTML = '';
  LEVELS.forEach((level) => {
    const locked = level.index >= progress.unlocked;
    const stars = progress.stars[level.index] || 0;
    const node = document.createElement('button');
    node.className = 'level-node' + (locked ? ' locked' : '');
    node.style.background = 'linear-gradient(160deg,' + level.color + ',#14263a)';
    node.innerHTML =
      '<div class="node-icon">' + (locked ? '🔒' : level.icon) + '</div>' +
      '<div class="node-name">' + (level.index + 1) + '. ' + level.name + '</div>' +
      '<div class="node-sub">' + level.differences.length + ' differences · ' +
      Math.floor(level.seconds / 60) + ':' + String(level.seconds % 60).padStart(2, '0') + '</div>' +
      '<div class="node-stars">' + '★'.repeat(stars) + '☆'.repeat(3 - stars) + '</div>';
    node.disabled = locked;
    node.addEventListener('click', () => onPick(level.index));
    grid.appendChild(node);
  });
}
function showOverlay(title, stars, detail) {
  document.getElementById('overlay-title').textContent = title;
  document.getElementById('overlay-stars').textContent = '★'.repeat(stars) + '☆'.repeat(3 - stars);
  document.getElementById('overlay-detail').textContent = detail;
  document.getElementById('overlay').classList.remove('hidden');
}
function hideOverlay() { document.getElementById('overlay').classList.add('hidden'); }
