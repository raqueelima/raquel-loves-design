import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const services = [
  { num: "01", title: "Criação de Sites", desc: "Websites modernos, rápidos e com experiência impecável em qualquer dispositivo." },
  { num: "02", title: "Portfólios", desc: "Portfólios que comunicam personalidade e elevam a percepção de valor do seu trabalho." },
  { num: "03", title: "UI Design", desc: "Interfaces com identidade forte, esteticamente refinadas e centradas na usabilidade." },
  { num: "04", title: "Prototipação", desc: "Protótipos interativos e fiéis que permitem testar antes de construir." },
  { num: "05", title: "UX Strategy", desc: "Análise, mapeamento e melhoria de experiências digitais existentes para resultados reais." },
];

const WhyHireSection = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="services" className="relative py-32 md:py-40 noise-bg overflow-hidden">
      <div ref={ref} className="max-w-editorial mx-auto px-6 md:px-16">
        <div className={`flex items-baseline gap-6 mb-16 md:mb-20 scroll-hidden ${isVisible ? "scroll-visible" : ""}`}>
          <span className="font-mono text-[11px] uppercase tracking-[0.3em] text-accent">05 / Serviços</span>
          <div className="flex-1 h-px bg-border" />
        </div>

        <div className="grid md:grid-cols-12 gap-12">
          {/* Left column */}
          <div className={`md:col-span-4 scroll-hidden ${isVisible ? "scroll-visible" : ""}`}>
            <p className="label-eyebrow mb-6 text-accent">Serviços</p>
            <h2 className="display-tight text-4xl md:text-5xl lg:text-6xl font-light mb-8 leading-[0.95]">
              O que posso<br />fazer<br /><span className="display-italic">por você.</span>
            </h2>
            <p className="font-body text-sm md:text-base text-muted-foreground leading-relaxed mb-8 max-w-sm">
              Cada projeto é único. Trabalho de forma próxima, com atenção aos detalhes e compromisso com a qualidade.
            </p>
            <a
              href="#contact"
              className="link-underline inline-flex items-center font-mono text-[11px] uppercase tracking-[0.3em] text-foreground"
            >
              Solicitar orçamento
            </a>
          </div>

          {/* Right column - editorial table */}
          <div className="md:col-span-7 md:col-start-6 md:border-l md:border-border md:pl-12">
            {services.map((s, i) => (
              <div
                key={s.num}
                className={`group grid grid-cols-12 gap-4 py-7 md:py-8 border-b border-border first:border-t cursor-default scroll-hidden-card ${isVisible ? "scroll-visible-card" : ""}`}
                style={{ transitionDelay: isVisible ? `${i * 100}ms` : "0ms" }}
              >
                <div className="col-span-1 font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground pt-2">
                  {s.num}
                </div>
                <div className="col-span-7 md:col-span-7">
                  <h3 className="font-display text-xl md:text-2xl font-medium mb-2 group-hover:text-accent transition-colors duration-500">
                    {s.title}
                  </h3>
                  <p className="font-body text-xs md:text-sm text-muted-foreground leading-relaxed max-w-md">
                    {s.desc}
                  </p>
                </div>
                <div className="col-span-4 md:col-span-4 flex justify-end items-start pt-2">
                  <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground group-hover:text-accent transition-colors">
                    Sob consulta
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyHireSection;
