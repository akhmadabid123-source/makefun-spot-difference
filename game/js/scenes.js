// Pasar Malam Twins — six procedural canvas scenes. Panel B is the same
// scene redrawn with a set of named mutations, so the twins are identical
// except for the differences a player must find. Scene space: 600 x 440.
'use strict';

function seededRandom(seed) {
  let a = seed >>> 0;
  return function next() {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
function circle(c, x, y, r, fill) { c.fillStyle = fill; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); }
function ellipse(c, x, y, rx, ry, fill) { c.fillStyle = fill; c.beginPath(); c.ellipse(x, y, rx, ry, 0, 0, 7); c.fill(); }
function rect(c, x, y, w, h, fill) { c.fillStyle = fill; c.fillRect(x, y, w, h); }
function roundRect(c, x, y, w, h, r, fill) {
  c.fillStyle = fill; c.beginPath(); c.roundRect(x, y, w, h, r); c.fill();
}
function triangle(c, x1, y1, x2, y2, x3, y3, fill) {
  c.fillStyle = fill; c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.lineTo(x3, y3); c.closePath(); c.fill();
}
function line(c, x1, y1, x2, y2, stroke, width) {
  c.strokeStyle = stroke; c.lineWidth = width || 3; c.lineCap = 'round';
  c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke();
}
function label(c, text, x, y, size, fill, align) {
  c.fillStyle = fill; c.font = '900 ' + size + 'px "Trebuchet MS", sans-serif';
  c.textAlign = align || 'center'; c.textBaseline = 'middle'; c.fillText(text, x, y);
}
function skyGradient(c, top, bottom) {
  const g = c.createLinearGradient(0, 0, 0, 440);
  g.addColorStop(0, top); g.addColorStop(1, bottom);
  c.fillStyle = g; c.fillRect(0, 0, 600, 440);
}
function starField(c, seed, count, maxY) {
  const rnd = seededRandom(seed);
  for (let i = 0; i < count; i++) {
    const x = rnd() * 600, y = rnd() * maxY, r = 1 + rnd() * 1.8;
    circle(c, x, y, r, 'rgba(255,244,200,' + (0.45 + rnd() * 0.55).toFixed(2) + ')');
  }
}
function lantern(c, x, y, r, body, glow) {
  if (glow) circle(c, x, y, r * 1.9, 'rgba(255,190,80,0.16)');
  ellipse(c, x, y, r, r * 1.18, body);
  c.strokeStyle = 'rgba(90,30,0,0.45)'; c.lineWidth = 1.6;
  for (const k of [-0.55, 0, 0.55]) {
    c.beginPath(); c.ellipse(x, y, Math.abs(r * k) + 1, r * 1.18, 0, 0, 7); c.stroke();
  }
  rect(c, x - r * 0.42, y - r * 1.32, r * 0.84, r * 0.24, '#7a3b00');
  rect(c, x - r * 0.42, y + r * 1.1, r * 0.84, r * 0.24, '#7a3b00');
  line(c, x, y + r * 1.34, x, y + r * 1.85, '#ffd23e', 2.4);
}
function lanternString(c, y0, sag, count, colors, skipIndex) {
  c.strokeStyle = 'rgba(20,30,40,0.85)'; c.lineWidth = 2.4;
  c.beginPath(); c.moveTo(-6, y0);
  c.quadraticCurveTo(300, y0 + sag * 2, 606, y0); c.stroke();
  for (let i = 0; i < count; i++) {
    if (i === skipIndex) continue;
    const t = (i + 0.5) / count;
    const x = -6 + t * 612;
    const y = (1 - t) * (1 - t) * y0 + 2 * (1 - t) * t * (y0 + sag * 2) + t * t * y0;
    line(c, x, y, x, y + 9, '#223', 2);
    lantern(c, x, y + 24, 13, colors[i % colors.length], true);
  }
}
function bunting(c, y, count, colors, swapIndex) {
  c.strokeStyle = 'rgba(15,25,35,0.9)'; c.lineWidth = 2.2;
  c.beginPath(); c.moveTo(0, y); c.quadraticCurveTo(300, y + 44, 600, y); c.stroke();
  for (let i = 0; i < count; i++) {
    const t = (i + 0.5) / count, x = t * 600;
    const yy = (1 - t) * (1 - t) * y + 2 * (1 - t) * t * (y + 44) + t * t * y;
    let col = colors[i % colors.length];
    if (i === swapIndex) col = '#7c4dff';
    triangle(c, x - 13, yy, x + 13, yy, x, yy + 27, col);
  }
}
function stripedAwning(c, x, y, w, h, colA, colB, stripes) {
  for (let i = 0; i < stripes; i++) {
    const sx = x + (w / stripes) * i;
    c.fillStyle = i % 2 ? colB : colA;
    c.beginPath();
    c.moveTo(sx, y); c.lineTo(sx + w / stripes, y);
    c.lineTo(sx + w / stripes + 7, y + h); c.lineTo(sx - 7, y + h);
    c.closePath(); c.fill();
    circle(c, sx + w / stripes / 2, y + h, w / stripes / 2, i % 2 ? colB : colA);
  }
}
function crate(c, x, y, w, h, fill) {
  roundRect(c, x, y, w, h, 5, fill);
  c.strokeStyle = 'rgba(70,40,10,0.65)'; c.lineWidth = 2.4;
  c.strokeRect(x + 3, y + 3, w - 6, h - 6);
  line(c, x + 3, y + h / 2, x + w - 3, y + h / 2, 'rgba(70,40,10,0.5)', 2.4);
}
function fruitPile(c, x, y, color, count) {
  const spots = [[0, 0], [24, -3], [48, 0], [12, -19], [36, -19], [24, -36], [60, -14]];
  for (let i = 0; i < count && i < spots.length; i++) {
    circle(c, x + spots[i][0], y + spots[i][1], 13, color);
    ellipse(c, x + spots[i][0] + 4, y + spots[i][1] - 12, 6, 3.4, '#3e9b4f');
  }
}
function sittingCat(c, x, y, body) {
  ellipse(c, x, y, 21, 17, body);
  circle(c, x - 13, y - 18, 13, body);
  triangle(c, x - 24, y - 26, x - 19, y - 40, x - 12, y - 28, body);
  triangle(c, x - 9, y - 29, x - 3, y - 41, x + 1, y - 26, body);
  c.strokeStyle = body; c.lineWidth = 7; c.lineCap = 'round';
  c.beginPath(); c.moveTo(x + 18, y + 8); c.quadraticCurveTo(x + 40, y + 2, x + 36, y - 22); c.stroke();
  circle(c, x - 17, y - 19, 2.2, '#17301f'); circle(c, x - 8, y - 19, 2.2, '#17301f');
  ellipse(c, x - 12.5, y - 13, 3, 2.2, '#ff8fab');
}
function vendor(c, x, y, hatColor) {
  roundRect(c, x - 24, y, 48, 58, 14, '#12808a');
  circle(c, x, y - 18, 19, '#f2b183');
  ellipse(c, x, y - 34, 30, 8, hatColor);
  roundRect(c, x - 17, y - 52, 34, 20, 8, hatColor);
  circle(c, x - 7, y - 19, 2.4, '#33241a'); circle(c, x + 7, y - 19, 2.4, '#33241a');
  c.strokeStyle = '#33241a'; c.lineWidth = 2.4;
  c.beginPath(); c.arc(x, y - 11, 8, 0.25, Math.PI - 0.25); c.stroke();
  ellipse(c, x - 30, y + 34, 10, 20, '#0e6a72'); ellipse(c, x + 30, y + 34, 10, 20, '#0e6a72');
}

function drawNightMarketScene(c, mut) {
  skyGradient(c, '#0d3550', '#17617a');
  starField(c, 7101, 70, 190);
  // Moon (difference: full vs crescent)
  circle(c, 538, 52, 25, '#ffeeb8');
  if (mut.has('moon-phase')) circle(c, 552, 44, 22, '#103d59');
  circle(c, 530, 45, 4.5, 'rgba(200,170,90,0.5)'); circle(c, 545, 60, 3.4, 'rgba(200,170,90,0.5)');
  // Ferris wheel silhouette, far left
  c.strokeStyle = 'rgba(10,35,52,0.9)'; c.lineWidth = 5;
  c.beginPath(); c.arc(64, 168, 74, 0, 7); c.stroke();
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    line(c, 64, 168, 64 + Math.cos(a) * 74, 168 + Math.sin(a) * 74, 'rgba(10,35,52,0.85)', 3.4);
    circle(c, 64 + Math.cos(a) * 74, 168 + Math.sin(a) * 74, 7,
      ['#ff6b6b', '#ffd23e', '#4ecdc4', '#ff9de2'][i % 4]);
  }
  line(c, 64, 168, 30, 330, 'rgba(10,35,52,0.9)', 6);
  line(c, 64, 168, 98, 330, 'rgba(10,35,52,0.9)', 6);
  // Distant rooftops
  rect(c, 0, 268, 600, 172, '#0a2c3e');
  for (const [rx, rw, rh] of [[130, 90, 60], [430, 110, 74], [520, 90, 52]]) {
    rect(c, rx, 300 - rh, rw, rh + 40, '#0e3a50');
    triangle(c, rx - 6, 300 - rh, rx + rw + 6, 300 - rh, rx + rw / 2, 268 - rh, '#082636');
  }
  // Lantern strings (difference: one lantern missing on the top string)
  lanternString(c, 26, 30, 9, ['#ff6b6b', '#ffd23e', '#4ecdc4', '#ff9de2'], mut.has('string-lantern') ? 3 : -1);
  lanternString(c, 96, 24, 7, ['#ffb347', '#ff6b6b', '#7ee8c7'], -1);
  // Hero lantern, left foreground (difference: red -> teal)
  line(c, 92, 96, 92, 128, '#12242f', 3.4);
  lantern(c, 92, 158, 27, mut.has('big-lantern') ? '#17b8a6' : '#e63946', true);
  // Bunting (difference: one flag turns violet)
  bunting(c, 196, 12, ['#ff6b6b', '#ffd23e', '#4ecdc4', '#ff9de2'], mut.has('bunting-flag') ? 8 : -1);
  // Main stall
  rect(c, 196, 238, 9, 150, '#6b4226'); rect(c, 402, 238, 9, 150, '#6b4226');
  stripedAwning(c, 178, 196, 252, 40, mut.has('awning-stripe') ? '#12808a' : '#e63946', '#fff3d6', 8);
  roundRect(c, 218, 244, 172, 34, 8, '#7a3b00');
  label(c, 'PASAR MALAM', 304, 261, 23, '#ffd23e');
  vendor(c, 348, 326, mut.has('vendor-hat') ? '#7c4dff' : '#ffb347');
  // Counter with candy jars (difference: middle jar vanishes)
  rect(c, 176, 356, 256, 16, '#8a5a33'); rect(c, 186, 372, 236, 52, '#6b4226');
  const jarCols = ['#ff6b6b', '#ffd23e', '#4ecdc4'];
  for (let i = 0; i < 3; i++) {
    if (i === 1 && mut.has('candy-jar')) continue;
    const jx = 206 + i * 48;
    roundRect(c, jx - 17, 316, 34, 40, 7, 'rgba(220,245,255,0.85)');
    for (let k = 0; k < 7; k++) circle(c, jx - 10 + (k % 3) * 10, 344 - Math.floor(k / 3) * 11, 5.4, jarCols[(i + k) % 3]);
    rect(c, jx - 19, 309, 38, 9, '#b96a00');
  }
  // Price board (difference: 5rb -> 7rb)
  roundRect(c, 460, 282, 86, 66, 8, '#fff6dd');
  c.strokeStyle = '#7a3b00'; c.lineWidth = 4; c.strokeRect(460, 282, 86, 66);
  label(c, 'PERMEN', 503, 299, 16, '#7a3b00');
  label(c, mut.has('price-board') ? 'Rp7rb' : 'Rp5rb', 503, 326, 25, '#c1272d');
  // Fruit crates (difference: oranges -> green apples)
  crate(c, 96, 378, 104, 46, '#a9713d');
  fruitPile(c, 122, 380, mut.has('fruit-crate') ? '#7ac74f' : '#ff8c42', 7);
  crate(c, 440, 382, 104, 42, '#a9713d');
  fruitPile(c, 466, 384, '#e63946', 6);
  // Balloons right (difference: an extra balloon appears)
  const balloons = [[548, 196, '#ff6b6b'], [574, 222, '#ffd23e'], [528, 230, '#4ecdc4']];
  if (mut.has('extra-balloon')) balloons.push([560, 158, '#ff9de2']);
  for (const [bx, by, col] of balloons) {
    line(c, bx, by + 24, 540, 352, 'rgba(240,240,240,0.65)', 1.8);
    ellipse(c, bx, by, 19, 24, col);
    ellipse(c, bx - 6, by - 8, 5.5, 9, 'rgba(255,255,255,0.5)');
  }
  // Cat on the counter (difference: cat is gone)
  if (!mut.has('counter-cat')) sittingCat(c, 398, 338, '#f4a259');
  // Ground + string lights reflection
  rect(c, 0, 424, 600, 16, '#07222f');
  const rnd = seededRandom(4242);
  for (let i = 0; i < 26; i++) ellipse(c, rnd() * 600, 428 + rnd() * 9, 7 + rnd() * 9, 1.8,
    'rgba(255,200,90,' + (0.16 + rnd() * 0.25).toFixed(2) + ')');
}

