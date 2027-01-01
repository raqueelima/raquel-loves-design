import { motion, useScroll, useTransform, useReducedMotion } from "motion/react";
import { useRef } from "react";
import portrait from "@/assets/raquel-portrait.jpg";
import { Reveal, SectionLabel } from "./StudioElements";
export default function AboutSection() {
  const ref=useRef<HTMLDivElement>(null);
  const { scrollYProgress }=useScroll({ target:ref, offset:["start end","end start"] });
  const y=useTransform(scrollYProgress,[0,1],[-18,18]);
  const reduced=useReducedMotion();
  return <section id="about" className="studio-section"><div className="editorial-wrap">
    <SectionLabel num="01">Além da interface</SectionLabel>
    <div className="about-grid">
      <Reveal className="about-photo"><div ref={ref} className="portrait-frame"><motion.img src={portrait} alt="Raquel Lima, estudante de Sistemas de Informação e profissional de tecnologia" loading="lazy" style={{ y:reduced ? 0:y }} /><span className="portrait-caption">RAQUEL LIMA / FEIRA DE SANTANA, BA</span></div><p className="photo-note">Uma mente curiosa.<br /><em>Infinitas possibilidades.</em></p></Reveal>
      <div className="about-copy"><Reveal><p className="label-eyebrow text-accent">A pessoa por trás das ideias</p><h2 className="studio-heading">Criatividade na essência.<br /><em>Tecnologia no olhar.</em></h2></Reveal>
        <Reveal delay={0.15}><p className="about-lead">Sou Raquel Lima, estudante de Sistemas de Informação e profissional em desenvolvimento na área de tecnologia.</p><p>Tenho interesse em explorar diferentes possibilidades da tecnologia, desde o desenvolvimento de sites e interfaces até automações e soluções que utilizam inteligência artificial.</p><p>Gosto de transformar ideias em projetos funcionais, unindo criatividade, tecnologia e experiência do usuário.</p><p>Atualmente, resido em Feira de Santana, Bahia, e desenvolvo projetos voltados à criação de soluções digitais e ao fortalecimento da presença online de profissionais e negócios.</p></Reveal>
        <Reveal><div className="about-signature"><span>Raquel Lima</span><span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Tecnologia &<br />Soluções Digitais</span></div></Reveal>
      </div>
    </div>
  </div></section>;
}
