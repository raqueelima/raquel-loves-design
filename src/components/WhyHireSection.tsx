import { ArrowUpRight } from "lucide-react";
import { services } from "@/data/services";
import { Reveal, SectionLabel } from "./StudioElements";
export default function WhyHireSection() {
  return <section id="services" className="studio-section services-section"><div className="editorial-wrap"><SectionLabel num="03">Soluções sob medida</SectionLabel><div className="services-intro"><Reveal><h2 className="studio-heading">O que posso fazer<br /><em>pelo seu negócio?</em></h2></Reveal><Reveal><p>Seu próximo passo digital começa com uma boa ideia.<br />E ganha forma com a solução certa.</p><a href="#contact" className="studio-link">Vamos conversar <ArrowUpRight size={16}/></a></Reveal></div>
    <div className="services-list">{services.map((s,i)=><Reveal key={s.title}><div className="service-row"><span className="service-number">0{i+1}</span><div><span className="service-overline">{s.label}</span><h3>{s.title}</h3></div><p>{s.detail}</p><a href="#contact" className="service-arrow" aria-label={`Conversar sobre ${s.title}`}><ArrowUpRight size={22}/></a></div></Reveal>)}</div>
  </div></section>;
}
