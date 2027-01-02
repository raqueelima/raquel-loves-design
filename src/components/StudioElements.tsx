import { motion, useReducedMotion } from "motion/react";
import { useRef, type ReactNode } from "react";

export const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const Reveal = ({ children, className = "", delay = 0 }: { children: ReactNode; className?: string; delay?: number }) => {
  const reduced = useReducedMotion();
  return (
    <motion.div className={className} initial={reduced ? false : { opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: 0.8, delay, ease: EASE }}>
      {children}
    </motion.div>
  );
};

/** Título que sobe linha por linha, como uma máscara. */
export const Headline = ({ lines, as = "h2", className = "" }: { lines: ReactNode[]; as?: "h1" | "h2"; className?: string }) => {
  const reduced = useReducedMotion();
  const Tag = as === "h1" ? motion.h1 : motion.h2;
  return (
    <Tag className={className} initial={reduced ? false : "hidden"} whileInView="show" viewport={{ once: true, amount: 0.3 }} transition={{ staggerChildren: 0.11 }}>
      {lines.map((line, i) => (
        <span className="line" key={i}>
          <motion.span variants={{ hidden: { y: "112%" }, show: { y: "0%" } }} transition={{ duration: 0.9, ease: EASE }}>
            {line}
          </motion.span>{" "}
        </span>
      ))}
    </Tag>
  );
};

export const SectionLabel = ({ num, children }: { num: string; children: ReactNode }) => (
  <div className="section-label">
    <span>{num} / {children}</span>
    <span className="section-rule" />
    <span aria-hidden="true" className="section-star">✳</span>
  </div>
);

export const Magnetic = ({ children }: { children: ReactNode }) => {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  return (
    <div
      ref={ref}
      className="magnetic"
      onPointerMove={(e) => {
        if (reduced || e.pointerType !== "mouse" || !ref.current) return;
        const r = ref.current.getBoundingClientRect();
        ref.current.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.1}px, ${(e.clientY - r.top - r.height / 2) * 0.18}px)`;
      }}
      onPointerLeave={() => { if (ref.current) ref.current.style.transform = ""; }}
    >
      {children}
    </div>
  );
};
