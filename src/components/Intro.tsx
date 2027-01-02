import { useEffect, useRef } from "react";
import { motion } from "motion/react";
import logo from "@/assets/logo.png";
import { EASE } from "./StudioElements";

export const INTRO_MS = 3400;

const orbits = [
  { rotate: -24, ry: 62, color: "hsl(268 90% 78%)", delay: 0.1, dur: 7 },
  { rotate: 28, ry: 48, color: "hsl(330 95% 70%)", delay: 0.3, dur: 9 },
];

/** Abertura: duas órbitas finas se desenham ao redor do monograma e o nome surge letra por letra. */
export default function Intro({ onSkip }: { onSkip: () => void }) {
  const dialogRef = useRef<HTMLDivElement>(null);
  // foca o diálogo, sem desenhar um contorno no botão; o Tab chega nele em seguida
  useEffect(() => dialogRef.current?.focus({ preventScroll: true }), []);

  return (
    <motion.div ref={dialogRef} tabIndex={-1} className="studio-intro" role="dialog" aria-modal="true" aria-label="Apresentação de Raquel Lima" exit={{ opacity: 0, filter: "blur(10px)" }} transition={{ duration: 0.8, ease: EASE }}>
      <div className="intro-mark">
      <svg className="intro-orbits" viewBox="-200 -200 400 400" aria-hidden="true">
        {orbits.map((o) => {
          const path = `M -170 0 a 170 ${o.ry} 0 1 0 340 0 a 170 ${o.ry} 0 1 0 -340 0`;
          return (
            <g key={o.rotate} transform={`rotate(${o.rotate})`}>
              <motion.path d={path} fill="none" stroke={o.color} strokeWidth="0.8" initial={{ pathLength: 0, opacity: 0 }} animate={{ pathLength: 1, opacity: 0.65 }} transition={{ duration: 2, delay: o.delay, ease: [0.65, 0, 0.35, 1] }} />
              <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: o.delay + 1.2, duration: 0.6 }}>
                <circle r="3" fill={o.color} className="intro-spark">
                  <animateMotion dur={`${o.dur}s`} repeatCount="indefinite" path={path} />
                </circle>
              </motion.g>
            </g>
          );
        })}
      </svg>
      <motion.img src={logo} alt="" width={80} height={80} className="intro-logo" initial={{ opacity: 0, scale: 0.88 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.4, delay: 0.25, ease: EASE }} />
      </div>
      <div className="intro-text" aria-hidden="true">
        <p className="intro-name">
          {[..."Raquel Lima"].map((c, i) => (
            <motion.span key={i} initial={{ opacity: 0, y: "0.5em", filter: "blur(8px)" }} animate={{ opacity: 1, y: "0em", filter: "blur(0px)" }} transition={{ duration: 0.9, delay: 0.8 + i * 0.06, ease: EASE }}>
              {c === " " ? "\u00a0" : c}
            </motion.span>
          ))}
        </p>
        <motion.span className="intro-rule" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 1.2, delay: 1.5, ease: EASE }} />
        <motion.p className="intro-sub" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 1.8 }}>Tecnologia & Soluções Digitais</motion.p>
      </div>
      <button type="button" onClick={onSkip} className="intro-skip">Pular introdução</button>
    </motion.div>
  );
}
