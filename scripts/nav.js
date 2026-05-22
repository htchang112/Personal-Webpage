// nav.js — page-fade transition between index.html and reading.html.
// Mounts a fixed dark overlay on load that fades OUT (page reveal), and
// exposes window.__navigate(url) which fades the overlay back IN before
// jumping to the destination. Both pages load this script.

(function () {
  const FADE_MS = 320;

  function mountOverlay() {
    const el = document.createElement('div');
    el.id = '__page-fade';
    Object.assign(el.style, {
      position:'fixed', inset:'0', zIndex:'9999',
      background:'#040810',
      opacity:'1',
      pointerEvents:'none',
      transition:`opacity ${FADE_MS}ms ease-out`,
    });
    document.body.appendChild(el);
    return el;
  }

  function setup() {
    const overlay = mountOverlay();
    // double-rAF so the browser commits opacity:1 before transitioning to 0
    requestAnimationFrame(() => requestAnimationFrame(() => {
      overlay.style.opacity = '0';
    }));

    window.__navigate = function (url) {
      overlay.style.opacity = '1';
      setTimeout(() => { window.location.href = url; }, FADE_MS + 10);
    };

    // also re-fade-in if user uses browser back/forward (pageshow restores state)
    window.addEventListener('pageshow', (e) => {
      if (e.persisted) {
        overlay.style.opacity = '0';
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', setup);
  } else {
    setup();
  }
})();
