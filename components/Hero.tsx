"use client";

import { useState } from "react";
import { CATEGORY_LABEL, HERO, PROJECTS } from "../lib/content";
import { holdEdge } from "../lib/edge";
import { edgeAt } from "../lib/edge-at";
import { openProject } from "../lib/open-project";
import Hold from "./Hold";

export default function Hero() {
  const [on, setOn] = useState<number | null>(null);
  const hot = on === null ? null : PROJECTS[on];

  const point = (i: number | null) => {
    setOn(i);
    holdEdge(i === null ? null : 2);
  };

  return (
    <Hold id="top">
      <section className="hero ink" aria-label="Introduction" {...edgeAt(55.5, 80)} data-hot={hot ? "" : undefined}>
        <div className="hero__name">
          <h1>
            Dhiren <span>Gilson</span>
          </h1>
          {hot && (
            <p className="hero__work" key={hot.id} aria-hidden="true">
              {hot.title}
            </p>
          )}
        </div>

        <div className="hero__foot">
          <div className="hero__pitch">
            <div className="hero__swap">
              <p className="hero__lead">{HERO.lead}</p>
              {hot && (
                <p className="hero__note" key={hot.id} aria-hidden="true">
                  {CATEGORY_LABEL[hot.category]}, {hot.status.toLowerCase()}.
                  <br />
                  {hot.stack.join(", ")}
                </p>
              )}
            </div>
            <a className="btn" href="#contact">
              Get in touch
            </a>
          </div>

          <ul className="hero__list" aria-label="Projects" onPointerLeave={() => point(null)}>
            {PROJECTS.map((p, i) => (
              <li key={p.id}>
                <button
                  type="button"
                  aria-haspopup="dialog"
                  data-on={on === i || undefined}
                  onPointerEnter={(e) => e.pointerType === "mouse" && point(i)}
                  onFocus={(e) => e.currentTarget.matches(":focus-visible") && point(i)}
                  onBlur={() => point(null)}
                  onClick={(e) => openProject(p.id, e.currentTarget)}
                >
                  {p.title}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </Hold>
  );
}
