export const asset = (p: string) => (process.env.NEXT_PUBLIC_ASSET_BASE ?? "/") + p;
export const reduced = () => typeof window !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches;
export const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

/** Progress of a tall element through the viewport, 0 when its top meets the top, 1 when its bottom meets the bottom. */
export function trackProgress(el: HTMLElement, fn: (p: number) => void) {
  let queued = false;
  const run = () => { queued = false; const r = el.getBoundingClientRect(); fn(clamp(-r.top / Math.max(1, r.height - innerHeight))); };
  const on = () => { if (!queued) { queued = true; requestAnimationFrame(run); } };
  addEventListener("scroll", on, { passive: true }); addEventListener("resize", on); run();
  return () => { removeEventListener("scroll", on); removeEventListener("resize", on); };
}
/** Runs a frame loop only while the element is on screen and the tab is visible. */
export function loopWhileVisible(el: Element, frame: (t: number) => void) {
  let id = 0, on = false;
  const tick = (t: number) => { frame(t); id = requestAnimationFrame(tick); };
  const io = new IntersectionObserver(([e]) => { if (e.isIntersecting && !on) { on = true; id = requestAnimationFrame(tick); } else if (!e.isIntersecting && on) { on = false; cancelAnimationFrame(id); } });
  io.observe(el);
  return () => { io.disconnect(); cancelAnimationFrame(id); };
}
