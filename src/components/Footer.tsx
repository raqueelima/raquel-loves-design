import logo from "@/assets/logo.png";
import { ArrowUp } from "lucide-react";

const Footer = () => {
  return (
    <footer className="relative border-t border-border py-12 md:py-16">
      <div className="max-w-editorial mx-auto px-6 md:px-16">
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-8">
          <div className="flex items-center gap-3">
            <img src={logo} alt="Logo Raquel Lima" className="w-10 h-10" />
            <div>
              <p className="font-display text-xl">Raquel Lima</p>
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                UX/UI Designer · Brasil
              </p>
            </div>
          </div>

          <div className="flex flex-col md:items-end gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
            <p>© 2026 — Todos os direitos reservados</p>
            <p>Feito com ✦ em Feira de Santana, BA</p>
          </div>

          <a
            href="#"
            aria-label="Voltar ao topo"
            className="group flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] hover:text-accent transition-colors"
          >
            Voltar ao topo
            <span className="w-8 h-8 rounded-full border border-border flex items-center justify-center group-hover:border-accent group-hover:-translate-y-1 transition-all">
              <ArrowUp size={14} />
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
