"use client";

import { useEffect } from "react";
import { runEdge } from "../lib/edge";

/** The page's backdrop: a light ground and the dark panel behind everything. */
export default function Edge() {
  useEffect(() => {
    const stop = runEdge();
    dispatchEvent(new Event("site:ready")); // the loading screen waits for this
    return stop;
  }, []);
  return (
    <div className="ground" aria-hidden="true">
      <div className="panel" data-panel />
    </div>
  );
}
