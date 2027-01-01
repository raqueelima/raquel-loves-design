import logo from "@/assets/logo.png";
import { ArrowUp } from "lucide-react";

const Footer = () => {
  return (
    <footer className="relative border-t border-border py-10 md:py-14">
      <div className="max-w-editorial mx-auto px-6 md:px-16">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <span className="w-9 h-9 rounded-md border border-border flex items-center justify-center">
              <img src={logo} alt="Logo Raquel Lima" className="w-5 h-5" />
            </span>
            <div className="flex flex-wrap items-baseline gap-3">
              <p className="font-display text-base">Raquel Lima</p>
              <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
                Tecnologia & Soluções Digitais
              </p>
            </div>
          </div>

          <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
            © {new Date().getFullYear()} — Feito com precisão
          </p>

          <a
            href="#"
            aria-label="Voltar ao topo"
            className="group flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.3em] hover:text-accent transition-colors"
          >
            Topo
            <span className="w-8 h-8 rounded-full border border-border flex items-center justify-center group-hover:border-accent group-hover:-translate-y-1 transition-all">
              <ArrowUp size={12} />
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
