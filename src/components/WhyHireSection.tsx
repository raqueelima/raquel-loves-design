import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { ArrowUpRight } from "lucide-react";

const services = [
  {
    num: "01",
    title: "Criação de Sites",
    desc: "Sites institucionais e landing pages com foco em conversão e identidade visual única.",
    tags: ["Design", "Front-end", "SEO"],
  },
  {
    num: "02",
    title: "Portfólios Digitais",
    desc: "Portfólios memoráveis para profissionais e marcas que querem se destacar.",
    tags: ["UI", "Storytelling", "Brand"],
  },
  {
    num: "03",
    title: "Design de Interfaces",
    desc: "Interfaces limpas, acessíveis e centradas no usuário para web e mobile.",
    tags: ["UI/UX", "Figma", "Design Systems"],
  },
  {
    num: "04",
    title: "Prototipação",
    desc: "Protótipos interativos para validar ideias antes do desenvolvimento.",
    tags: ["Wireframes", "Prototype", "Testes"],
  },
  {
    num: "05",
    title: "Melhoria de UX",
    desc: "Auditoria e redesign de produtos digitais existentes para elevar a experiência.",
    tags: ["UX Audit", "Usabilidade", "Iteração"],
  },
];

const WhyHireSection = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="services" className="relative py-32 md:py-40 noise-bg overflow-hidden">
      <div ref={ref} className="max-w-editorial mx-auto px-6 md:px-16">
        {/* Header */}
        <div className={`flex items-baseline gap-6 mb-16 md:mb-24 scroll-hidden ${isVisible ? "scroll-visible" : ""}`}>
          <span className="font-mono text-xs uppercase tracking-[0.25em] text-accent">(02)</span>
          <span className="label-eyebrow">Serviços</span>
          <div className="flex-1 h-px bg-border" />
        </div>

        <div className="grid md:grid-cols-12 gap-12 mb-20">
          <div className={`md:col-span-5 scroll-hidden ${isVisible ? "scroll-visible" : ""}`}>
            <h2 className="display-tight text-4xl md:text-5xl lg:text-6xl mb-6">
              Design não é apenas{" "}
              <span className="display-italic gradient-text">estética</span>.
            </h2>
          </div>
          <div className={`md:col-span-6 md:col-start-7 scroll-hidden ${isVisible ? "scroll-visible" : ""}`} style={{ transitionDelay: isVisible ? "150ms" : "0ms" }}>
            <p className="font-body text-base md:text-lg text-muted-foreground leading-relaxed">
              É estratégia, usabilidade e experiência. Um bom design transforma ideias em produtos digitais que conectam, convertem e encantam — reduzindo frustração e fortalecendo marcas.
            </p>
          </div>
        </div>

        {/* Editorial list */}
        <div className="border-t border-border">
          {services.map((s, i) => (
            <div
              key={s.num}
              className={`group grid md:grid-cols-12 gap-6 py-8 md:py-10 border-b border-border cursor-default scroll-hidden-card ${isVisible ? "scroll-visible-card" : ""}`}
              style={{ transitionDelay: isVisible ? `${i * 100}ms` : "0ms" }}
            >
              <div className="md:col-span-1 font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground pt-2">
                {s.num}
              </div>
              <div className="md:col-span-4">
                <h3 className="font-display text-2xl md:text-3xl font-medium group-hover:display-italic group-hover:text-accent transition-all duration-500">
                  {s.title}
                </h3>
              </div>
              <div className="md:col-span-5 font-body text-base text-muted-foreground leading-relaxed">
                {s.desc}
                <div className="flex flex-wrap gap-2 mt-3">
                  {s.tags.map((t) => (
                    <span key={t} className="font-mono text-[10px] uppercase tracking-[0.15em] text-foreground/60">
                      / {t}
                    </span>
                  ))}
                </div>
              </div>
              <div className="md:col-span-2 flex md:justify-end items-start pt-2">
                <ArrowUpRight
                  size={28}
                  className="text-foreground/30 group-hover:text-accent group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-500"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyHireSection;
