import { ChevronDown } from "lucide-react";

const HeroSection = () => {
  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20">
      <div className="absolute top-20 right-10 w-72 h-72 rounded-full bg-lilac-soft opacity-60 blur-3xl animate-float" />
      <div className="absolute bottom-20 left-10 w-96 h-96 rounded-full bg-pink-soft opacity-40 blur-3xl animate-float" style={{ animationDelay: "1.5s" }} />

      <div className="container mx-auto px-6 text-center relative z-10">
        <p className="font-body text-sm tracking-[0.3em] uppercase text-muted-foreground mb-4 opacity-0 animate-fade-up" style={{ animationDelay: "0.1s" }}>
          Portfólio
        </p>
        <h1 className="font-display text-6xl md:text-8xl lg:text-9xl font-bold mb-3 opacity-0 animate-fade-up leading-tight" style={{ animationDelay: "0.2s" }}>
          Raquel <span className="gradient-text">Lima</span>
        </h1>
        <div className="flex items-center justify-center gap-3 mb-3 opacity-0 animate-fade-up" style={{ animationDelay: "0.35s" }}>
          <div className="w-8 gradient-divider" />
          <p className="font-body text-lg md:text-xl font-medium text-foreground/80">
            UX/UI Designer em formação
          </p>
          <div className="w-8 gradient-divider" />
        </div>
        <p className="font-body text-base text-muted-foreground max-w-lg mx-auto mb-12 opacity-0 animate-fade-up" style={{ animationDelay: "0.45s" }}>
          Estudante de Sistemas de Informação apaixonada por criar experiências digitais intuitivas e bonitas.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 opacity-0 animate-fade-up" style={{ animationDelay: "0.6s" }}>
          <a
            href="#projects"
            className="px-8 py-3 rounded-full bg-primary text-primary-foreground font-body font-medium text-sm btn-glow"
          >
            Ver Projetos
          </a>
          <a
            href="#contact"
            className="px-8 py-3 rounded-full border-2 border-accent text-accent font-body font-medium text-sm btn-glow hover:bg-accent hover:text-accent-foreground"
          >
            Contato
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-0 animate-fade-up" style={{ animationDelay: "1s" }}>
        <span className="font-body text-xs text-muted-foreground tracking-widest uppercase">Scroll</span>
        <ChevronDown size={20} className="text-accent animate-scroll-bounce" />
      </div>
    </section>
  );
};

export default HeroSection;
