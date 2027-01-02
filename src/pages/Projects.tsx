import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import ProjectShowcase from "@/components/ProjectShowcase";
import { Headline, Reveal } from "@/components/StudioElements";

export default function ProjectsPage() {
  return (
    <main id="conteudo" className="projects-page editorial-wrap">
      <Link to="/" className="studio-link"><ArrowLeft size={17} /> Voltar ao início</Link>
      <Headline as="h1" className="studio-heading project-page-title" lines={["Tecnologia em ação.", <em>Ideias em movimento.</em>]} />
      <p className="project-page-intro">Uma seleção de projetos onde estética, estratégia e usabilidade caminham juntas. Cada criação tem sua própria história.</p>
      <ProjectShowcase />
      <Reveal className="project-page-cta">
        <h2 className="studio-heading">Vamos criar <em>juntos?</em></h2>
        <p>Seu projeto pode ser o próximo.</p>
        <Link to="/#contact" className="studio-button">Entrar em contato <ArrowUpRight size={18} /></Link>
      </Reveal>
    </main>
  );
}
