import { ABOUT, STATUS } from "../lib/content";
import { edgeAt } from "../lib/edge-at";
import Hold from "./Hold";

export default function About() {
  return (
    <Hold id="about">
      <section className="section bay ink" aria-labelledby="about-title" {...edgeAt(42, 4)}>
        <div className="side">
          <h2 id="about-title">About me</h2>
          <dl className="status">
            {STATUS.map((s) => (
              <div key={s.k}>
                <dt>{s.k}</dt>
                <dd>{s.v}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="side prose">
          {ABOUT.map((p, i) => (
            <p key={i} className={i === 0 ? "lead" : undefined}>
              {p}
            </p>
          ))}
        </div>
      </section>
    </Hold>
  );
}
