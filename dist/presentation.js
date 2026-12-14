'use strict';
// Keep the three columns at presentation size on notebooks. Long-form research
// and its images live outside the fitted canvas and retain normal reading sizes.
(() => {
  const canvas = document.querySelector('.presentation-canvas');
  const root = document.documentElement;
  const fullscreen = document.querySelector('#fullscreen-toggle');
  let frame;
  function fit() {
    const desktop = innerWidth >= 1000;
    root.classList.toggle('presentation',desktop);
    if (desktop) {
      const scale = Math.floor(Math.min(1,innerWidth/1280,(innerHeight-2)/816)*1000)/1000;
      const h = Math.floor((innerHeight-2)/scale);
      canvas.style.setProperty('--slide-height',h+'px');
      canvas.style.zoom = String(scale);
      canvas.classList.toggle('compact',h < 868);
    } else {
      canvas.style.removeProperty('zoom');
      canvas.style.removeProperty('--slide-height');
      canvas.classList.remove('compact');
    }
    scheduleWires();
  }
  function requestFit() {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(fit);
  }
  window.addEventListener('resize',requestFit);
  document.fonts.ready.then(requestFit);
  document.addEventListener('fullscreenchange',()=>{
    const active = !!document.fullscreenElement;
    fullscreen.setAttribute('aria-pressed',active);
    fullscreen.title = active ? '退出全屏' : '全屏演示';
    fullscreen.setAttribute('aria-label',fullscreen.title);
    fullscreen.innerHTML = icon(active ? 'collapse' : 'expand');
    requestFit();
  });
  fullscreen.hidden = !document.fullscreenEnabled;
  fullscreen.addEventListener('click', async ()=>{
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await root.requestFullscreen();
    } catch { toast('可以使用浏览器的全屏功能进行演示'); }
  });
  fit();
})();
