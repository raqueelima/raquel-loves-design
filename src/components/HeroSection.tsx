import { ArrowDown, ArrowUpRight } from "lucide-react";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex flex-col justify-end overflow-hidden noise-bg pt-32 pb-16">
      {/* Watermark number 01 */}
      <span className="watermark-num text-[28rem] md:text-[40rem] right-[-4rem] bottom-[-6rem] hidden md:block">
        01
      </span>

      {/* Tiny decorative circles */}
      <div className="absolute top-[28%] left-[24%] w-3 h-3 rounded-full border border-accent/60 opacity-0 animate-fade-up" style={{ animationDelay: "0.6s" }} aria-hidden="true" />
      <div className="absolute top-[31%] left-[34%] w-1.5 h-1.5 rounded-full bg-accent opacity-0 animate-fade-up" style={{ animationDelay: "0.8s" }} aria-hidden="true" />

      <div className="max-w-editorial mx-auto px-6 md:px-16 w-full relative z-10">
        {/* Eyebrow row */}
        <div className="flex items-center gap-6 mb-14 md:mb-20 opacity-0 animate-fade-up" style={{ animationDelay: "0.1s" }}>
          <span className="font-mono text-[11px] uppercase tracking-[0.3em] text-foreground/60">
            UX / UI Designer
          </span>
          <span className="flex-1 h-px bg-border max-w-[10rem]" />
          <span className="w-1.5 h-1.5 rounded-full bg-accent" />
          <span className="font-mono text-[11px] uppercase tracking-[0.3em] text-accent">
            Sistemas de Informação
          </span>
        </div>

        {/* Editorial display heading */}
        <div className="grid md:grid-cols-12 gap-8 items-end">
          <h1 className="md:col-span-9 display-tight text-foreground font-light">
            <span className="block text-[20vw] md:text-[15vw] lg:text-[13rem] xl:text-[15rem] opacity-0 animate-fade-up" style={{ animationDelay: "0.25s" }}>
              Raquel
            </span>
            <span
              className="block text-[20vw] md:text-[15vw] lg:text-[13rem] xl:text-[15rem] opacity-0 animate-fade-up"
              style={{ animationDelay: "0.4s" }}
            >
              Lima
              <sup className="display-italic text-accent text-[2rem] md:text-[3rem] align-super ml-3">®</sup>
            </span>
          </h1>

          {/* Side description block (right column) */}
          <div className="md:col-span-3 opacity-0 animate-fade-up flex flex-col gap-6" style={{ animationDelay: "0.6s" }}>
            <div className="h-px w-12 bg-foreground/40" />
            <p className="font-body text-sm md:text-base text-foreground/70 leading-relaxed">
              Transformando ideias em experiências digitais{" "}
              <span className="display-italic text-foreground">intuitivas</span>,{" "}
              <span className="display-italic text-foreground">acessíveis</span> e visualmente sofisticadas.
            </p>
            <div className="flex items-center gap-5 mt-2">
              <a href="/projetos" className="link-underline font-mono text-[11px] uppercase tracking-[0.3em] text-foreground">
                Ver projetos
              </a>
              <span className="w-8 h-px bg-border" />
              <a href="#contact" className="font-mono text-[11px] uppercase tracking-[0.3em] text-muted-foreground hover:text-accent transition-colors">
                Contato
              </a>
            </div>
          </div>
        </div>

        {/* Lower meta row */}
        <div className="flex items-end justify-between mt-16 md:mt-24 opacity-0 animate-fade-up" style={{ animationDelay: "0.9s" }}>
          <a href="#about" className="flex items-center gap-3 group">
            <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground group-hover:text-foreground transition-colors">
              Role para descobrir
            </span>
            <ArrowDown size={14} className="text-accent animate-scroll-bounce" />
          </a>
          <div className="hidden md:flex items-center gap-3">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-accent" />
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
              Disponível para projetos · 2026
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
