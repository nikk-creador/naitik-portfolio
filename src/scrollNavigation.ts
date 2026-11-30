export function glideToSection(target: HTMLElement | null, onArrival?: () => void) {
  const start = window.scrollY;
  const margin = target ? Number.parseFloat(getComputedStyle(target).scrollMarginTop) || 0 : 0;
  const requested = target ? start + target.getBoundingClientRect().top - margin : 0;
  const maxScroll = document.documentElement.scrollHeight - document.documentElement.clientHeight;
  const end = Math.max(0, Math.min(requested, maxScroll));
  const distance = end - start;

  if (Math.abs(distance) < 2) {
    window.scrollTo(0, end);
    onArrival?.();
    return;
  }

  const duration = Math.min(1450, 420 + Math.sqrt(Math.abs(distance)) * 14);
  const input = new AbortController();
  let frame: number;
  let startedAt: number | undefined;

  function cancel() {
    window.cancelAnimationFrame(frame);
    input.abort();
  }

  function tick(now: number) {
    startedAt ??= now;
    const progress = Math.min((now - startedAt) / duration, 1);
    const eased = progress * progress * (3 - 2 * progress);
    window.scrollTo(0, start + distance * eased);

    if (progress < 1) {
      frame = window.requestAnimationFrame(tick);
    } else {
      input.abort();
      onArrival?.();
    }
  }

  frame = window.requestAnimationFrame(tick);
  for (const event of ["wheel", "pointerdown", "touchstart", "keydown"]) {
    window.addEventListener(event, cancel, { passive: true, signal: input.signal });
  }
  return cancel;
}
