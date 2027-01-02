import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { projects } from "@/data/projects";
import { isProjectPublished } from "@/lib/project-links";
import { EASE, Reveal } from "./StudioElements";

export default function ProjectShowcase({ compact = false }: { compact?: boolean }) {
  const reduced = useReducedMotion();
  const Title = compact ? "h3" : "h2";
  return (
    <div className="project-showcase">
      {projects.map((p, i) => {
        const published = isProjectPublished(p.link);
        return (
        <article key={p.slug} id={p.slug} className={`project-feature project-feature-${i % 3}`}>
          <motion.div initial={reduced ? false : "hidden"} whileInView="show" viewport={{ once: true, amount: 0.2 }} className="project-media">
            <motion.div
              className={`project-visual ${p.shot ? "project-visual-shot" : ""}`}
              style={p.shot ? { aspectRatio: `${p.shot.width} / ${p.shot.height}` } : undefined}
              variants={{ hidden: { clipPath: "inset(12% 8% 12% 8%)", opacity: 0 }, show: { clipPath: "inset(0% 0% 0% 0%)", opacity: 1 } }}
              transition={{ duration: 1, ease: EASE }}
              onPointerMove={(e) => {
                if (e.pointerType !== "mouse" || reduced) return;
                const r = e.currentTarget.getBoundingClientRect();
                e.currentTarget.style.setProperty("--px", `${e.clientX - r.left}px`);
                e.currentTarget.style.setProperty("--py", `${e.clientY - r.top}px`);
              }}
            >
              <img src={p.image} alt={p.alt} loading="lazy" decoding="async" width={p.shot?.width ?? 1280} height={p.shot?.height ?? 960} />
              <span className="project-status"><span className="status-dot" />{p.status}</span>
              {published ? (
                <a href={p.link} target="_blank" rel="noopener noreferrer" className="project-cover" aria-label={`Abrir o site ${p.title} em nova aba`}>
                  <span className="project-cursor"><ArrowUpRight size={26} /></span>
                </a>
              ) : compact && (
                <Link to={`/projetos#${p.slug}`} className="project-cover" aria-label={`Conhecer projeto ${p.title}`}>
                  <span className="project-cursor"><ArrowUpRight size={26} /></span>
                </Link>
              )}
            </motion.div>
          </motion.div>
          <Reveal className="project-information">
            <div className="project-meta"><span>{p.num} / {p.category}</span><span>{p.year}</span></div>
            <Title>{p.title}</Title>
            <p>{compact ? p.shortDesc : p.description}</p>
            <ul className="project-tags" aria-label="Áreas do projeto">{p.tags.map((t) => <li key={t}>{t}</li>)}</ul>
            {published ? (
              <a href={p.link} target="_blank" rel="noopener noreferrer" className="studio-link" aria-label={`Conhecer projeto ${p.title} (abre em nova aba)`}>Conhecer projeto <ArrowUpRight size={18} /></a>
            ) : compact ? (
              <Link to={`/projetos#${p.slug}`} className="studio-link">Conhecer projeto <ArrowUpRight size={16} /></Link>
            ) : (
              <span className="project-unavailable">Link em breve · projeto em desenvolvimento</span>
            )}
          </Reveal>
        </article>
        );
      })}
    </div>
  );
}
