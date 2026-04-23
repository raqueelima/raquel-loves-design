import { useEffect, useRef, useState } from "react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import portrait from "@/assets/raquel-portrait.jpg";

const stats = [
  { value: "15+", label: "Projetos\nestudados" },
  { value: "03", label: "Anos\nde estudo" },
  { value: "100%", label: "Centrada\nno usuário" },
];

const skills = ["UX Research", "UI Design", "Prototipação", "Wireframes", "Design Systems", "Acessibilidade"];

const AboutSection = () => {
  const { ref, isVisible } = useScrollAnimation();
  const photoRef = useRef<HTMLDivElement>(null);
  const [parallax, setParallax] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      if (!photoRef.current) return;
      const rect = photoRef.current.getBoundingClientRect();
      const center = rect.top + rect.height / 2;
      const offset = (window.innerHeight / 2 - center) * 0.06;
      setParallax(offset);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section id="about" className="relative py-32 md:py-40 overflow-hidden">
      <div ref={ref} className="max-w-editorial mx-auto px-6 md:px-16">
        <div className={`flex items-baseline gap-6 mb-16 md:mb-20 scroll-hidden ${isVisible ? "scroll-visible" : ""}`}>
          <span className="font-mono text-[11px] uppercase tracking-[0.3em] text-accent">02 / Sobre mim</span>
          <div className="flex-1 h-px bg-border" />
        </div>

        {/* Big editorial headline */}
        <div className={`max-w-5xl mb-20 md:mb-28 scroll-hidden ${isVisible ? "scroll-visible" : ""}`} style={{ transitionDelay: isVisible ? "100ms" : "0ms" }}>
          <h2 className="display-tight text-5xl md:text-7xl lg:text-[6.5rem] font-light leading-[0.95]">
            Design como linguagem,<br />
            <span className="display-italic">não como ferramenta.</span>
          </h2>
        </div>

        {/* 3-column editorial layout: text | photo | stats */}
        <div className="grid md:grid-cols-12 gap-10 md:gap-12">
          {/* Text column */}
          <div className={`md:col-span-4 space-y-6 scroll-hidden ${isVisible ? "scroll-visible" : ""}`}>
            <div className="flex items-center gap-3 mb-2">
              <span className="w-2 h-2 rounded-full border border-accent" aria-hidden="true" />
              <span className="w-2 h-2 rounded-full bg-accent" aria-hidden="true" />
            </div>
            <p className="font-body text-base md:text-lg text-foreground/85 leading-relaxed">
              Sou estudante de <span className="display-italic">Sistemas de Informação</span> em Feira de Santana, Bahia — e UX/UI Designer em formação, apaixonada por criar interfaces intuitivas, acessíveis e visualmente agradáveis.
            </p>
            <p className="font-body text-base text-muted-foreground leading-relaxed">
              Transformo ideias em experiências digitais funcionais e bem estruturadas, sempre priorizando usabilidade, clareza e estética. Cada pixel carrega intenção. Cada interação é uma oportunidade de surpreender.
            </p>
            <div className="pt-6 border-t border-border">
              <div className="flex flex-wrap gap-x-6 gap-y-2">
                {skills.map((s) => (
                  <span key={s} className="font-mono text-[10px] uppercase tracking-[0.25em] text-foreground/60">
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Photo column */}
          <div className={`md:col-span-4 scroll-hidden ${isVisible ? "scroll-visible" : ""}`} style={{ transitionDelay: isVisible ? "200ms" : "0ms" }}>
            <div ref={photoRef} className="relative img-zoom aspect-[4/5] overflow-hidden bg-muted border border-border rounded-2xl md:rounded-[2rem] shadow-[0_30px_80px_-30px_hsl(var(--accent)/0.35)]">
              <img
                src={portrait}
                alt="Retrato de Raquel Lima, UX/UI Designer, sorrindo levemente"
                className="w-full h-[112%] object-cover object-center will-change-transform"
                loading="lazy"
                width={1024}
                height={1280}
                style={{ transform: `translate3d(0, ${parallax}px, 0)` }}
              />
              {/* Soft gradient overlay */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/50 via-transparent to-transparent" />
              {/* Corner tag */}
              <div className="absolute top-4 left-4 font-mono text-[10px] uppercase tracking-[0.25em] text-foreground/90 bg-background/40 backdrop-blur-md px-3 py-1.5 rounded-full border border-foreground/10">
                Raquel · 2026
              </div>
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.25em] text-foreground/90 bg-background/40 backdrop-blur-md px-3 py-2 rounded-full border border-foreground/10">
                <span>Feira de Santana, BA</span>
                <span className="text-accent">●</span>
              </div>
            </div>
          </div>

          {/* Stats column */}
          <div className={`md:col-span-3 md:col-start-10 space-y-10 scroll-hidden ${isVisible ? "scroll-visible" : ""}`} style={{ transitionDelay: isVisible ? "300ms" : "0ms" }}>
            {stats.map((s) => (
              <div key={s.label} className="border-b border-border pb-6">
                <div className="font-display text-5xl md:text-6xl font-light leading-none mb-3">
                  {s.value}
                </div>
                <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground whitespace-pre-line">
                  {s.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
