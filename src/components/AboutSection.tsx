import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const skills = [
  "Pesquisa UX", "Wireframing", "Prototipação", "UI Design",
  "Figma", "Design Systems", "HTML & CSS", "Acessibilidade",
];

const AboutSection = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="about" className="relative py-32 md:py-40 overflow-hidden">
      <div ref={ref} className="max-w-editorial mx-auto px-6 md:px-16">
        {/* Section header */}
        <div className={`flex items-baseline gap-6 mb-16 md:mb-24 scroll-hidden ${isVisible ? "scroll-visible" : ""}`}>
          <span className="font-mono text-xs uppercase tracking-[0.25em] text-accent">(01)</span>
          <span className="label-eyebrow">Sobre</span>
          <div className="flex-1 h-px bg-border" />
        </div>

        {/* Asymmetric grid */}
        <div className="grid md:grid-cols-12 gap-8 md:gap-12">
          <div className={`md:col-span-5 md:sticky md:top-32 md:self-start scroll-hidden ${isVisible ? "scroll-visible" : ""}`}>
            <h2 className="display-tight text-4xl md:text-5xl lg:text-6xl mb-6">
              Design com<br />
              <span className="display-italic gradient-text">propósito</span> &<br />
              precisão.
            </h2>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
              Feira de Santana — Bahia, BR
            </p>
          </div>

          <div className={`md:col-span-6 md:col-start-7 space-y-8 scroll-hidden ${isVisible ? "scroll-visible" : ""}`} style={{ transitionDelay: isVisible ? "200ms" : "0ms" }}>
            <p className="font-body text-lg md:text-xl leading-relaxed text-foreground/80">
              Sou estudante de <span className="display-italic text-foreground">Sistemas de Informação</span> e UX/UI Designer em formação, apaixonada por criar interfaces intuitivas, acessíveis e visualmente agradáveis.
            </p>
            <p className="font-body text-base md:text-lg leading-relaxed text-muted-foreground">
              Transformo ideias em experiências digitais funcionais e bem estruturadas, sempre priorizando usabilidade, clareza e estética. Acredito que um bom design é invisível — ele guia, conforta e encanta sem precisar gritar.
            </p>

            {/* Stats row */}
            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-border">
              <div>
                <div className="font-display text-3xl md:text-4xl mb-1">+15</div>
                <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">Projetos<br />estudados</div>
              </div>
              <div>
                <div className="font-display text-3xl md:text-4xl mb-1">100<span className="text-accent">%</span></div>
                <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">Foco em<br />usabilidade</div>
              </div>
              <div>
                <div className="font-display text-3xl md:text-4xl mb-1 display-italic gradient-text">∞</div>
                <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">Curiosidade<br />ativa</div>
              </div>
            </div>

            {/* Skills tags */}
            <div className="pt-4">
              <p className="label-eyebrow mb-4">Ferramentas & Skills</p>
              <div className="flex flex-wrap gap-2">
                {skills.map((s) => (
                  <span
                    key={s}
                    className="px-3 py-1.5 rounded-full border border-border text-sm font-body text-foreground/80 hover:border-accent hover:text-accent transition-colors duration-300"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
