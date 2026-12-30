// Animate intentional jumps only. Native wheel, keyboard and touch input always wins.
export function scrollToSection(target) {
  const start = window.scrollY;
  const padding = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
  const limit = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
  const destination = Math.min(limit, Math.max(0, start + target.getBoundingClientRect().top - padding));
  const distance = destination - start;
  const scroll = top => window.scrollTo({ top, behavior: 'instant' });
  if (Math.abs(distance) < 4 || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    scroll(destination);
    return () => {};
  }

  const duration = Math.min(1750, 650 + Math.sqrt(Math.abs(distance)) * 13);
  const controller = new AbortController();
  const began = performance.now();
  let frame;
  function cancel() {
    cancelAnimationFrame(frame);
    controller.abort();
  }
  for (const event of ['wheel', 'touchstart', 'pointerdown', 'keydown', 'resize']) {
    window.addEventListener(event, cancel, { passive: true, signal: controller.signal });
  }
  function step(now) {
    const t = Math.max(0, Math.min(1, (now - began) / duration));
    scroll(start + distance * (1 - Math.cos(Math.PI * t)) / 2);
    if (t < 1) frame = requestAnimationFrame(step);
    else cancel();
  }
  frame = requestAnimationFrame(step);
  return cancel;
}
