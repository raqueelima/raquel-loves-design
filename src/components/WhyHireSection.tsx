import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { Sparkles, TrendingUp, Layout, Lightbulb, Globe } from "lucide-react";

const benefits = [
  { icon: Sparkles, text: "Melhorar a experiência do usuário" },
  { icon: TrendingUp, text: "Aumentar a conversão de produtos digitais" },
  { icon: Layout, text: "Tornar sistemas mais intuitivos" },
  { icon: Lightbulb, text: "Reduzir frustração do usuário" },
  { icon: Globe, text: "Fortalecer a presença digital da marca" },
];

const services = [
  { emoji: "🌐", title: "Criação de Sites" },
  { emoji: "💼", title: "Criação de Portfólios" },
  { emoji: "🎨", title: "Design de Interfaces" },
  { emoji: "🧩", title: "Prototipação de Apps" },
  { emoji: "✨", title: "Melhoria de UX" },
];

const WhyHireSection = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="services" className="py-24 section-gradient-bg relative">
      <div className="container mx-auto px-6 relative z-10">
        <div
          ref={ref}
          className={`text-center mb-14 scroll-hidden ${isVisible ? "scroll-visible" : ""}`}
        >
          <p className="font-body text-sm tracking-[0.2em] uppercase text-accent mb-3">Serviços</p>
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">
            Por que contratar meus serviços?
          </h2>
          <p className="font-body text-base text-muted-foreground max-w-2xl mx-auto">
            Um bom design não é apenas estética — é estratégia, usabilidade e experiência.
          </p>
        </div>

        <div className="max-w-4xl mx-auto mb-16">
          <h3 className="font-display text-xl font-semibold text-center mb-8">
            Um UX/UI Designer ajuda a:
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {benefits.map((b, i) => (
              <div
                key={i}
                className={`flex items-center gap-3 bg-card rounded-2xl p-5 border border-border/50 shadow-sm card-hover scroll-hidden-card ${isVisible ? "scroll-visible-card" : ""}`}
                style={{ transitionDelay: isVisible ? `${i * 100}ms` : "0ms" }}
              >
                <b.icon size={20} className="text-accent shrink-0" />
                <p className="font-body text-sm text-foreground">{b.text}</p>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h3 className="font-display text-xl font-semibold text-center mb-8">
            Serviços que posso oferecer
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-5 max-w-4xl mx-auto">
            {services.map((s, i) => (
              <div
                key={i}
                className={`bg-card rounded-2xl p-6 text-center border border-border/50 shadow-sm card-hover scroll-hidden-card ${isVisible ? "scroll-visible-card" : ""}`}
                style={{ transitionDelay: isVisible ? `${(i + 5) * 100}ms` : "0ms" }}
              >
                <span className="text-2xl mb-3 block">{s.emoji}</span>
                <p className="font-body text-sm font-medium text-foreground">{s.title}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyHireSection;
