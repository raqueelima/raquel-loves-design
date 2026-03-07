import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { Search, PenTool, Palette, Box, FlaskConical } from "lucide-react";

const steps = [
  { icon: Search, title: "Pesquisa", desc: "Entender o problema e os usuários" },
  { icon: PenTool, title: "Wireframes", desc: "Esboçar a estrutura e fluxos" },
  { icon: Palette, title: "UI Design", desc: "Criar a interface visual" },
  { icon: Box, title: "Prototipação", desc: "Dar vida ao design interativo" },
  { icon: FlaskConical, title: "Testes", desc: "Validar com usuários reais" },
];

const DesignProcessSection = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="process" className="py-24">
      <div className="container mx-auto px-6">
        <div
          ref={ref}
          className={`text-center mb-14 scroll-hidden ${isVisible ? "scroll-visible" : ""}`}
        >
          <p className="font-body text-sm tracking-[0.2em] uppercase text-accent mb-3">Processo</p>
          <h2 className="font-display text-3xl md:text-4xl font-bold">
            Meu Processo de Design
          </h2>
        </div>

        <div className="flex flex-col md:flex-row items-start justify-center gap-6 max-w-5xl mx-auto">
          {steps.map((step, i) => (
            <div
              key={i}
              className={`flex-1 text-center scroll-hidden-card ${isVisible ? "scroll-visible-card" : ""}`}
              style={{ transitionDelay: isVisible ? `${i * 120}ms` : "0ms" }}
            >
              <div className="relative mx-auto mb-4">
                <div className="w-16 h-16 rounded-full gradient-lilac-pink flex items-center justify-center mx-auto border border-border/50">
                  <step.icon size={24} className="text-accent" />
                </div>
                <span className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-primary text-primary-foreground font-body text-xs font-bold flex items-center justify-center">
                  {i + 1}
                </span>
              </div>
              <h3 className="font-display text-lg font-semibold mb-1">{step.title}</h3>
              <p className="font-body text-sm text-muted-foreground">{step.desc}</p>
              {i < steps.length - 1 && (
                <div className="hidden md:block w-full mt-8">
                  <div className="w-full gradient-divider" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DesignProcessSection;
