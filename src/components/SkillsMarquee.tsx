const skills = ["UX Research", "UI Design", "Python", "JavaScript", "TypeScript", "React", "Node.js", "Automação", "Inteligência Artificial", "Prototipação", "Design Systems"];
export default function SkillsMarquee() {
  return <section aria-label="Tecnologias e habilidades" className="skills-strip"><div className="skills-label">REPERTÓRIO EM MOVIMENTO <span aria-hidden="true">↗</span></div><div className="marquee-viewport"><div className="marquee-track">{[0,1].map(copy=><div key={copy} className="marquee-group" aria-hidden={copy===1 ? true:undefined}>{skills.map(skill=><span key={skill}>{skill}<span className="text-accent" aria-hidden="true">✳</span></span>)}</div>)}</div></div></section>;
}