function drawHarborScene(c, mut) {
  skyGradient(c, '#ffd9a0', '#ff9e7d');
  circle(c, 108, 92, mut.has('sun-size') ? 34 : 44, '#fff3b0');
  circle(c, 108, 92, 62, 'rgba(255,220,130,0.28)');
  starField(c, 2202, 14, 90);
  // Sea
  const sea = c.createLinearGradient(0, 252, 0, 440);
  sea.addColorStop(0, '#2a9d8f'); sea.addColorStop(1, '#14586b');
  c.fillStyle = sea; c.fillRect(0, 252, 600, 188);
  const rnd = seededRandom(9182);
  for (let i = 0; i < 46; i++) {
    const x = rnd() * 600, y = 262 + rnd() * 160;
    line(c, x, y, x + 16 + rnd() * 26, y, 'rgba(255,255,255,0.35)', 2.4);
  }
  // Lighthouse right (difference: red stripes -> teal)
  const stripe = mut.has('lighthouse-stripe') ? '#12808a' : '#e63946';
  triangle(c, 492, 392, 556, 392, 538, 150, '#fdf6e3');
  c.save(); c.beginPath();
  c.moveTo(492, 392); c.lineTo(556, 392); c.lineTo(538, 150); c.lineTo(510, 150); c.closePath(); c.clip();
  rect(c, 486, 196, 84, 34, stripe); rect(c, 486, 272, 84, 36, stripe); rect(c, 486, 348, 84, 34, stripe);
  c.restore();
  roundRect(c, 506, 116, 36, 36, 5, '#264653');
  circle(c, 524, 134, 11, mut.has('lighthouse-lamp') ? '#8d99ae' : '#ffe66d');
  triangle(c, 500, 118, 548, 118, 524, 92, '#c1272d');
  // Flag on lighthouse (difference: flag flips direction)
  line(c, 524, 92, 524, 62, '#264653', 3.4);
  if (mut.has('harbor-flag')) triangle(c, 524, 62, 524, 80, 496, 71, '#ffd23e');
  else triangle(c, 524, 62, 524, 80, 552, 71, '#ffd23e');
  // Big fishing boat (difference: sail turns violet)
  triangle(c, 196, 318, 196, 168, 292, 318, mut.has('boat-sail') ? '#7c4dff' : '#fff6dd');
  triangle(c, 186, 318, 186, 196, 118, 318, '#ffe3a3');
  line(c, 196, 150, 196, 330, '#6b4226', 6);
  circle(c, 196, 146, 7, '#e63946');
  c.fillStyle = '#9c4a1f'; c.beginPath();
  c.moveTo(92, 322); c.lineTo(322, 322); c.lineTo(288, 362); c.lineTo(126, 362); c.closePath(); c.fill();
  rect(c, 92, 314, 230, 10, '#6b4226');
  for (let i = 0; i < 4; i++) circle(c, 150 + i * 42, 340, 9, '#ffd23e');
  label(c, 'KM BERKAH', 207, 341, 15, '#fff6dd');
  // Small boat left
  triangle(c, 56, 392, 56, 318, 108, 392, '#e8f6f3');
  line(c, 56, 308, 56, 398, '#6b4226', 4.6);
  c.fillStyle = '#12808a'; c.beginPath();
  c.moveTo(16, 394); c.lineTo(128, 394); c.lineTo(108, 420); c.lineTo(34, 420); c.closePath(); c.fill();
  // Seagulls (difference: one gull missing)
  const gulls = [[250, 84], [318, 62], [382, 96], [440, 58]];
  gulls.forEach(([gx, gy], i) => {
    if (i === 2 && mut.has('seagull')) return;
    c.strokeStyle = '#264653'; c.lineWidth = 3.2; c.lineCap = 'round';
    c.beginPath(); c.arc(gx - 11, gy, 11, Math.PI * 1.15, Math.PI * 1.95); c.stroke();
    c.beginPath(); c.arc(gx + 11, gy, 11, Math.PI * 1.05, Math.PI * 1.85); c.stroke();
  });
  // Dock + crates + barrels (difference: a barrel vanishes / crate label changes)
  rect(c, 330, 386, 270, 14, '#8a5a33');
  for (let i = 0; i < 5; i++) rect(c, 348 + i * 54, 400, 12, 40, '#6b4226');
  crate(c, 352, 336, 76, 50, '#a9713d');
  label(c, mut.has('crate-label') ? 'UDANG' : 'IKAN', 390, 361, 17, '#4a2c10');
  crate(c, 356, 292, 62, 44, '#bb8348');
  fruitPile(c, 372, 294, '#ffb347', 5);
  const barrelAt = [[452, 352], [488, 352]];
  if (!mut.has('dock-barrel')) barrelAt.push([470, 316]);
  for (const [bx, by] of barrelAt) {
    roundRect(c, bx - 17, by - 24, 34, 48, 9, '#7a4a21');
    line(c, bx - 17, by - 8, bx + 17, by - 8, '#4a2c10', 3.4);
    line(c, bx - 17, by + 10, bx + 17, by + 10, '#4a2c10', 3.4);
  }
  // Buoy (difference: buoy turns green)
  circle(c, 300, 404, 15, mut.has('buoy-color') ? '#37d67a' : '#e63946');
  rect(c, 286, 398, 28, 9, '#ffffff');
  ellipse(c, 300, 424, 26, 5, 'rgba(255,255,255,0.4)');
  // Cat asleep on a crate (difference: cat missing)
  if (!mut.has('dock-cat')) sittingCat(c, 150, 300, '#5a6b7a');
}

