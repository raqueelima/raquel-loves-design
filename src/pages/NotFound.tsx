import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

const NotFound = () => (
  <main id="conteudo" className="projects-page editorial-wrap not-found">
    <h1 className="studio-heading">Essa página saiu <em>de órbita.</em></h1>
    <p className="project-page-intro">O endereço não existe ou mudou de lugar.</p>
    <Link to="/" className="studio-button">Voltar ao início <ArrowUpRight size={18} /></Link>
  </main>
);

export default NotFound;
