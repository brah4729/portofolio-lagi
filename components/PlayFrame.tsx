"use client";

import { useEffect, useRef, useState } from "react";
import { reduced } from "../lib/spring";

/**
 * A live project running inside the details sheet. Nothing loads from the
 * other site until the visitor presses the button.
 */
export default function PlayFrame({ title, src, note }: { title: string; src: string; note: string }) {
  const [on, setOn] = useState(false);
  const [ready, setReady] = useState(false);
  const frame = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    if (!on) return;
    const el = frame.current!;
    el.closest(".sheet")?.querySelector("video")?.pause();
    el.focus({ preventScroll: true });
    el.scrollIntoView({ block: "center", behavior: reduced() ? "auto" : "smooth" });
  }, [on]);

  return (
    <div className="play">
      <p>{note}</p>
      {on ? (
        <div className="play__box">
          {!ready && <p role="status">Loading {title}</p>}
          <iframe ref={frame} src={src} title={`Play ${title}`} allow="fullscreen; clipboard-write; screen-wake-lock" onLoad={() => setReady(true)} />
        </div>
      ) : (
        <button type="button" className="btn sheet__term" onClick={() => setOn(true)}>
          Play {title} here
        </button>
      )}
    </div>
  );
}
