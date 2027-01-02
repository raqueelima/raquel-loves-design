import { Headline, Reveal, SectionLabel } from "./StudioElements";

const benefits = ["Fortalecimento da presença digital", "Mais profissionalismo para sua marca", "Melhor experiência para seus clientes", "Otimização de processos", "Mais eficiência e produtividade", "Soluções personalizadas para seu negócio"];

export default function BenefitsSection() {
  return (
    <section className="studio-section benefits-section" aria-label="Por que investir em uma solução digital">
      <div className="editorial-wrap">
        <SectionLabel num="04">Por que investir em uma solução digital?</SectionLabel>
        <Headline className="benefits-headline" lines={["Seu negócio merece", "mais do que apenas", "estar na internet.", <em>Merece se destacar.</em>]} />
        <div className="benefits-bottom">
          <Reveal><p>Uma boa solução digital vai além da aparência. Conecta pessoas, simplifica rotinas e cria novas possibilidades para o seu negócio.</p></Reveal>
          <ul>
            {benefits.map((b, i) => (
              <li key={b}><Reveal delay={i * 0.05}><span aria-hidden="true">✳</span>{b}</Reveal></li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
