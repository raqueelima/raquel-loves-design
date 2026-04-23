import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { projects } from "@/data/projects";
import { ArrowUpRight, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import { useEffect } from "react";

const ProjectsPage = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = "Projetos | Raquel Lima — UX/UI Designer";
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="pt-32 md:pt-40 pb-32">
        <div className="max-w-editorial mx-auto px-6 md:px-16">
          {/* Header */}
          <div className="flex items-baseline gap-6 mb-12">
            <Link
              to="/"
              className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.3em] text-muted-foreground hover:text-accent transition-colors"
            >
              <ArrowLeft size={14} /> Voltar
            </Link>
            <div className="flex-1 h-px bg-border" />
            <span className="font-mono text-[11px] uppercase tracking-[0.3em] text-accent">
              03 / Projetos
            </span>
          </div>

          <div className="max-w-4xl mb-20 md:mb-28">
            <p className="label-eyebrow mb-4 text-accent">Portfólio completo</p>
            <h1 className="display-tight text-5xl md:text-7xl lg:text-[7rem] font-light leading-[0.95]">
              Trabalhos <span className="display-italic">selecionados</span>
            </h1>
            <p className="mt-8 font-body text-base md:text-lg text-muted-foreground max-w-2xl leading-relaxed">
              Uma seleção de projetos onde estética, estratégia e usabilidade caminham juntas. Clique em qualquer projeto para visitar.
            </p>
          </div>

          {/* Project showcase */}
          <div className="space-y-32 md:space-y-40">
            {projects.map((p, i) => {
              const reverse = i % 2 === 1;
              return (
                <article
                  key={p.slug}
                  className="grid md:grid-cols-12 gap-8 md:gap-12 items-center"
                >
                  <div className={`md:col-span-7 ${reverse ? "md:order-2" : ""}`}>
                    <div className="img-zoom relative aspect-[4/3] bg-muted overflow-hidden border border-border group">
                      <img
                        src={p.image}
                        alt={p.alt}
                        className="w-full h-full object-cover"
                        loading="lazy"
                        width={1280}
                        height={960}
                      />
                      <div className="absolute top-5 left-5 flex items-center gap-2 px-3 py-1.5 bg-background/85 backdrop-blur-md rounded-full border border-border">
                        <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
                        <span className="font-mono text-[10px] uppercase tracking-[0.2em]">
                          🚧 {p.status}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className={`md:col-span-5 ${reverse ? "md:order-1" : ""}`}>
                    <div className="flex items-center gap-4 mb-5 font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
                      <span>/ {p.num}</span>
                      <span className="w-8 h-px bg-border" />
                      <span>{p.year}</span>
                    </div>
                    <p className="label-eyebrow mb-3 text-accent">{p.category}</p>
                    <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-light leading-[1.05] mb-6">
                      {p.title}
                    </h2>
                    <p className="font-body text-base text-muted-foreground leading-relaxed mb-6">
                      {p.description}
                    </p>
                    <div className="flex flex-wrap gap-2 mb-8">
                      {p.tags.map((t) => (
                        <span
                          key={t}
                          className="px-3 py-1 rounded-full border border-border text-[10px] font-mono uppercase tracking-[0.2em] text-foreground/70"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                    <a
                      href={p.link}
                      target={p.link.startsWith("http") ? "_blank" : undefined}
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-6 py-3 border border-foreground/20 rounded-full font-mono text-[11px] uppercase tracking-[0.3em] hover:border-accent hover:text-accent transition-all duration-300"
                      aria-label={`Visitar projeto ${p.title}`}
                    >
                      Visitar projeto <ArrowUpRight size={14} />
                    </a>
                  </div>
                </article>
              );
            })}
          </div>

          {/* CTA */}
          <div className="mt-32 md:mt-40 pt-16 border-t border-border text-center">
            <p className="label-eyebrow mb-6 text-accent">Vamos conversar</p>
            <h3 className="font-display text-3xl md:text-5xl font-light mb-8">
              Tem um projeto <span className="display-italic">em mente?</span>
            </h3>
            <Link
              to="/#contact"
              className="inline-flex items-center gap-2 px-8 py-4 bg-foreground text-background rounded-full font-mono text-[11px] uppercase tracking-[0.3em] hover:bg-accent transition-colors"
            >
              Entrar em contato <ArrowUpRight size={14} />
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default ProjectsPage;
