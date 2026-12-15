// Pasar Malam Twins — campaign progress, stars, and extra modes.
'use strict';

const PROGRESS_KEY = 'pasar-malam-twins-progress-v1';

function loadCampaignProgress() {
  try {
    const raw = localStorage.getItem(PROGRESS_KEY);
    if (raw) return JSON.parse(raw);
  } catch (e) { /* storage unavailable: play session-only */ }
  return { unlocked: 1, stars: {}, bestBlitz: 0 };
}
function saveCampaignProgress(progress) {
  try { localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress)); } catch (e) { /* ignore */ }
}
function awardStars(timeLeft, totalTime, hintsUsed, wrongClicks) {
  const ratio = totalTime > 0 ? timeLeft / totalTime : 1;
  if (ratio > 0.45 && hintsUsed === 0 && wrongClicks <= 1) return 3;
  if (ratio > 0.2 && hintsUsed <= 1) return 2;
  return 1;
}
function recordLevelClear(progress, levelIndex, stars) {
  const prev = progress.stars[levelIndex] || 0;
  progress.stars[levelIndex] = Math.max(prev, stars);
  progress.unlocked = Math.max(progress.unlocked, Math.min(LEVELS.length, levelIndex + 2));
  saveCampaignProgress(progress);
}
function startBlitzMode() { startMode('blitz', Math.floor(Math.random() * 6)); }
function startZenMode() { startMode('zen', 0); }
