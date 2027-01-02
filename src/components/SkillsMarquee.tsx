import { useState } from "react";
import { Pause, Play } from "lucide-react";
import { Reveal } from "./StudioElements";

const groups = [
  { title: "Experiência e interface", items: ["UX Research", "UI Design", "Prototipação", "Design Systems"] },
  { title: "Desenvolvimento", items: ["JavaScript", "TypeScript", "React", "Node.js", "Python"] },
  { title: "Soluções inteligentes", items: ["Automação", "Inteligência Artificial"] },
];
const skills = groups.flatMap((g) => g.items);

export default function SkillsMarquee() {
  const [paused, setPaused] = useState(false);
  return (
    <section aria-labelledby="repertorio" className="skills-strip">
      <div className="marquee-viewport" aria-hidden="true">
        <div className="marquee-track" data-paused={paused}>
          {[0, 1].map((copy) => (
            <div key={copy} className="marquee-group">
              {skills.map((skill) => <span key={skill}>{skill}<b>✳</b></span>)}
            </div>
          ))}
        </div>
      </div>
      <div className="editorial-wrap">
        <div className="skills-head">
          <h2 id="repertorio">Repertório em movimento</h2>
          <button type="button" className="marquee-toggle" onClick={() => setPaused(!paused)} aria-pressed={paused}>
            {paused ? <Play size={15} /> : <Pause size={15} />} {paused ? "Retomar faixa" : "Pausar faixa"}
          </button>
        </div>
        <div className="skills-groups">
          {groups.map((g, i) => (
            <Reveal key={g.title} delay={i * 0.08}>
              <h3>{g.title}</h3>
              <ul>{g.items.map((s) => <li key={s}>{s}</li>)}</ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
