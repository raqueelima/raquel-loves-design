import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const skills = [
  { name: "Pesquisa UX", emoji: "🔍" },
  { name: "Wireframing", emoji: "✏️" },
  { name: "Prototipação", emoji: "🧩" },
  { name: "Design de UI", emoji: "🎨" },
  { name: "Figma", emoji: "💜" },
  { name: "Design Systems", emoji: "📐" },
  { name: "HTML & CSS", emoji: "🌐" },
];

const SkillsSection = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="skills" className="py-24 gradient-lilac-pink">
      <div className="container mx-auto px-6">
        <div
          ref={ref}
          className={`text-center mb-14 scroll-hidden ${isVisible ? "scroll-visible" : ""}`}
        >
          <p className="font-body text-sm tracking-[0.2em] uppercase text-accent mb-3">Habilidades</p>
          <h2 className="font-display text-3xl md:text-4xl font-bold">
            O que eu faço de melhor
          </h2>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5 max-w-4xl mx-auto">
          {skills.map((skill, i) => (
            <div
              key={skill.name}
              className={`bg-background/80 backdrop-blur-sm rounded-2xl p-6 text-center shadow-sm card-hover border border-border/50 scroll-hidden-card ${isVisible ? "scroll-visible-card" : ""}`}
              style={{ transitionDelay: isVisible ? `${i * 80}ms` : "0ms" }}
            >
              <span className="text-2xl mb-3 block">{skill.emoji}</span>
              <p className="font-body text-sm font-medium text-foreground">{skill.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
