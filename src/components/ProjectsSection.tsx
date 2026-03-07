import project1 from "@/assets/project-1.jpg";
import project2 from "@/assets/project-2.jpg";
import project3 from "@/assets/project-3.jpg";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const projects = [
  {
    title: "Redesign de App Mobile",
    description: "Um redesign completo de um aplicativo mobile focado em melhorar a usabilidade e criar um fluxo de navegação mais intuitivo.",
    image: project1,
    alt: "Telas de redesign de aplicativo mobile mostrando o novo fluxo de navegação",
  },
  {
    title: "Conceito de Dashboard UI",
    description: "Um conceito de dashboard limpo e moderno com componentes de visualização de dados e um layout amigável.",
    image: project2,
    alt: "Conceito de dashboard com gráficos e cards de dados organizados",
  },
  {
    title: "Case Study de E-commerce",
    description: "Um estudo de caso UX completo explorando a experiência de compra online com melhorias baseadas em pesquisa.",
    image: project3,
    alt: "Estudo de caso de e-commerce com wireframes e protótipos de alta fidelidade",
  },
];

const ProjectsSection = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="projects" className="py-24">
      <div className="container mx-auto px-6">
        <div
          ref={ref}
          className={`text-center mb-14 scroll-hidden ${isVisible ? "scroll-visible" : ""}`}
        >
          <p className="font-body text-sm tracking-[0.2em] uppercase text-accent mb-3">Projetos</p>
          <h2 className="font-display text-3xl md:text-4xl font-bold">
            Trabalhos Selecionados
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {projects.map((project, i) => (
            <div
              key={project.title}
              className={`group relative bg-card rounded-3xl overflow-hidden border border-border/50 shadow-sm card-hover scroll-hidden-card ${isVisible ? "scroll-visible-card" : ""}`}
              style={{ transitionDelay: isVisible ? `${i * 150}ms` : "0ms" }}
            >
              {/* Badge "Em desenvolvimento" */}
              <div className="absolute top-4 right-4 z-10">
                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-secondary/90 text-secondary-foreground font-body text-xs font-semibold backdrop-blur-sm shadow-sm">
                  🚧 Em desenvolvimento
                </span>
              </div>

              <div className="overflow-hidden">
                <img
                  src={project.image}
                  alt={project.alt}
                  className="w-full h-52 object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
              </div>
              <div className="p-6">
                <h3 className="font-display text-xl font-semibold mb-2">{project.title}</h3>
                <p className="font-body text-sm text-muted-foreground mb-5 leading-relaxed">
                  {project.description}
                </p>
                <button
                  className="px-6 py-2.5 rounded-full bg-muted text-foreground font-body text-sm font-medium btn-glow hover:bg-secondary hover:text-secondary-foreground"
                  aria-label={`Ver estudo de caso: ${project.title}`}
                >
                  Ver Case Study
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
