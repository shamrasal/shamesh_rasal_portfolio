import { portfolio } from "@/data/portfolio";
import { Title } from "@/components/motion/title";
import { DeveloperTerminal } from "@/components/terminal/developer-terminal";

export function Achievements() {
  return (
    <section id="achievements" className="band">
      <Title>Results, study and certificates</Title>
      <div className="results">
        <ul className="panel facts">
          {portfolio.achievements.map((a) => (
            <li key={a.id}>
              <h3>{a.title}</h3>
              <p>{a.description}</p>
              {a.year ? <p className="when">{a.year}</p> : null}
            </li>
          ))}
        </ul>
        <div className="aside">
          {portfolio.education.map((e) => (
            <div className="panel" key={e.id}>
              <h3>{e.degree}</h3>
              <p>{e.institution}</p>
              <p>{[e.period, e.detail].filter(Boolean).join(", ")}</p>
            </div>
          ))}
          <DeveloperTerminal />
        </div>
      </div>
    </section>
  );
}
