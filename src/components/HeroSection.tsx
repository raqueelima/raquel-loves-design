import { useEffect, useRef } from "react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { EASE, Magnetic } from "./StudioElements";

export default function HeroSection() {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const artY = useTransform(scrollYProgress, [0, 1], [0, 120]);

  // pausa a órbita quando o topo sai da tela
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(([e]) => el.toggleAttribute("data-offscreen", !e.isIntersecting));
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const enter = (delay: number) => ({
    initial: reduced ? (false as const) : { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, delay, ease: EASE },
  });
  const line = (delay: number) => ({
    initial: reduced ? (false as const) : { y: "112%" },
    animate: { y: "0%" },
    transition: { duration: 1, delay, ease: EASE },
  });

  return (
    <section
      ref={ref}
      id="inicio"
      className="studio-hero"
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse" || reduced) return;
        const el = e.currentTarget;
        const x = e.clientX / window.innerWidth - 0.5;
        const y = e.clientY / window.innerHeight - 0.5;
        el.style.setProperty("--tilt-x", `${x * 30}deg`);
        el.style.setProperty("--tilt-y", `${y * -24}deg`);
        el.style.setProperty("--glow-x", `${(x + 0.5) * 100}%`);
        el.style.setProperty("--glow-y", `${(y + 0.5) * 100}%`);
      }}
    >
      <div className="hero-light" aria-hidden="true" />
      <div className="editorial-wrap hero-inner">
        <motion.p className="hero-kicker" {...enter(0.1)}><span className="status-dot" /> Independente. Criativa. Digital.</motion.p>
        <h1 className="hero-headline">
          <span className="line"><motion.span {...line(0.15)}>Ideias que se </motion.span></span>
          <span className="line"><motion.span {...line(0.26)}><em>transformam </em></motion.span></span>
          <span className="line hero-indent"><motion.span {...line(0.37)}>em soluções<span className="hero-star" aria-hidden="true">✳</span> </motion.span></span>
          <span className="line hero-indent-2"><motion.span {...line(0.48)} className="text-accent">digitais.</motion.span></span>
        </h1>
        <motion.div className="hero-art" aria-hidden="true" style={{ y: reduced ? 0 : artY }}>
          <motion.div className="orbit-stage" initial={reduced ? false : { opacity: 0, scale: 0.75, rotate: -40 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ duration: 1.5, delay: 0.25, ease: EASE }}>
            <div className="orbit-tilt">
              <div className="orbit orbit-one"><i /></div>
              <div className="orbit orbit-two"><i /></div>
              <div className="orbit orbit-three"><i /></div>
              <div className="orbit-core" />
            </div>
          </motion.div>
          <span className="art-caption art-caption-top">Conexões que criam possibilidades</span>
          <span className="art-caption art-caption-bottom">Humano + digital</span>
        </motion.div>
        <motion.div className="hero-bottom" {...enter(0.7)}>
          <p>Desenvolvimento de sites, automações inteligentes e experiências digitais que ajudam negócios a crescer, se destacar e conquistar mais clientes.</p>
          <div className="hero-actions">
            <Magnetic><Link to="/#contact" className="studio-button">Vamos tirar sua ideia do papel <ArrowUpRight size={18} /></Link></Magnetic>
            <Link to="/projetos" className="studio-link">Conheça meus projetos <ArrowUpRight size={18} /></Link>
          </div>
        </motion.div>
        <div className="hero-footnote">
          <span>Design com intenção. Tecnologia com propósito.</span>
          <Link to="/#about" className="hero-scroll">Explore o próximo capítulo <ArrowDown size={16} /></Link>
          <span>Feira de Santana, Bahia · Brasil</span>
        </div>
      </div>
    </section>
  );
}
