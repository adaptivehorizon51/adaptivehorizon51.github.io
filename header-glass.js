import { createGlass, engine } from './vendor/liquidglass/liquid-glass.js';

const header = document.querySelector('.nav-wrap');
const surface = header?.querySelector('.header-glass');
const reducedTransparency = matchMedia('(prefers-reduced-transparency: reduce)');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const finePointer = matchMedia('(pointer: fine)');
let glass;
let frame = 0;
let point;

function updateGlass() {
  glass?.destroy();
  glass = null;
  if (!surface || reducedTransparency.matches) return;
  if (engine === 'blink') {
    glass = createGlass(surface, {
      mode: 'backdrop', fit: true, refraction: 20, bezel: .55,
      curvature: 3, ior: 1.5, chroma: 0, blur: 0,
      specular: .55, specularWidth: 2, lightAngle: -120, mapScale: .75
    });
  }
}

function paintLight() {
  frame = 0;
  if (!point || !header) return;
  header.style.setProperty('--header-light-x', `${point.x}%`);
  header.style.setProperty('--header-light-y', `${point.y}%`);
}

header?.addEventListener('pointermove', (event) => {
  if (event.pointerType !== 'mouse' || !finePointer.matches || reducedMotion.matches) return;
  const rect = header.getBoundingClientRect();
  point = {
    x: Math.max(0, Math.min(100, (event.clientX - rect.left) / rect.width * 100)),
    y: Math.max(0, Math.min(100, (event.clientY - rect.top) / rect.height * 100))
  };
  if (!frame) frame = requestAnimationFrame(paintLight);
}, { passive: true });

header?.addEventListener('pointerleave', () => {
  if (frame) cancelAnimationFrame(frame);
  frame = 0;
  point = null;
  header.style.removeProperty('--header-light-x');
  header.style.removeProperty('--header-light-y');
});

reducedTransparency.addEventListener?.('change', updateGlass);
updateGlass();
