import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { Reveal, SectionLabel } from "./StudioElements";
import ProjectShowcase from "./ProjectShowcase";
export default function ProjectsSection(){return <section id="projects" className="studio-section"><div className="editorial-wrap"><SectionLabel num="02">Ideias que ganharam forma</SectionLabel><div className="projects-heading"><Reveal><p className="label-eyebrow text-accent">Portfólio selecionado</p><h2 className="studio-heading">Cada projeto,<br /><em>um novo universo.</em></h2></Reveal><p>Estratégia, tecnologia e sensibilidade.<br />Conheça algumas das minhas criações.</p></div><ProjectShowcase compact/><div className="projects-end"><span>CRIADO COM INTENÇÃO, DO INÍCIO AO FIM.</span><Link to="/projetos" className="studio-link">Ver todos os projetos <ArrowUpRight size={18}/></Link></div></div></section>}