function drawStationScene(c, mut) {
  skyGradient(c, '#f7c873', '#e8836b');
  circle(c, 66, 64, 34, '#fff3b0');
  // Station building
  rect(c, 120, 92, 380, 220, '#f2e3c6');
  triangle(c, 104, 96, 516, 96, 310, 34, '#9c4a1f');
  roundRect(c, 216, 108, 188, 40, 8, '#264653');
  label(c, 'STASIUN SENJA', 310, 129, 24, '#ffd23e');
  for (let i = 0; i < 4; i++) {
    roundRect(c, 146 + i * 92, 170, 56, 74, 22, '#7fb6c9');
    line(c, 174 + i * 92, 170, 174 + i * 92, 244, '#f2e3c6', 4);
  }
  // Platform clock (difference: hands jump two hours)
  line(c, 310, 148, 310, 168, '#264653', 5);
  circle(c, 310, 196, 30, '#ffffff');
  c.strokeStyle = '#264653'; c.lineWidth = 5;
  c.beginPath(); c.arc(310, 196, 30, 0, 7); c.stroke();
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    circle(c, 310 + Math.sin(a) * 24, 196 - Math.cos(a) * 24, 2.2, '#264653');
  }
  const hourA = (mut.has('station-clock') ? 7 : 5) / 12 * Math.PI * 2;
  line(c, 310, 196, 310 + Math.sin(hourA) * 15, 196 - Math.cos(hourA) * 15, '#c1272d', 5);
  line(c, 310, 196, 310 + 19, 196 - 8, '#264653', 4);
  circle(c, 310, 196, 4, '#264653');
  // Train
  roundRect(c, 30, 262, 470, 96, 20, '#12808a');
  rect(c, 30, 330, 470, 14, mut.has('train-stripe') ? '#ff9de2' : '#ffd23e');
  roundRect(c, 452, 246, 108, 112, 24, '#0e6a72');
  roundRect(c, 486, 262, 56, 46, 10, '#bfe8f2');
  for (let i = 0; i < 6; i++) {
    roundRect(c, 52 + i * 68, 280, 50, 44, 9, '#bfe8f2');
    if (i === 3 && !mut.has('train-passenger')) {
      circle(c, 52 + i * 68 + 25, 300, 11, '#f2b183');
      ellipse(c, 52 + i * 68 + 25, 282, 13, 6, '#7a3b00');
    }
  }
  label(c, 'SENJA EKSPRES', 240, 337, 17, '#083b40');
  for (const wx of [86, 190, 330, 470]) {
    circle(c, wx, 368, 19, '#264653'); circle(c, wx, 368, 8, '#8d99ae');
  }
  rect(c, 0, 386, 600, 8, '#5a4632');
  for (let i = 0; i < 12; i++) rect(c, 14 + i * 50, 394, 30, 7, '#7a5c3d');
  rect(c, 0, 404, 600, 36, '#cbb489');
  // Schedule board (difference: departure time changes)
  roundRect(c, 516, 150, 76, 104, 8, '#264653');
  label(c, 'JADWAL', 554, 168, 15, '#ffd23e');
  label(c, mut.has('schedule-board') ? '19:40' : '17:40', 554, 194, 21, '#ffffff');
  label(c, 'JAKARTA', 554, 218, 13, '#bfe8dd');
  label(c, '18:05', 554, 240, 16, '#ffffff');
  // Lamp (difference: lamp goes dark)
  line(c, 84, 404, 84, 238, '#264653', 6);
  circle(c, 84, 226, 17, mut.has('platform-lamp') ? '#8d99ae' : '#ffe66d');
  if (!mut.has('platform-lamp')) circle(c, 84, 226, 34, 'rgba(255,220,110,0.3)');
  triangle(c, 62, 214, 106, 214, 84, 196, '#264653');
  // Bench + suitcases (difference: suitcase colour / book vanishes)
  rect(c, 372, 398, 130, 10, '#8a5a33'); rect(c, 382, 408, 10, 26, '#6b4226'); rect(c, 482, 408, 10, 26, '#6b4226');
  rect(c, 372, 378, 130, 8, '#a9713d');
  roundRect(c, 238, 384, 56, 44, 8, mut.has('suitcase-color') ? '#7c4dff' : '#c1272d');
  line(c, 252, 384, 252, 372, '#4a2c10', 4); line(c, 280, 384, 280, 372, '#4a2c10', 4);
  line(c, 252, 372, 280, 372, '#4a2c10', 4);
  rect(c, 238, 402, 56, 7, '#ffd23e');
  roundRect(c, 300, 396, 44, 32, 7, '#12808a');
  if (!mut.has('bench-book')) {
    roundRect(c, 416, 384, 34, 13, 3, '#e63946');
    rect(c, 420, 387, 26, 7, '#fff6dd');
  }
  // Pigeons (difference: one pigeon missing)
  const pigeons = [[150, 420], [196, 428], [540, 424]];
  pigeons.forEach(([px, py], i) => {
    if (i === 1 && mut.has('pigeon')) return;
    ellipse(c, px, py, 15, 10, '#8d99ae');
    circle(c, px + 13, py - 8, 7, '#6c7a89');
    triangle(c, px + 19, py - 8, px + 27, py - 6, px + 19, py - 4, '#ffb347');
    triangle(c, px - 14, py - 2, px - 26, py - 9, px - 24, py + 3, '#6c7a89');
  });
  // Hanging flower basket (difference: blooms turn blue)
  line(c, 452, 96, 452, 132, '#6b4226', 3);
  triangle(c, 428, 132, 476, 132, 464, 160, '#c96f3b');
  circle(c, 438, 128, 10, mut.has('station-flowers') ? '#4da3ff' : '#ff6b6b');
  circle(c, 456, 122, 10, mut.has('station-flowers') ? '#4da3ff' : '#ffd23e');
  circle(c, 468, 132, 9, mut.has('station-flowers') ? '#4da3ff' : '#ff9de2');
  // Hanging sign arrow (difference: arrow flips)
  roundRect(c, 140, 120, 64, 30, 7, '#12808a');
  label(c, mut.has('sign-arrow') ? '← 1' : '1 →', 172, 136, 19, '#ffffff');
}

