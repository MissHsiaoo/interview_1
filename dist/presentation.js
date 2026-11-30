'use strict';
// Fit the compact workflow as one slide. Dialogs stay outside this canvas so
// research figures and long-form reading keep their normal size.
(() => {
 const canvas = document.querySelector('.presentation-canvas');
 const root = document.documentElement;
 const fullscreen = document.querySelector('#fullscreen-toggle');
 let frame;
 function fit() {
  const desktop = window.innerWidth >= 1000;
  root.classList.toggle('presentation', desktop);
  if (!desktop) {
   canvas.style.removeProperty('width');
   canvas.style.removeProperty('zoom');
   return;
  }
  const width = Math.max(1360, Math.min(1680, window.innerWidth));
  canvas.style.width = width + 'px';
  const scale = Math.min(1, window.innerWidth / width, (window.innerHeight - 2) / canvas.offsetHeight);
  canvas.style.zoom = String(Math.floor(scale * 1000) / 1000);
 }
 function schedule() { cancelAnimationFrame(frame); frame = requestAnimationFrame(fit); }
 new ResizeObserver(schedule).observe(canvas);
 window.addEventListener('resize', schedule);
 document.fonts.ready.then(schedule);
 document.addEventListener('fullscreenchange', () => {
  const active = !!document.fullscreenElement;
  fullscreen.setAttribute('aria-pressed', String(active));
  fullscreen.setAttribute('aria-label', active ? '退出全屏' : '全屏演示');
  fullscreen.title = active ? '退出全屏' : '全屏演示';
  schedule();
 });
 fullscreen.hidden = !document.fullscreenEnabled;
 fullscreen.addEventListener('click', async () => {
  try {
   if (document.fullscreenElement) await document.exitFullscreen();
   else await root.requestFullscreen();
  } catch { toast('可以使用浏览器的全屏功能进行演示'); }
 });
 fit();
})();
