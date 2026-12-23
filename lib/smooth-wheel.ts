/**
 * Eases mouse-wheel scrolling and caps its speed, so the edge has time to
 * travel between sections. Touch, keyboard and links keep the browser's own
 * scrolling. Off when reduced motion is on.
 */
import { reduced } from "./spring";

const MAX_SPEED = 1.3; // screen heights per second
const MAX_LEAD = 0.7; // screen heights a fast spin may queue up, so it stops soon
const GLIDE = 0.18; // seconds to close most of the distance; higher = softer

/** Is there an inner area under the pointer that can still scroll this way? */
function innerScroll(from: EventTarget | null, dy: number) {
  for (let el = from as Element | null; el && el !== document.body; el = el.parentElement) {
    if (el.scrollHeight <= el.clientHeight + 1 || !/auto|scroll/.test(getComputedStyle(el).overflowY)) continue;
    if (dy < 0 ? el.scrollTop > 0 : el.scrollTop + el.clientHeight < el.scrollHeight - 1) return true;
  }
  return false;
}

export function smoothWheel() {
  let raf = 0;
  let last = 0;
  let y = 0; // where the glide is
  let v = 0;
  let target = 0;

  const stop = () => {
    cancelAnimationFrame(raf);
    raf = 0;
    v = 0;
  };

  const tick = (now: number) => {
    // something else moved the page: let it win
    if (Math.abs(scrollY - y) > 2) return stop();
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    const max = innerHeight * MAX_SPEED;
    const want = Math.max(-max, Math.min(max, (target - y) / GLIDE));
    v += (want - v) * (1 - Math.exp(-dt / 0.045));
    y += v * dt;
    if (Math.abs(target - y) < 0.5 && Math.abs(v) < 20) {
      scrollTo({ top: target, behavior: "instant" });
      return stop();
    }
    scrollTo({ top: y, behavior: "instant" });
    raf = requestAnimationFrame(tick);
  };

  const wheel = (e: WheelEvent) => {
    if (e.defaultPrevented || e.ctrlKey || e.shiftKey || reduced()) return;
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
    if (document.querySelector("dialog[open]") || innerScroll(e.target, e.deltaY)) return;
    e.preventDefault();
    if (document.documentElement.dataset.loading) return; // nothing to see yet

    const unit = e.deltaMode === 1 ? 33 : e.deltaMode === 2 ? innerHeight : 1;
    const d = e.deltaY * unit;
    if (!raf) {
      y = target = scrollY;
      last = performance.now();
      raf = requestAnimationFrame(tick);
    }
    if (d * (target - y) < 0) target = y; // turning round answers at once
    const lead = innerHeight * MAX_LEAD;
    const end = document.documentElement.scrollHeight - innerHeight;
    target = Math.max(0, Math.min(end, y + Math.max(-lead, Math.min(lead, target + d - y))));
  };

  // a press or a key may start the browser's own scrolling: get out of its way
  addEventListener("wheel", wheel, { passive: false });
  addEventListener("pointerdown", stop);
  addEventListener("keydown", stop);
  return () => {
    removeEventListener("wheel", wheel);
    removeEventListener("pointerdown", stop);
    removeEventListener("keydown", stop);
    stop();
  };
}
