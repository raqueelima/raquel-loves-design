import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { services } from "@/data/services";
import { Headline, Reveal, SectionLabel } from "./StudioElements";

export default function WhyHireSection() {
  return (
    <section id="services" className="studio-section services-section">
      <div className="editorial-wrap">
        <SectionLabel num="03">Soluções sob medida</SectionLabel>
        <div className="split-heading">
          <Headline className="studio-heading" lines={["O que posso fazer", <em>pelo seu negócio?</em>]} />
          <div>
            <p>Seu próximo passo digital começa com uma boa ideia. E ganha forma com a solução certa.</p>
            <Link to="/#contact" className="studio-link">Vamos conversar <ArrowUpRight size={18} /></Link>
          </div>
        </div>
        <div className="services-list">
          {services.map((s, i) => (
            <Reveal key={s.title}>
              <Link to="/#contact" className="service-row">
                <span className="service-number">0{i + 1}</span>
                <span className="service-name">
                  <span className="service-overline">{s.label}</span>
                  <h3>{s.title}</h3>
                </span>
                <span className="service-detail">{s.detail}</span>
                <span className="service-arrow" aria-hidden="true"><ArrowUpRight size={22} /></span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
