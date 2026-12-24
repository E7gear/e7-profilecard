'use strict';
// Runs before the page paints so night mode never flashes light. Saved choice wins, otherwise the system setting.
(function () {
  let t = null;
  try { t = localStorage.getItem('e7pc-theme'); } catch { /* storage blocked */ }
  if (t !== 'dark' && t !== 'light') t = window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  document.documentElement.dataset.theme = t;
  const d = new Date();
  if (d.getMonth() === 11 && d.getDate() >= 20) document.documentElement.dataset.season = 'xmas'; // 20-31 December: xmas.css / xmas.js
})();
