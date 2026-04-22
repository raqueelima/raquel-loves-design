import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const steps = [
  { num: "01", title: "Pesquisa", desc: "Entender o problema, o contexto e os usuários por trás dele." },
  { num: "02", title: "Wireframes", desc: "Esboçar estrutura, fluxos e hierarquia da informação." },
  { num: "03", title: "UI Design", desc: "Construir a interface visual com identidade e clareza." },
  { num: "04", title: "Prototipação", desc: "Dar vida ao design com interatividade e movimento." },
  { num: "05", title: "Testes", desc: "Validar com usuários reais e iterar com base em dados." },
];

const DesignProcessSection = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="process" className="relative py-32 md:py-40 bg-foreground text-background overflow-hidden">
      <div className="absolute inset-0 noise-bg opacity-30 pointer-events-none" />

      <div ref={ref} className="max-w-editorial mx-auto px-6 md:px-16 relative z-10">
        {/* Header */}
        <div className={`flex items-baseline gap-6 mb-16 md:mb-24 scroll-hidden ${isVisible ? "scroll-visible" : ""}`}>
          <span className="font-mono text-xs uppercase tracking-[0.25em] text-pink">(04)</span>
          <span className="font-mono text-xs uppercase tracking-[0.25em] text-background/50">Processo</span>
          <div className="flex-1 h-px bg-background/20" />
        </div>

        <div className={`max-w-3xl mb-20 md:mb-28 scroll-hidden ${isVisible ? "scroll-visible" : ""}`} style={{ transitionDelay: isVisible ? "150ms" : "0ms" }}>
          <h2 className="display-tight text-4xl md:text-5xl lg:text-7xl">
            Cinco etapas para um<br />
            <span className="display-italic gradient-text">design memorável</span>.
          </h2>
        </div>

        {/* Numbered list */}
        <div>
          {steps.map((step, i) => (
            <div
              key={step.num}
              className={`group grid md:grid-cols-12 gap-6 py-10 md:py-12 border-t border-background/15 last:border-b scroll-hidden-card ${isVisible ? "scroll-visible-card" : ""}`}
              style={{ transitionDelay: isVisible ? `${i * 120}ms` : "0ms" }}
            >
              <div className="md:col-span-2 font-mono text-xs uppercase tracking-[0.2em] text-background/50">
                Etapa {step.num}
              </div>
              <div className="md:col-span-5">
                <h3 className="font-display text-3xl md:text-5xl font-light group-hover:display-italic group-hover:text-pink transition-all duration-500">
                  {step.title}
                </h3>
              </div>
              <div className="md:col-span-5 font-body text-base md:text-lg text-background/70 leading-relaxed flex items-center">
                {step.desc}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DesignProcessSection;