function drawGreenhouseScene(c, mut) {
  skyGradient(c, '#cdeac0', '#8fd0a8');
  circle(c, 536, 58, 30, '#fff3b0');
  // Glass dome arcs
  c.strokeStyle = 'rgba(255,255,255,0.75)'; c.lineWidth = 5;
  for (const r of [150, 225, 300]) { c.beginPath(); c.arc(300, 430, r, Math.PI, 0); c.stroke(); }
  for (let i = 0; i <= 6; i++) {
    const a = Math.PI + (i / 6) * Math.PI;
    line(c, 300, 430, 300 + Math.cos(a) * 300, 430 + Math.sin(a) * 300, 'rgba(255,255,255,0.55)', 3.4);
  }
  rect(c, 0, 400, 600, 40, '#5d8a4a');
  for (let i = 0; i < 20; i++) ellipse(c, 20 + i * 30, 416 + (i % 3) * 7, 15, 6, '#4c7740');
  // Big monstera left
  for (let i = 0; i < 7; i++) {
    const a = -0.4 - i * 0.34, lx = 108 + Math.cos(a) * 66, ly = 330 + Math.sin(a) * 96;
    line(c, 108, 392, lx, ly, '#2f6b33', 5);
    c.save(); c.translate(lx, ly); c.rotate(a + 1.2);
    ellipse(c, 0, 0, 34, 19, i % 2 ? '#3e9b4f' : '#2f8f46');
    c.restore();
  }
  triangle(c, 72, 392, 144, 392, 132, 436, mut.has('monstera-pot') ? '#12808a' : '#c96f3b'); rect(c, 66, 382, 84, 14, mut.has('monstera-pot') ? '#0e6a72' : '#a8552a');
  // Flower bench centre (difference: one flower head missing)
  rect(c, 196, 356, 220, 12, '#8a5a33'); rect(c, 208, 368, 11, 40, '#6b4226'); rect(c, 394, 368, 11, 40, '#6b4226');
  const flowerCols = ['#ff6b6b', '#ffd23e', '#ff9de2', '#ff8c42', '#c77dff'];
  for (let i = 0; i < 5; i++) {
    const fx = 222 + i * 42;
    triangle(c, fx - 15, 356, fx + 15, 356, fx + 10, 330, '#c96f3b');
    line(c, fx, 332, fx, 306, '#2f6b33', 4);
    if (i === 2 && mut.has('bench-flower')) continue;
    for (let p = 0; p < 6; p++) {
      const a = (p / 6) * Math.PI * 2;
      circle(c, fx + Math.cos(a) * 11, 296 + Math.sin(a) * 11, 9, flowerCols[i]);
    }
    circle(c, fx, 296, 7.5, '#fff3b0');
  }
  // Sunflower right (difference: petals turn pink)
  line(c, 492, 404, 492, 252, '#2f6b33', 7);
  ellipse(c, 468, 330, 24, 11, '#3e9b4f'); ellipse(c, 518, 300, 24, 11, '#3e9b4f');
  for (let p = 0; p < 12; p++) {
    const a = (p / 12) * Math.PI * 2;
    ellipse(c, 492 + Math.cos(a) * 34, 218 + Math.sin(a) * 34, 15, 9,
      mut.has('sunflower-color') ? '#ff9de2' : '#ffd23e');
  }
  circle(c, 492, 218, 27, '#7a4a21');
  const seedRnd = seededRandom(5150);
  for (let i = 0; i < 22; i++) circle(c, 492 + (seedRnd() - 0.5) * 40, 218 + (seedRnd() - 0.5) * 40, 2.6, '#4a2c10');
  triangle(c, 458, 404, 526, 404, 512, 438, '#12808a'); rect(c, 452, 394, 80, 13, '#0e6a72');
  // Hanging pots (difference: middle pot hangs lower)
  const hang = [[170, 128], [300, mut.has('hanging-pot') ? 176 : 104], [430, 128]];
  for (const [hx, hy] of hang) {
    line(c, hx, 0, hx, hy - 16, '#6b4226', 3);
    triangle(c, hx - 26, hy, hx + 26, hy, hx + 17, hy + 34, '#c96f3b');
    for (let i = 0; i < 6; i++) {
      const a = Math.PI + (i / 5) * Math.PI;
      ellipse(c, hx + Math.cos(a) * 30, hy - 8 + Math.sin(a) * 20, 13, 8, '#3e9b4f');
    }
    circle(c, hx, hy - 22, 8, '#ff9de2');
  }
  // Butterflies (difference: big butterfly turns blue / small one vanishes)
  function butterfly(bx, by, col, s) {
    ellipse(c, bx - 13 * s, by - 7 * s, 14 * s, 9 * s, col);
    ellipse(c, bx + 13 * s, by - 7 * s, 14 * s, 9 * s, col);
    ellipse(c, bx - 10 * s, by + 8 * s, 10 * s, 7 * s, col);
    ellipse(c, bx + 10 * s, by + 8 * s, 10 * s, 7 * s, col);
    ellipse(c, bx, by, 3.4 * s, 13 * s, '#33241a');
  }
  butterfly(392, 196, mut.has('butterfly-color') ? '#4da3ff' : '#ff8c42', 1.15);
  if (!mut.has('small-butterfly')) butterfly(150, 210, '#c77dff', 0.8);
  // Watering can (difference: can turns red)
  const canCol = mut.has('watering-can') ? '#e63946' : '#12808a';
  roundRect(c, 238, 392, 58, 38, 9, canCol);
  triangle(c, 296, 400, 332, 382, 296, 420, canCol);
  c.strokeStyle = canCol; c.lineWidth = 7;
  c.beginPath(); c.arc(252, 392, 20, Math.PI, 0); c.stroke();
  for (let i = 0; i < 5; i++) circle(c, 336 + i * 5, 392 + i * 7, 2.6, '#7fd4e8');
  // Snail on the path (difference: snail appears)
  if (mut.has('garden-snail')) {
    ellipse(c, 452, 428, 24, 10, '#b8e0a8');
    circle(c, 446, 416, 15, '#ff9de2');
    c.strokeStyle = '#c2557f'; c.lineWidth = 3;
    c.beginPath(); c.arc(446, 416, 8, 0, 7); c.stroke();
    line(c, 472, 420, 478, 406, '#8fce7a', 3.4); circle(c, 479, 404, 4, '#33241a');
  }
  // Sign (difference: sign text changes)
  rect(c, 52, 268, 8, 66, '#6b4226');
  roundRect(c, 16, 232, 92, 40, 8, '#fff6dd');
  label(c, mut.has('garden-sign') ? 'MAWAR' : 'MELATI', 62, 253, 18, '#2f6b33');
  // Cat among pots (difference: cat missing)
  if (!mut.has('greenhouse-cat')) sittingCat(c, 356, 420, '#e8e3d8');
}

