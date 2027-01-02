import { useRef } from "react";
import { motion, useReducedMotion, useScroll } from "motion/react";
import { Headline, Reveal, SectionLabel } from "./StudioElements";

const steps = [
  { title: "Descoberta", subtitle: "Pesquisa e estratégia", desc: "Antes de qualquer traço, mergulho no problema. Entrevistas com usuários, análise competitiva e mapeamento do contexto — porque soluções sólidas nascem de perguntas certas." },
  { title: "Estrutura", subtitle: "Arquitetura da informação", desc: "Wireframes e fluxos que traduzem a lógica em forma. A arquitetura da informação como espinha dorsal de toda experiência — clara, hierárquica, intencional." },
  { title: "Expressão", subtitle: "Design de interfaces", desc: "Cor, tipografia, espaço e movimento a serviço da mensagem. Cada decisão visual tem razão de ser — estética não como enfeite, mas como comunicação." },
  { title: "Vida", subtitle: "Prototipação e interação", desc: "Protótipos que respiram. Interações que guiam, feedbacks que confirmam. A interface ganha movimento e o design torna-se real — testável, iterável, vivo." },
  { title: "Refinamento", subtitle: "Testes e refinamento", desc: "Testes com usuários reais revelam o que a tela não mostra. Cada insight é um dado, cada ajuste é melhoria. Iterar não é falhar — é afinar." },
];

export default function DesignProcessSection() {
  const ref = useRef<HTMLOListElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 70%"] });

  return (
    <section id="process" className="studio-section process-section">
      <div className="editorial-wrap">
        <SectionLabel num="05">Processo criativo</SectionLabel>
        <div className="process-grid">
          <div className="process-title">
            <Headline className="studio-heading" lines={["Método que", <em>transforma.</em>]} />
          </div>
          <ol ref={ref} className="process-list">
            <motion.span className="process-line" style={{ scaleY: reduced ? 1 : scrollYProgress }} aria-hidden="true" />
            {steps.map((step, i) => (
              <li key={step.title}>
                <span className="process-number" aria-hidden="true">{i + 1}</span>
                <Reveal>
                  <h3>{step.title}</h3>
                  <p className="process-subtitle">{step.subtitle}</p>
                  <p>{step.desc}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
