import { EMAIL, LINKS } from "../lib/content";
import { edgeAt } from "../lib/edge-at";
import CopyEmail from "./CopyEmail";
import Icon from "./Icon";

const ROWS = [
  ["GitHub", LINKS.github],
  ["LinkedIn", LINKS.linkedin],
] as const;

export default function Contact() {
  return (
    <section id="contact" className="section contact ink" aria-labelledby="contact-title" {...edgeAt(55.5, 80)}>
      <h2 id="contact-title" className="contact__title">
        Let&apos;s talk
      </h2>
      <div className="bay">
        <div className="side contact__main">
          <p className="lead">
            I&apos;m open to project collaborations, internship opportunities, and just talking shop about kernels, ML pipelines, or competitive programming. Hit me up.
          </p>
          <div className="contact__cta">
            <a className="btn" href={`mailto:${EMAIL}`}>
              Send an email
            </a>
            <CopyEmail />
          </div>
        </div>
        <ul className="side contact__links">
          <li>
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
          </li>
          {ROWS.map(([k, href]) => (
            <li key={k}>
              <a href={href} target="_blank" rel="noreferrer">
                {k} <Icon name="out" />
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
