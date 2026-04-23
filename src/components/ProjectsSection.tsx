import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { projects } from "@/data/projects";

const ProjectsSection = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="projects" className="py-32 md:py-40 relative overflow-hidden">
      <div ref={ref} className="max-w-editorial mx-auto px-6 md:px-16">
        <div className={`flex items-baseline gap-6 mb-16 md:mb-20 scroll-hidden ${isVisible ? "scroll-visible" : ""}`}>
          <span className="font-mono text-[11px] uppercase tracking-[0.3em] text-accent">03 / Projetos</span>
          <div className="flex-1 h-px bg-border" />
        </div>

        {/* Decorative dots */}
        <div className="flex items-center gap-3 mb-10">
          <span className="w-1.5 h-1.5 rounded-full bg-accent" />
          <span className="w-3 h-3 rounded-full border border-accent/60" />
        </div>

        <div className={`mb-16 scroll-hidden ${isVisible ? "scroll-visible" : ""}`} style={{ transitionDelay: isVisible ? "100ms" : "0ms" }}>
          <p className="label-eyebrow mb-4 text-accent">Portfólio selecionado</p>
          <h2 className="display-tight text-5xl md:text-6xl lg:text-7xl font-light leading-[0.95]">
            Trabalhos <span className="display-italic">recentes</span>
          </h2>
        </div>

        {/* Editorial table layout */}
        <div className="border-t border-border">
          <div className="grid grid-cols-12 gap-4 py-4 font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground border-b border-border">
            <div className="col-span-1">#</div>
            <div className="col-span-5 md:col-span-4">Projeto</div>
            <div className="hidden md:block col-span-3">Categoria</div>
            <div className="col-span-6 md:col-span-4">Descrição</div>
          </div>

          {projects.map((p, i) => (
            <Link
              to={`/projetos`}
              key={p.slug}
              className={`group grid grid-cols-12 gap-4 py-8 md:py-10 border-b border-border items-baseline cursor-pointer scroll-hidden-card ${isVisible ? "scroll-visible-card" : ""}`}
              style={{ transitionDelay: isVisible ? `${i * 150}ms` : "0ms" }}
            >
              <div className="col-span-1 font-mono text-xs text-muted-foreground pt-2">
                {String(i + 1).padStart(2, "0")}
              </div>
              <div className="col-span-11 md:col-span-4">
                <h3 className="font-display text-2xl md:text-4xl font-light leading-tight group-hover:text-accent transition-colors duration-500">
                  {p.title}
                </h3>
                <p className="md:hidden font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground mt-2">
                  {p.category}
                </p>
              </div>
              <div className="hidden md:block col-span-3 font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground pt-3">
                {p.category}
              </div>
              <div className="col-span-12 md:col-span-4 font-body text-sm text-muted-foreground leading-relaxed pt-2">
                {p.shortDesc}
              </div>
            </Link>
          ))}
        </div>

        <div className="flex justify-end mt-12">
          <Link
            to="/projetos"
            className="link-underline inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.3em] text-foreground"
          >
            Ver todos os projetos <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
