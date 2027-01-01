import { EXPERIENCE } from "../lib/content";
import { edgeAt } from "../lib/edge-at";
import Hold from "./Hold";

/**
 * The edge itself is the timeline here: dates sit in the light, roles in the
 * dark. Entries are native <details name="exp"> (keyboard, no-JS, one open).
 */
export default function Experience() {
  return (
    <Hold id="experience">
      <section className="section exp ink" aria-labelledby="experience-title" {...edgeAt(32, 4)}>
        <div className="bay">
          <h2 id="experience-title" className="exp__title">
            Experience
          </h2>
        </div>
        <ol>
          {EXPERIENCE.map((e, i) => (
            <li key={e.role + e.org}>
              <details name="exp" open={i === 0}>
                <summary>
                  <span className="bay">
                    <span className="side exp__period">{e.period}</span>
                    <span className="side exp__head">
                      <h3>{e.role}</h3>
                      <span>{e.org}</span>
                      <svg className="exp__mark" viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true">
                        <path d="M3 12h18" />
                        <path className="exp__bar" d="M12 3v18" />
                      </svg>
                    </span>
                  </span>
                </summary>
                <div className="exp__body">
                  <p>{e.body}</p>
                  <p>{e.tag}</p>
                </div>
              </details>
            </li>
          ))}
        </ol>
      </section>
    </Hold>
  );
}
