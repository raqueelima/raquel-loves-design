const marqueeWords = [
  "UX Research", "UI Design", "Figma", "Prototipação", "Design Systems",
  "Wireframes", "Acessibilidade", "Mobile First", "Microinterações", "Tipografia",
];

const SkillsSection = () => {
  return (
    <section id="skills" className="py-12 border-y border-border/60 overflow-hidden bg-muted/30">
      <div className="flex whitespace-nowrap animate-marquee">
        {[...marqueeWords, ...marqueeWords].map((word, i) => (
          <div key={i} className="flex items-center gap-8 px-8 shrink-0">
            <span className="font-display text-3xl md:text-5xl font-light text-foreground/80">
              {word}
            </span>
            <span className="text-accent text-2xl md:text-3xl display-italic">✦</span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default SkillsSection;