function drawBakeryScene(c, mut) {
  skyGradient(c, '#ffe8c9', '#ffc9a3');
  circle(c, 58, 56, 30, '#fff3b0');
  // Shopfront
  rect(c, 84, 110, 432, 292, '#fff1dc');
  stripedAwning(c, 66, 150, 468, 44, mut.has('bakery-awning') ? '#12808a' : '#e63946', '#fff6dd', 10);
  roundRect(c, 196, 96, 208, 46, 12, '#7a3b00');
  label(c, 'ROTI SENJA', 300, 120, 29, '#ffd23e');
  // Display window
  roundRect(c, 112, 216, 252, 150, 12, '#ffe9c4');
  c.strokeStyle = '#8a5a33'; c.lineWidth = 6; c.strokeRect(112, 216, 252, 150);
  rect(c, 112, 288, 252, 8, '#c98d54');
  // Cakes top shelf (difference: cherry missing / frosting colour)
  function cake(cx, cy, body, top, cherry) {
    roundRect(c, cx - 34, cy, 68, 34, 7, body);
    ellipse(c, cx, cy + 2, 34, 9, top);
    if (cherry) { circle(c, cx, cy - 10, 8, '#c1272d'); line(c, cx, cy - 16, cx + 7, cy - 26, '#2f6b33', 2.6); }
    for (let i = 0; i < 4; i++) circle(c, cx - 24 + i * 16, cy + 18, 4.4, top);
  }
  cake(162, 250, '#f7b2c4', '#fff0f5', !mut.has('cake-cherry'));
  cake(240, 250, '#8a5a33', mut.has('frosting-color') ? '#7ee8c7' : '#fff6dd', true);
  cake(318, 250, '#ffd98a', '#ff9de2', true);
  // Loaves bottom shelf (difference: one loaf fewer)
  const loaves = mut.has('loaf-count') ? 3 : 4;
  for (let i = 0; i < loaves; i++) {
    const lx = 148 + i * 58;
    ellipse(c, lx, 336, 27, 17, '#d99a4e');
    for (let k = 0; k < 3; k++) line(c, lx - 14 + k * 13, 326, lx - 8 + k * 13, 336, '#a86a2a', 3);
  }
  // Cat in the window corner (difference: cat missing)
  if (!mut.has('bakery-cat')) sittingCat(c, 336, 344, '#4a4a55');
  // Door with wreath (difference: wreath bow colour)
  roundRect(c, 392, 216, 96, 186, 10, '#12808a');
  roundRect(c, 408, 232, 64, 76, 8, '#bfe8f2');
  circle(c, 472, 322, 6, '#ffd23e');
  c.strokeStyle = '#2f8f46'; c.lineWidth = 10;
  c.beginPath(); c.arc(440, 270, 24, 0, 7); c.stroke();
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    circle(c, 440 + Math.cos(a) * 24, 270 + Math.sin(a) * 24, 4.6, '#e63946');
  }
  triangle(c, 440, 296, 424, 282, 424, 306, mut.has('wreath-bow') ? '#4da3ff' : '#ffd23e');
  triangle(c, 440, 296, 456, 282, 456, 306, mut.has('wreath-bow') ? '#4da3ff' : '#ffd23e');
  // Menu board (difference: croissant price changes)
  roundRect(c, 24, 252, 78, 118, 8, '#264653');
  label(c, 'MENU', 63, 272, 16, '#ffd23e');
  label(c, 'ROTI 8rb', 63, 298, 14, '#ffffff');
  label(c, 'KROISAN', 63, 318, 13, '#ffffff');
  label(c, mut.has('menu-price') ? '15rb' : '12rb', 63, 338, 15, '#ffd23e');
  label(c, 'KOPI 10rb', 63, 358, 13, '#ffffff');
  // Cupcake stand right (difference: top cupcake frosting)
  line(c, 548, 402, 548, 300, '#8a5a33', 6);
  ellipse(c, 548, 402, 34, 8, '#6b4226');
  for (const [ux, uy, col] of [[548, 282, mut.has('cupcake-top') ? '#4da3ff' : '#ff9de2'],
                               [522, 322, '#ffd23e'], [574, 322, '#7ee8c7'], [548, 362, '#ff8c42']]) {
    triangle(c, ux - 17, uy, ux + 17, uy, ux + 11, uy + 26, '#c98d54');
    circle(c, ux, uy - 6, 15, col); circle(c, ux, uy - 20, 5.5, '#c1272d');
  }
  // Bunting + hanging sign (difference: one flag violet)
  bunting(c, 66, 10, ['#ff6b6b', '#ffd23e', '#4ecdc4'], mut.has('bakery-bunting') ? 4 : -1);
  // Street
  rect(c, 0, 402, 600, 38, '#b08968');
  for (let i = 0; i < 10; i++) line(c, i * 62, 402, i * 62 - 18, 440, 'rgba(90,60,35,0.5)', 3);
  // Bicycle hint left (difference: basket flowers vanish)
  circle(c, 52, 412, 17, 'rgba(0,0,0,0)');
  c.strokeStyle = '#264653'; c.lineWidth = 4;
  c.beginPath(); c.arc(40, 414, 16, 0, 7); c.stroke();
  c.beginPath(); c.arc(104, 414, 16, 0, 7); c.stroke();
  line(c, 40, 414, 72, 384, '#c1272d', 4.4); line(c, 72, 384, 104, 414, '#c1272d', 4.4);
  line(c, 72, 384, 64, 414, '#c1272d', 4.4);
  crate(c, 88, 356, 40, 26, '#a9713d');
  if (!mut.has('bike-flowers')) {
    circle(c, 98, 352, 8, '#ff6b6b'); circle(c, 112, 348, 8, '#ffd23e'); circle(c, 120, 356, 7, '#ff9de2');
  }
}

