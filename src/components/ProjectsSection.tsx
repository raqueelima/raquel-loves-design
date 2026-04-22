import portmedicos from "@/assets/portifolios-medicos.png";
import project2 from "@/assets/project-2.jpg";
import project3 from "@/assets/project-3.jpg";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { ArrowUpRight } from "lucide-react";

const projects = [
  {
    num: "01",
    year: "2026",
    title: "Portifólios Médicos",
    category: "Website Institucional",
    description:
      "Plataforma de portfólios para profissionais da saúde com foco em conversão. Telas de contato integradas ao WhatsApp e Instagram, conectadas ao Google Sites e Google Maps.",
    tags: ["UX/UI", "Web Design", "Branding"],
    image: portmedicos,
    alt: "Telas de portfólio médico com integração ao WhatsApp, Instagram, Google Sites e Maps",
    link: "#",
  },
  {
    num: "02",
    year: "2026",
    title: "Conceito de Dashboard UI",
    category: "Interface Design",
    description:
      "Conceito de dashboard limpo e moderno com componentes de visualização de dados, hierarquia clara e layout amigável para análise rápida.",
    tags: ["Dashboard", "Data Viz", "UI"],
    image: project2,
    alt: "Conceito de dashboard com gráficos e cards de dados organizados",
    link: "#",
  },
  {
    num: "03",
    year: "2025",
    title: "Case Study de E-commerce",
    category: "UX Research & Design",
    description:
      "Estudo de caso UX completo explorando a experiência de compra online com melhorias baseadas em pesquisa, wireframes e protótipos de alta fidelidade.",
    tags: ["UX Research", "Wireframes", "Prototype"],
    image: project3,
    alt: "Estudo de caso de e-commerce com wireframes e protótipos de alta fidelidade",
    link: "#",
  },
];

const ProjectsSection = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="projects" className="py-32 md:py-40 relative">
      <div ref={ref} className="max-w-editorial mx-auto px-6 md:px-16">
        {/* Section header */}
        <div className={`flex items-baseline gap-6 mb-16 md:mb-24 scroll-hidden ${isVisible ? "scroll-visible" : ""}`}>
          <span className="font-mono text-xs uppercase tracking-[0.25em] text-accent">(03)</span>
          <span className="label-eyebrow">Trabalhos Selecionados</span>
          <div className="flex-1 h-px bg-border" />
          <span className="label-eyebrow hidden md:inline">{projects.length} Projetos</span>
        </div>

        <div className={`max-w-3xl mb-20 scroll-hidden ${isVisible ? "scroll-visible" : ""}`} style={{ transitionDelay: isVisible ? "150ms" : "0ms" }}>
          <h2 className="display-tight text-4xl md:text-5xl lg:text-6xl">
            Cada projeto, uma{" "}
            <span className="display-italic gradient-text">história</span> de descoberta.
          </h2>
        </div>

        {/* Editorial alternating layout */}
        <div className="space-y-32 md:space-y-40">
          {projects.map((p, i) => {
            const reverse = i % 2 === 1;
            return (
              <article
                key={p.num}
                className={`grid md:grid-cols-12 gap-8 md:gap-12 items-center scroll-hidden-card ${isVisible ? "scroll-visible-card" : ""}`}
                style={{ transitionDelay: isVisible ? `${i * 200}ms` : "0ms" }}
              >
                {/* Image */}
                <div className={`md:col-span-7 ${reverse ? "md:order-2" : ""}`}>
                  <div className="img-zoom relative aspect-[4/3] bg-muted overflow-hidden group">
                    <img
                      src={p.image}
                      alt={p.alt}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                    {/* Status badge */}
                    <div className="absolute top-5 left-5 flex items-center gap-2 px-3 py-1.5 bg-background/85 backdrop-blur-md rounded-full border border-border">
                      <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
                      <span className="font-mono text-[10px] uppercase tracking-[0.15em]">
                        Em desenvolvimento
                      </span>
                    </div>
                    {/* Hover overlay */}
                    <a
                      href={p.link}
                      aria-label={`Ver estudo de caso: ${p.title}`}
                      className="absolute inset-0 flex items-end justify-end p-5 bg-gradient-to-t from-foreground/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    >
                      <span className="flex items-center gap-2 px-5 py-2.5 bg-background rounded-full font-body text-sm font-medium">
                        Ver projeto
                        <ArrowUpRight size={14} />
                      </span>
                    </a>
                  </div>
                </div>

                {/* Text */}
                <div className={`md:col-span-5 ${reverse ? "md:order-1" : ""}`}>
                  <div className="flex items-center gap-4 mb-6 font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
                    <span>/ {p.num}</span>
                    <span className="w-8 h-px bg-border" />
                    <span>{p.year}</span>
                  </div>
                  <p className="label-eyebrow mb-3 text-accent">{p.category}</p>
                  <h3 className="font-display text-3xl md:text-4xl lg:text-5xl font-medium leading-[1.05] mb-6">
                    {p.title}
                  </h3>
                  <p className="font-body text-base md:text-lg text-muted-foreground leading-relaxed mb-6">
                    {p.description}
                  </p>
                  <div className="flex flex-wrap gap-2 mb-8">
                    {p.tags.map((t) => (
                      <span
                        key={t}
                        className="px-3 py-1 rounded-full border border-border text-xs font-body text-foreground/70"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  <a
                    href={p.link}
                    className="link-underline inline-flex items-center gap-2 font-body text-sm font-medium text-foreground"
                    aria-label={`Ver estudo de caso: ${p.title}`}
                  >
                    Ver estudo de caso
                    <ArrowUpRight size={14} />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
