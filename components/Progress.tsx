"use client";

import { useEffect, useRef } from "react";
import { onScroll } from "../lib/scroll";
import { smoothWheel } from "../lib/smooth-wheel";

/** Replaces the page scrollbar: a line along the top that fills from the left. */
export default function Progress() {
  const bar = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const offScroll = onScroll(() => {
      const room = document.documentElement.scrollHeight - innerHeight;
      bar.current!.style.transform = `scaleX(${room > 0 ? Math.min(1, Math.max(0, scrollY / room)) : 0})`;
    });
    const offWheel = smoothWheel();
    return () => {
      offScroll();
      offWheel();
    };
  }, []);
  return (
    <div className="progress ink" aria-hidden="true">
      <div ref={bar} />
    </div>
  );
}
