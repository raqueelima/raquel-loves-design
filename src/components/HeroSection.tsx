import { ArrowDown, ArrowUpRight } from "lucide-react";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex flex-col justify-end overflow-hidden noise-bg pt-32 pb-16">
      {/* Background floating shapes */}
      <div className="absolute top-1/4 right-[5%] w-[28rem] h-[28rem] rounded-full bg-lilac-soft blur-3xl opacity-60 animate-float pointer-events-none" />
      <div
        className="absolute bottom-1/4 left-[10%] w-[24rem] h-[24rem] rounded-full bg-pink-soft blur-3xl opacity-50 animate-float pointer-events-none"
        style={{ animationDelay: "2s" }}
      />

      {/* Vertical label left */}
      <div className="hidden lg:flex absolute left-8 top-1/2 -translate-y-1/2 items-center gap-3 opacity-0 animate-fade-up" style={{ animationDelay: "0.8s" }}>
        <span className="vertical-text font-mono text-xs uppercase tracking-[0.3em] text-muted-foreground">
          Portfolio · 2026
        </span>
      </div>

      {/* Vertical label right */}
      <div className="hidden lg:flex absolute right-8 top-1/2 -translate-y-1/2 items-center opacity-0 animate-fade-up" style={{ animationDelay: "0.8s" }}>
        <span className="vertical-text font-mono text-xs uppercase tracking-[0.3em] text-muted-foreground">
          Feira de Santana · BR
        </span>
      </div>

      <div className="max-w-editorial mx-auto px-6 md:px-16 w-full relative z-10">
        {/* Top meta row */}
        <div className="flex items-center justify-between mb-12 md:mb-20 opacity-0 animate-fade-up" style={{ animationDelay: "0.1s" }}>
          <div className="flex items-center gap-3">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-accent" />
            </span>
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
              Disponível para projetos
            </span>
          </div>
          <span className="hidden md:block font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
            UX/UI Designer
          </span>
        </div>

        {/* Editorial display heading */}
        <div className="relative">
          <h1 className="display-tight text-foreground font-light">
            <span className="block text-[18vw] md:text-[14vw] lg:text-[11rem] xl:text-[13rem] opacity-0 animate-fade-up" style={{ animationDelay: "0.25s" }}>
              Raquel
            </span>
            <span
              className="block text-[18vw] md:text-[14vw] lg:text-[11rem] xl:text-[13rem] gradient-text display-italic font-normal opacity-0 animate-fade-up md:pl-[20%]"
              style={{ animationDelay: "0.4s" }}
            >
              Lima
            </span>
          </h1>
        </div>

        {/* Subtitle row */}
        <div className="grid md:grid-cols-12 gap-6 md:gap-8 mt-12 md:mt-16 items-end">
          <div className="md:col-span-5 opacity-0 animate-fade-up" style={{ animationDelay: "0.6s" }}>
            <div className="h-px w-12 bg-foreground mb-4" />
            <p className="font-body text-base md:text-lg text-foreground/80 leading-relaxed">
              UX/UI Designer em formação criando experiências digitais{" "}
              <span className="display-italic text-foreground">intuitivas</span>,{" "}
              <span className="display-italic text-foreground">acessíveis</span> e{" "}
              <span className="display-italic text-foreground">memoráveis</span>.
            </p>
          </div>

          <div className="md:col-span-4 md:col-start-9 flex flex-col gap-3 opacity-0 animate-fade-up" style={{ animationDelay: "0.75s" }}>
            <a href="#projects" className="btn-primary group">
              <span>Ver Projetos</span>
              <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <a href="#contact" className="btn-ghost">
              Iniciar conversa
            </a>
          </div>
        </div>

        {/* Scroll indicator + meta footer */}
        <div className="flex items-end justify-between mt-20 md:mt-32 opacity-0 animate-fade-up" style={{ animationDelay: "1s" }}>
          <a href="#about" className="flex items-center gap-3 group">
            <span className="font-mono text-xs uppercase tracking-[0.25em] text-muted-foreground group-hover:text-foreground transition-colors">
              Role para descobrir
            </span>
            <ArrowDown size={14} className="text-accent animate-scroll-bounce" />
          </a>
          <div className="hidden md:flex items-center gap-6 font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
            <span>(01) Sistemas de Informação</span>
            <span className="w-1 h-1 rounded-full bg-muted-foreground/40" />
            <span>(02) Design de Interfaces</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
