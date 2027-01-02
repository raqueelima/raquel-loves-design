import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { Headline, SectionLabel } from "./StudioElements";
import ProjectShowcase from "./ProjectShowcase";

export default function ProjectsSection() {
  return (
    <section id="projects" className="studio-section">
      <div className="editorial-wrap">
        <SectionLabel num="02">Ideias que ganharam forma</SectionLabel>
        <div className="split-heading">
          <Headline className="studio-heading" lines={["Cada projeto,", <em>um novo universo.</em>]} />
          <p>Estratégia, tecnologia e sensibilidade. Conheça algumas das minhas criações.</p>
        </div>
        <ProjectShowcase compact />
        <div className="projects-end">
          <span>Criado com intenção, do início ao fim.</span>
          <Link to="/projetos" className="studio-link">Ver todos os projetos <ArrowUpRight size={18} /></Link>
        </div>
      </div>
    </section>
  );
}