function drawObservatoryScene(c, mut) {
  skyGradient(c, '#141b3d', '#2b3a6b');
  starField(c, 3303, 130, 330);
  // Moon (difference: crater pattern / crescent)
  circle(c, 84, 76, 34, '#f4f1de');
  circle(c, 72, 64, 7, 'rgba(180,175,150,0.7)'); circle(c, 96, 88, 5.4, 'rgba(180,175,150,0.7)');
  if (mut.has('observatory-moon')) circle(c, 104, 62, 30, '#1a2450');
  // Comet (difference: comet missing)
  if (!mut.has('comet')) {
    circle(c, 452, 74, 10, '#bfefff');
    for (let i = 0; i < 4; i++) line(c, 452, 74, 540 + i * 8, 38 + i * 13, 'rgba(160,225,255,0.65)', 4.4 - i * 0.8);
  }
  // Dome building
  rect(c, 150, 300, 300, 140, '#3d4a7a');
  c.fillStyle = '#8d99c9'; c.beginPath(); c.arc(300, 302, 128, Math.PI, 0); c.fill();
  c.strokeStyle = 'rgba(40,50,90,0.7)'; c.lineWidth = 4;
  for (const r of [46, 86, 128]) { c.beginPath(); c.arc(300, 302, r, Math.PI, 0); c.stroke(); }
  // Dome slit + telescope (difference: telescope angle / slit light)
  c.save(); c.translate(300, 302); c.rotate(mut.has('telescope-angle') ? -0.32 : -0.62);
  roundRect(c, -14, -196, 28, 120, 10, '#ffd23e');
  roundRect(c, -19, -208, 38, 26, 8, '#c1272d');
  roundRect(c, -10, -92, 20, 34, 6, '#264653');
  c.restore();
  circle(c, 300, 302, 17, '#264653');
  // Windows (difference: one window dark)
  for (let i = 0; i < 4; i++) {
    const dark = i === 2 && mut.has('dome-window');
    roundRect(c, 186 + i * 62, 344, 38, 48, 16, dark ? '#232c52' : '#ffe66d');
    line(c, 205 + i * 62, 344, 205 + i * 62, 392, '#3d4a7a', 4);
  }
  roundRect(c, 276, 392, 48, 48, 8, '#264653');
  circle(c, 314, 418, 4.6, '#ffd23e');
  // Hanging planets on strings (difference: ring missing / planet colour)
  function hangingPlanet(px, py, r, col, ring) {
    line(c, px, 0, px, py - r, 'rgba(220,225,255,0.5)', 2);
    circle(c, px, py, r, col);
    ellipse(c, px - r * 0.35, py - r * 0.35, r * 0.34, r * 0.2, 'rgba(255,255,255,0.45)');
    if (ring) {
      c.strokeStyle = '#ffd23e'; c.lineWidth = 5;
      c.beginPath(); c.ellipse(px, py, r * 1.65, r * 0.42, -0.28, 0, 7); c.stroke();
    }
  }
  hangingPlanet(96, 196, 27, mut.has('planet-color') ? '#7ee8c7' : '#ff8c42', false);
  hangingPlanet(508, 176, 31, '#c77dff', !mut.has('planet-ring'));
  hangingPlanet(548, 286, 19, '#4da3ff', false);
  // Star chart board (difference: extra constellation star)
  roundRect(c, 28, 292, 104, 112, 9, '#1d2750');
  c.strokeStyle = '#ffd23e'; c.lineWidth = 3.4; c.strokeRect(28, 292, 104, 112);
  label(c, 'PETA BINTANG', 80, 310, 13, '#ffd23e');
  const chartStars = [[48, 344], [70, 330], [92, 348], [108, 332], [84, 372], [58, 384]];
  if (mut.has('chart-star')) chartStars.push([112, 376]);
  c.strokeStyle = 'rgba(160,225,255,0.8)'; c.lineWidth = 2;
  c.beginPath();
  chartStars.forEach(([sx, sy], i) => { if (i === 0) c.moveTo(sx, sy); else c.lineTo(sx, sy); });
  c.stroke();
  for (const [sx, sy] of chartStars) circle(c, sx, sy, 4, '#ffffff');
  // Globe + books right (difference: globe colour / book count)
  circle(c, 492, 368, 30, mut.has('globe-color') ? '#ff9de2' : '#4da3ff');
  ellipse(c, 482, 358, 13, 9, '#37d67a'); ellipse(c, 506, 380, 11, 8, '#37d67a');
  line(c, 492, 398, 492, 416, '#8a5a33', 6); ellipse(c, 492, 420, 26, 6, '#6b4226');
  const books = mut.has('book-stack') ? 2 : 3;
  const bookCols = ['#e63946', '#ffd23e', '#12808a'];
  for (let i = 0; i < books; i++) roundRect(c, 536, 402 - i * 17, 52 - i * 6, 15, 3, bookCols[i]);
  // Ground, path, cat astronomer (difference: cat missing)
  rect(c, 0, 428, 600, 12, '#1d2750');
  triangle(c, 276, 440, 324, 440, 306, 428, '#2b3a6b');
  if (!mut.has('observatory-cat')) sittingCat(c, 168, 414, '#2b2b3a');
  // Flag on dome (difference: flag colour)
  line(c, 300, 174, 300, 140, '#dfe6ff', 3.4);
  triangle(c, 300, 140, 300, 156, 330, 148, mut.has('dome-flag') ? '#37d67a' : '#e63946');
}

const SCENE_PAINTERS = {
  market: drawNightMarketScene,
  harbor: drawHarborScene,
  station: drawStationScene,
  greenhouse: drawGreenhouseScene,
  bakery: drawBakeryScene,
  observatory: drawObservatoryScene,
};
