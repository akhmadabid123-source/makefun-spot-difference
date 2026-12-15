// Pasar Malam Twins — mouse clicks on either twin + mirrored keyboard crosshair.
'use strict';

function panelPoint(canvas, event) {
  const r = canvas.getBoundingClientRect();
  return {
    x: (event.clientX - r.left) / r.width * 600,
    y: (event.clientY - r.top) / r.height * 440,
  };
}
function handlePanelClick(state, canvas, event) {
  const p = panelPoint(canvas, event);
  state.crosshair.x = p.x; state.crosshair.y = p.y;
  markAt(state, p.x, p.y);
}
function moveMirroredCrosshair(state, dx, dy) {
  state.crosshair.visible = true;
  state.crosshair.x = Math.max(8, Math.min(592, state.crosshair.x + dx));
  state.crosshair.y = Math.max(8, Math.min(432, state.crosshair.y + dy));
}
function handleKeyboardMark(state) {
  state.crosshair.visible = true;
  markAt(state, state.crosshair.x, state.crosshair.y);
}
function drawCrosshair(ctx, state) {
  if (!state.crosshair.visible) return;
  const { x, y } = state.crosshair;
  ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 3.4;
  ctx.beginPath(); ctx.arc(x, y, 17, 0, 7); ctx.stroke();
  ctx.strokeStyle = '#ff4d6d';
  line(ctx, x - 26, y, x - 8, y, '#ff4d6d', 3.4);
  line(ctx, x + 8, y, x + 26, y, '#ff4d6d', 3.4);
  line(ctx, x, y - 26, x, y - 8, '#ff4d6d', 3.4);
  line(ctx, x, y + 8, x, y + 26, '#ff4d6d', 3.4);
  circle(ctx, x, y, 3.4, '#ff4d6d');
}
function bindInput(state) {
  for (const id of ['panel-a', 'panel-b']) {
    const canvas = document.getElementById(id);
    canvas.addEventListener('click', (event) => handlePanelClick(state, canvas, event));
  }
  document.addEventListener('keydown', (event) => {
    const k = event.key.toLowerCase();
    const step = event.shiftKey ? 34 : 15;
    if (k === 'arrowleft' || k === 'a') { moveMirroredCrosshair(state, -step, 0); event.preventDefault(); }
    else if (k === 'arrowright' || k === 'd') { moveMirroredCrosshair(state, step, 0); event.preventDefault(); }
    else if (k === 'arrowup' || k === 'w') { moveMirroredCrosshair(state, 0, -step); event.preventDefault(); }
    else if (k === 'arrowdown' || k === 's') { moveMirroredCrosshair(state, 0, step); event.preventDefault(); }
    else if (k === 'enter' || k === ' ') { handleKeyboardMark(state); event.preventDefault(); }
    else if (k === 'h') useHint(state);
    else if (k === 'p' || k === 'escape') togglePause(state);
    else if (k === 'm') toggleMute();
    else if (k === 'r') restartLevel(state);
  });
}
