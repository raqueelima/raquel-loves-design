import { ArrowDown, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "motion/react";
import { Magnetic } from "./StudioElements";

export default function HeroSection() {
  const reduced = useReducedMotion();
  const enter = (delay: number) => ({ initial: reduced ? false as const : { opacity: 0, y: 35 }, animate: { opacity: 1, y: 0 }, transition: { duration: 1, delay, ease: [0.22, 1, 0.36, 1] as [number,number,number,number] } });
  return <section className="studio-hero" onPointerMove={e => { if(e.pointerType !== 'mouse' || reduced) return; const r=e.currentTarget.getBoundingClientRect(); e.currentTarget.style.setProperty('--cursor-x',`${e.clientX-r.left}px`); e.currentTarget.style.setProperty('--cursor-y',`${e.clientY-r.top}px`); }}>
    <div className="hero-light" aria-hidden="true" />
    <div className="editorial-wrap hero-inner">
      <motion.div className="hero-topline" {...enter(0.1)}><span>RAQUEL LIMA <span className="text-accent">/</span> TECNOLOGIA & SOLUÇÕES DIGITAIS</span><span className="hidden md:block">CRIATIVIDADE ENCONTRA TECNOLOGIA</span></motion.div>
      <div className="hero-composition">
        <div className="hero-copy">
          <motion.p className="hero-kicker" {...enter(0.15)}><span className="status-dot" /> Independente. Criativa. Digital.</motion.p>
          <h1 className="hero-headline">
            <motion.span {...enter(0.25)}>Ideias que se</motion.span>
            <motion.span {...enter(0.4)}><em>transformam</em></motion.span>
            <motion.span className="hero-lastline" {...enter(0.55)}>em soluções<span className="hero-star" aria-hidden="true">✳</span></motion.span>
            <motion.span className="text-accent" {...enter(0.7)}>digitais.</motion.span>
          </h1>
        </div>
        <motion.div className="hero-art" aria-hidden="true" {...enter(0.35)}>
          <div className="orbit-shell"><div className="orbit orbit-one" /><div className="orbit orbit-two" /><div className="orbit orbit-three" /><div className="orbit-core" /><span className="orbit-cross">+</span></div>
          <span className="art-caption art-caption-top">[ CONEXÕES QUE CRIAM POSSIBILIDADES ]</span>
          <span className="art-caption art-caption-bottom">HUMANO + DIGITAL <span>↗</span></span>
          <span className="art-coordinate">12°15′ S · 38°57′ O</span>
        </motion.div>
      </div>
      <motion.div className="hero-bottom" {...enter(0.8)}>
        <a href="#about" className="hero-scroll"><ArrowDown size={18} /><span>Explore o próximo<br />capítulo</span></a>
        <div className="hero-description"><p>Desenvolvimento de sites, automações inteligentes e experiências digitais que ajudam negócios a crescer, se destacar e conquistar mais clientes.</p><div className="hero-actions"><Magnetic><a href="#contact" className="studio-button">Vamos tirar sua ideia do papel <ArrowUpRight size={17} /></a></Magnetic><Link to="/projetos" className="studio-link">Conheça meus projetos <ArrowUpRight size={16} /></Link></div></div>
      </motion.div>
      <div className="hero-footnote"><span>DESIGN COM INTENÇÃO. TECNOLOGIA COM PROPÓSITO.</span><span>FEIRA DE SANTANA, BAHIA · BRASIL</span></div>
    </div>
  </section>;
}
