import { PROJECTS, SKILLS } from "../lib/content";
import { edgeAt } from "../lib/edge-at";
import Hold from "./Hold";

/** Which projects use a skill, derived from the stack tags already in the content. */
const usedIn = (tags?: string[]) =>
  tags ? PROJECTS.filter((p) => p.stack.some((s) => tags.includes(s))).map((p) => p.title) : [];

export default function Skills() {
  return (
    <Hold id="skills">
      <section className="section skills ink" aria-labelledby="skills-title" {...edgeAt(100, 96)}>
        <div className="skills__head">
          <h2 id="skills-title">Skills</h2>
          <p>Underlined skills show which projects use them. Hover, focus or tap.</p>
        </div>
        {SKILLS.map((g) => (
          <div className="skills__group" key={g.title}>
            <h3>{g.title}</h3>
            <ul>
              {g.skills.map((s) => {
                const used = usedIn(s.tags);
                const id = `tip-${s.name.replace(/\W/g, "")}`;
                return (
                  <li
                    key={s.name}
                    className="skill"
                    tabIndex={used.length ? 0 : undefined}
                    aria-describedby={used.length ? id : undefined}
                    data-used={used.length || undefined}
                  >
                    {s.name}
                    {used.length > 0 && (
                      <span className="skill__tip" id={id} role="tooltip">
                        Used in {used.join(", ")}
                      </span>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </section>
    </Hold>
  );
}
