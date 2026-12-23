"use client";

import { useEffect, useState } from "react";
import { NAV } from "../lib/content";
import Icon from "./Icon";
import Progress from "./Progress";

export default function Nav() {
  const [active, setActive] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const [swapped, setSwapped] = useState(false);

  // scroll-spy: the section crossing the 40% line is "current"
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id === "top" ? null : e.target.id);
      },
      { rootMargin: "-40% 0px -59% 0px" },
    );
    ["top", ...NAV.map((n) => n.id)].forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    setSwapped(document.documentElement.dataset.theme === "dark");
  }, []);

  useEffect(() => {
    if (!open) return;
    const k = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    addEventListener("keydown", k);
    return () => removeEventListener("keydown", k);
  }, [open]);

  const swap = () => {
    const next = swapped ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {}
    setSwapped(!swapped);
  };

  return (
    <header className="nav" data-open={open}>
      {/* its own slice of the backdrop, so page text disappears under the bar */}
      <div className="nav__ground" aria-hidden="true">
        <div className="panel" data-panel />
      </div>
      <Progress />

      <a href="#top" className="nav__logo ink" aria-label="Dhiren, back to top" onClick={() => setOpen(false)}>
        Dhiren
      </a>

      <nav aria-label="Primary" className="nav__links">
        <ul id="nav-list">
          {NAV.map(({ id, label }) => (
            <li key={id}>
              <a href={`#${id}`} aria-current={active === id ? "true" : undefined} onClick={() => setOpen(false)}>
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="nav__tools ink">
        <button type="button" className="icon-btn" onClick={swap} aria-pressed={swapped} aria-label="Swap light and dark">
          <Icon name="swap" />
        </button>
        <button type="button" className="nav__menu" aria-expanded={open} aria-controls="nav-list" onClick={() => setOpen((o) => !o)}>
          {open ? "Close" : "Menu"}
        </button>
      </div>
    </header>
  );
}
