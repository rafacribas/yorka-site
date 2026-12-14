const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const parallaxElements = [...document.querySelectorAll('.drawing, .interlude p')];
let lenis;
let frame;

function updateParallax() {
  frame = null;
  for (const element of parallaxElements) {
    const bounds = element.parentElement.getBoundingClientRect();
    const isText = element.matches('.interlude p');
    const limit = bounds.width * (isText ? 0.25 : 0.15);
    const strength = isText ? 0.65 : 0.35;
    const offset = Math.max(-limit, Math.min(limit, (innerHeight / 2 - bounds.top - bounds.height / 2) * strength));
    element.style.transform = `translateY(${offset}px)`;
  }
}

function requestUpdate() {
  if (!reducedMotion.matches && !frame) frame = requestAnimationFrame(updateParallax);
}

function setupMotion() {
  lenis?.destroy();
  if (frame) cancelAnimationFrame(frame);
  frame = null;
  parallaxElements.forEach(element => { element.style.transform = ''; });
  if (reducedMotion.matches) return;
  lenis = window.Lenis ? new Lenis({
    autoRaf: true,
    duration: 1.5,
    easing: t => Math.min(1, 1.001 - 2 ** (-10 * t)),
    wheelMultiplier: 0.7,
  }) : null;
  requestUpdate();
}

addEventListener('scroll', requestUpdate, { passive: true });
addEventListener('resize', requestUpdate);
reducedMotion.addEventListener('change', setupMotion);
setupMotion();
