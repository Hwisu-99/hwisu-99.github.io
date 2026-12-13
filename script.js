'use strict';
const root = document.documentElement;
const toggle = document.getElementById('theme-toggle');
function syncTheme() {
  const dark = root.dataset.theme === 'dark';
  document.getElementById('theme-icon').textContent = dark ? '☀' : '☾';
  document.getElementById('theme-label').textContent = dark ? 'Light' : 'Dark';
  toggle.setAttribute('aria-label', `Switch to ${dark ? 'light' : 'dark'} theme`);
}
toggle.addEventListener('click', () => {
  root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  try { localStorage.setItem('hwisu-theme', root.dataset.theme); } catch (e) { /* Theme still works without storage. */ }
  syncTheme();
});
syncTheme();
// Decorative, deterministic point cloud on the three visible cube faces.
const cloud = document.getElementById('point-cloud');
if (cloud) for (let face = 0; face < 3; face++) {
  for (let i = 1; i < 8; i++) for (let j = 1; j < 8; j++) {
    if ((i * 7 + j * 3 + face) % 5 === 0) continue;
    const u = i / 8, v = j / 8;
    const p = face === 0 ? [70 + 95*u + 77*v,65 - 45*u + 45*v] : face === 1 ? [70 + 77*u,65 + 45*u + 95*v] : [147 + 95*u,110 - 45*u + 95*v];
    const c = document.createElementNS('http://www.w3.org/2000/svg','circle');
    c.setAttribute('cx',p[0]); c.setAttribute('cy',p[1]); c.setAttribute('r',1.1); c.setAttribute('opacity',.25 + ((i+j)%4)*.15); cloud.append(c);
  }
}
