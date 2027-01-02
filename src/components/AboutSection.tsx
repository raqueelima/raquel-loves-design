import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import portraitSmall from "@/assets/raquel-portrait-640.webp";
import portraitLarge from "@/assets/raquel-portrait-1100.webp";
import { EASE, Headline, Reveal, SectionLabel } from "./StudioElements";

export default function AboutSection() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [-28, 28]);
  const reduced = useReducedMotion();

  return (
    <section id="about" className="studio-section">
      <div className="editorial-wrap">
        <SectionLabel num="01">Além da interface</SectionLabel>
        <div className="about-grid">
          <div className="about-photo">
            {/* o observador fica no contêiner: um elemento 100% recortado nunca é considerado visível */}
            <motion.div ref={ref} initial={reduced ? false : "hidden"} whileInView="show" viewport={{ once: true, amount: 0.15 }}>
              <motion.div className="portrait-frame" variants={{ hidden: { clipPath: "inset(100% 0 0 0)" }, show: { clipPath: "inset(0% 0 0 0)" } }} transition={{ duration: 1.1, ease: EASE }}>
                <motion.img src={portraitLarge} srcSet={`${portraitSmall} 640w, ${portraitLarge} 1100w`} sizes="(max-width: 899px) 90vw, 520px" width={1100} height={1466} alt="Retrato de Raquel Lima, de óculos e cabelos cacheados" loading="lazy" decoding="async" style={{ y: reduced ? 0 : y }} />
              </motion.div>
            </motion.div>
            <p className="photo-note">Uma mente curiosa.<br /><em>Infinitas possibilidades.</em></p>
          </div>
          <div className="about-copy">
            <Headline className="studio-heading" lines={["Criatividade na essência.", <em>Tecnologia no olhar.</em>]} />
            <Reveal>
              <p className="about-lead">Sou Raquel Lima, estudante de Sistemas de Informação e profissional em desenvolvimento na área de tecnologia.</p>
              <p>Tenho interesse em explorar diferentes possibilidades da tecnologia, desde o desenvolvimento de sites e interfaces até automações e soluções que utilizam inteligência artificial.</p>
              <p>Gosto de transformar ideias em projetos funcionais, unindo criatividade, tecnologia e experiência do usuário.</p>
              <p>Atualmente, resido em Feira de Santana, Bahia, e desenvolvo projetos voltados à criação de soluções digitais e ao fortalecimento da presença online de profissionais e negócios.</p>
            </Reveal>
            <Reveal>
              <div className="about-signature">
                <span>Raquel Lima</span>
                <span>Tecnologia &<br />Soluções Digitais</span>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
