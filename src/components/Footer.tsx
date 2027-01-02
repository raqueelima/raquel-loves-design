import { ArrowUp } from "lucide-react";
import logo from "@/assets/logo.png";

const Footer = () => (
  <footer className="studio-footer">
    <div className="editorial-wrap footer-inner">
      <div className="brand">
        <img src={logo} alt="" width={40} height={40} loading="lazy" />
        <span>Raquel Lima<small>Tecnologia & Soluções Digitais</small></span>
      </div>
      <p>© {new Date().getFullYear()} · Feito por raquelimatech · Todos os direitos reservados</p>
      <button type="button" className="studio-link" onClick={() => window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" })}>
        Voltar ao topo <ArrowUp size={17} />
      </button>
    </div>
  </footer>
);

export default Footer;
