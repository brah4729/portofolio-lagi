/**
 * The edge: one vertical line that splits the page into light and dark.
 * Sections declare a resting position with `edgeAt()`. The line holds still
 * while a section is being read, then makes one move when the next section
 * takes over. `holdEdge()` overrides that while a visitor points at a project.
 */
import { onScroll } from "./scroll";
import { Spring, reduced } from "./spring";

let held: number | null = null;
let update: (() => void) | null = null;

export function holdEdge(at: number | null) {
  held = at;
  update?.();
}

// A section takes over once its top rises past TAKE (share of the screen
// height), and gives way only when it sinks below GIVE. The gap between them
// keeps small scrolls back and forth from moving the line.
const TAKE = 0.5;
const GIVE = 0.68;
// After a held section (components/Hold.tsx) the next top starts 40% of a
// screen below the fold. The line moves halfway through that pause.
const HOLD_TAKE = 1.2;
const HOLD_GIVE = 1.32;
const DWELL = 120; // ms a section must stay current, so jumps skip those between
const GLIDE = 0.7; // spring response in seconds; higher = calmer

export function runEdge() {
  const panels = document.querySelectorAll<HTMLElement>("[data-panel]");
  let current: Element | null = null; // the section the line rests for
  let next: Element | null = null;
  let timer: ReturnType<typeof setTimeout> | undefined;

  const find = () => {
    const all = [...document.querySelectorAll<HTMLElement>("[data-edge]")];
    const was = current ? all.indexOf(current as HTMLElement) : -1;
    const holds = matchMedia("(min-width: 900px)").matches && !reduced();
    let now = 0;
    all.forEach((el, i) => {
      const top = el.getBoundingClientRect().top / innerHeight;
      const held = holds && i > 0 && all[i - 1].parentElement!.classList.contains("hold");
      if (top < (i <= was ? (held ? HOLD_GIVE : GIVE) : held ? HOLD_TAKE : TAKE)) now = i;
    });
    return all[now];
  };
  const rest = () => {
    const d = (current as HTMLElement).dataset;
    return Number(matchMedia("(min-width: 900px)").matches ? d.edge : d.edgeSmall);
  };

  current = find();
  const line = new Spring(rest(), (x) => {
    panels.forEach((p) => (p.style.transform = `translate3d(${x}%,0,0)`));
  });
  line.jump(line.x);

  const move = () => {
    if (held !== null) line.to(held, { response: 0.65 });
    else line.to(rest(), { response: GLIDE });
  };
  update = () => {
    const found = find();
    if (found !== next) {
      next = found;
      clearTimeout(timer);
      if (found !== current) {
        timer = setTimeout(() => {
          current = found;
          move();
        }, DWELL);
      }
    }
    move(); // also covers a resize or a hero project being pointed at
  };
  const stop = onScroll(() => update?.());
  return () => {
    stop();
    clearTimeout(timer);
    line.stop();
    update = null;
  };
}
