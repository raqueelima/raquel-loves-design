import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const steps = [
  { num: "1", title: "Descoberta", subtitle: "Pesquisa e estratégia", desc: "Antes de qualquer traço, mergulho no problema. Entrevistas com usuários, análise competitiva e mapeamento do contexto — porque soluções sólidas nascem de perguntas certas." },
  { num: "2", title: "Estrutura", subtitle: "Arquitetura da informação", desc: "Wireframes e fluxos que traduzem a lógica em forma. A arquitetura da informação como espinha dorsal de toda experiência — clara, hierárquica, intencional." },
  { num: "3", title: "Expressão", subtitle: "Design de interfaces", desc: "Cor, tipografia, espaço e movimento a serviço da mensagem. Cada decisão visual tem razão de ser — estética não como enfeite, mas como comunicação." },
  { num: "4", title: "Vida", subtitle: "Prototipação e interação", desc: "Protótipos que respiram. Interações que guiam, feedbacks que confirmam. A interface ganha movimento e o design torna-se real — testável, iterável, vivo." },
  { num: "5", title: "Refinamento", subtitle: "Testes e refinamento", desc: "Testes com usuários reais revelam o que a tela não mostra. Cada insight é um dado, cada ajuste é melhoria. Iterar não é falhar — é afinar." },
];

const DesignProcessSection = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="process" className="relative py-24 md:py-32 overflow-hidden">
      <div ref={ref} className="max-w-editorial mx-auto px-6 md:px-16">
        <div className={`flex items-baseline gap-6 mb-16 md:mb-20 scroll-hidden ${isVisible ? "scroll-visible" : ""}`}>
          <span className="font-mono text-[11px] uppercase tracking-[0.3em] text-accent">05 / Processo</span>
          <div className="flex-1 h-px bg-border" />
        </div>

        <div className={`max-w-3xl mb-20 md:mb-28 scroll-hidden ${isVisible ? "scroll-visible" : ""}`} style={{ transitionDelay: isVisible ? "150ms" : "0ms" }}>
          <p className="label-eyebrow mb-4 text-accent">Processo criativo</p>
          <h2 className="display-tight text-5xl md:text-6xl lg:text-7xl font-light leading-[0.95]">
            Método que<br />
            <span className="display-italic">transforma.</span>
          </h2>
        </div>

        {/* Editorial step list */}
        <div className="md:pl-8">
          {steps.map((step, i) => (
            <div
              key={step.num}
              className={`group relative grid md:grid-cols-12 gap-6 py-10 md:py-12 border-b border-border first:border-t scroll-hidden-card ${isVisible ? "scroll-visible-card" : ""}`}
              style={{ transitionDelay: isVisible ? `${i * 120}ms` : "0ms" }}
            >
              {/* Number with circle */}
              <div className="md:col-span-1 flex items-start">
                <span className="w-9 h-9 rounded-full border border-border flex items-center justify-center font-mono text-xs text-muted-foreground group-hover:border-accent group-hover:text-accent transition-all">
                  {step.num}
                </span>
              </div>
              {/* Title */}
              <div className="md:col-span-4 md:border-l md:border-border md:pl-6">
                <h3 className="font-display text-3xl md:text-4xl font-light leading-tight">
                  {step.title}
                </h3>
                <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-accent mt-2">
                  {step.subtitle}
                </p>
              </div>
              {/* Description */}
              <div className="md:col-span-7 font-body text-sm md:text-base text-muted-foreground leading-relaxed">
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
