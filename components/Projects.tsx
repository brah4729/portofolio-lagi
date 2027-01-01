"use client";

import { useEffect, useRef, useState } from "react";
import { CATEGORY_LABEL, PROJECTS, type Category, type Project } from "../lib/content";
import { edgeAt } from "../lib/edge-at";
import type { OpenProject } from "../lib/open-project";
import Hold from "./Hold";
import ProjectSheet from "./ProjectSheet";

type Filter = "all" | Category;
const FILTERS: { key: Filter; label: string }[] = [
  { key: "all", label: "All" },
  { key: "ai-ml", label: "AI / ML" },
  { key: "fullstack", label: "Fullstack" },
  { key: "systems", label: "Systems" },
];

export default function Projects() {
  const [filter, setFilter] = useState<Filter>("all");
  const [sel, setSel] = useState<Project | null>(null);
  const trigger = useRef<HTMLElement | null>(null);

  const shown = PROJECTS.filter((p) => filter === "all" || p.category === filter);

  useEffect(() => {
    const open = (e: Event) => {
      const { id, from } = (e as CustomEvent<OpenProject>).detail;
      trigger.current = from;
      setSel(PROJECTS.find((p) => p.id === id) ?? null);
    };
    addEventListener("open-project", open);
    return () => removeEventListener("open-project", open);
  }, []);

  // Filtering changes which sections exist, so the edge has to measure again.
  useEffect(() => {
    dispatchEvent(new Event("resize"));
  }, [filter]);

  return (
    <section id="projects" aria-labelledby="projects-title">
      <div className="section projects__head ink" {...edgeAt(100, 96)}>
        <h2 id="projects-title">Projects</h2>
        <div className="tabs" role="group" aria-label="Filter projects">
          {FILTERS.map((f) => (
            <button key={f.key} type="button" aria-pressed={filter === f.key} onClick={() => setFilter(f.key)}>
              {f.label}
            </button>
          ))}
        </div>
        <p className="sr-only" role="status">
          Showing {shown.length} {shown.length === 1 ? "project" : "projects"}
        </p>
      </div>

      {shown.map((p, i) => (
        <Hold key={p.id}>
          <article className={`project bay ink${i % 2 ? " project--flip" : ""}`} {...edgeAt(i % 2 ? 40 : 60, i % 2 ? 96 : 4)}>
            <div className="side project__name">
              <h3>
                <button
                  type="button"
                  aria-haspopup="dialog"
                  onClick={(e) => {
                    trigger.current = e.currentTarget;
                    setSel(p);
                  }}
                >
                  {p.title}
                </button>
              </h3>
              <p>
                {CATEGORY_LABEL[p.category]}, {p.status.toLowerCase()}
              </p>
            </div>
            <div className="side project__info">
              <p>{p.description}</p>
              <p className="project__stack">{p.stack.join(", ")}</p>
              <span className="project__more" aria-hidden="true">
                View details
              </span>
            </div>
          </article>
        </Hold>
      ))}

      {sel && (
        <ProjectSheet
          project={sel}
          onClose={() => {
            setSel(null);
            trigger.current?.focus({ preventScroll: true });
          }}
        />
      )}
    </section>
  );
}
