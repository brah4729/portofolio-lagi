"use client";

import { useEffect, useRef } from "react";

/**
 * Keeps a section still for a short stretch of scrolling once its end is
 * reached. The edge moves to the next section's position during that pause.
 * The child must carry `.ink` itself: it becomes sticky, and the blend would
 * stop at any sticky ancestor. Styles are under "hold" in globals.css.
 *
 * `id` belongs here and not on the child, because the place of a sticky
 * element depends on the scroll position and links would land in the wrong spot.
 */
export default function Hold({ id, children }: { id?: string; children: React.ReactNode }) {
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = box.current!;
    const child = el.firstElementChild as HTMLElement;
    const ro = new ResizeObserver(() => el.style.setProperty("--h", `${child.offsetHeight}px`));
    ro.observe(child);
    return () => ro.disconnect();
  }, []);
  return (
    <div ref={box} id={id} className="hold">
      {children}
    </div>
  );
}
