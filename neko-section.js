// Load the WebGL scene only when its preview is actually visible.
const preview = document.querySelector('#neko-preview');
const frame = document.querySelector('#neko-frame');
const toggle = document.querySelector('#neko-toggle');
const status = document.querySelector('#neko-status');
const motionPreference = matchMedia('(prefers-reduced-motion: reduce)');

if (preview && frame && toggle && status) {
  let inView = false;
  let pageActive = true;
  let paused = motionPreference.matches;
  let loaded = false;
  let ready = false;
  let failed = false;

  function sendPlayback(active) {
    if (loaded) frame.contentWindow?.postMessage({ type: 'NEKO_PLAYBACK', active }, location.origin);
  }

  function updatePlayback() {
    const active = inView && pageActive && !document.hidden && !paused;
    if (active && !loaded) {
      loaded = true;
      frame.src = frame.dataset.src;
    }
    sendPlayback(active);
    toggle.textContent = getStrings()[paused ? 'neko_play' : 'neko_pause'];
    status.textContent = getStrings()[failed ? 'neko_error' : paused ? 'neko_paused' : !active ? 'neko_offscreen' : ready ? 'neko_live' : 'neko_loading'];
  }

  // Use the preview itself so a partially visible scene can resume immediately.
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting && entry.intersectionRatio > 0;
      updatePlayback();
    }, { threshold: 0 }).observe(preview);
  } else {
    const measure = () => {
      const rect = preview.getBoundingClientRect();
      inView = rect.bottom > 0 && rect.top < innerHeight && rect.right > 0 && rect.left < innerWidth;
      updatePlayback();
    };
    addEventListener('scroll', measure, { passive: true });
    addEventListener('resize', measure);
    measure();
  }
  frame.addEventListener('load', () => sendPlayback(inView && pageActive && !document.hidden && !paused));
  addEventListener('message', (event) => {
    if (event.origin !== location.origin || event.source !== frame.contentWindow) return;
    if (event.data?.type === 'NEKO_READY' || event.data?.type === 'NEKO_ERROR') {
      ready = true;
      failed = event.data.type === 'NEKO_ERROR';
      preview.classList.add('is-ready');
      if (!failed) frame.tabIndex = 0;
      updatePlayback();
    }
  });
  toggle.addEventListener('click', () => {
    paused = !paused;
    updatePlayback();
  });
  motionPreference.addEventListener('change', () => {
    paused = motionPreference.matches;
    updatePlayback();
  });
  document.addEventListener('visibilitychange', updatePlayback);
  addEventListener('pagehide', () => { pageActive = false; updatePlayback(); });
  addEventListener('pageshow', () => { pageActive = true; updatePlayback(); });
  // The main language switch updates the labels without changing playback.
  new MutationObserver(updatePlayback).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  updatePlayback();
}
