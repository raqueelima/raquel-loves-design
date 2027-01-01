import { motion, useReducedMotion } from "motion/react";
import { useRef, type ReactNode } from "react";

export const Reveal = ({ children, className = "", delay = 0 }: { children: ReactNode; className?: string; delay?: number }) => {
  const reduced = useReducedMotion();
  return <motion.div className={className} initial={reduced ? false : { opacity: 0, y: 32 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.12 }} transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}>{children}</motion.div>;
};
export const SectionLabel = ({ num, children }: { num: string; children: ReactNode }) => <div className="section-label"><span>{num} / {children}</span><span className="section-rule" /><span aria-hidden="true">✳</span></div>;
export const Magnetic = ({ children }: { children: ReactNode }) => {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  return <div ref={ref} className="magnetic" onPointerMove={e => { if (reduced || e.pointerType !== "mouse") return; const r = e.currentTarget.getBoundingClientRect(); e.currentTarget.style.transform = `translate(${(e.clientX-r.left-r.width/2)*0.08}px, ${(e.clientY-r.top-r.height/2)*0.12}px)`; }} onPointerLeave={() => { if(ref.current) ref.current.style.transform="translate(0,0)"; }}>{children}</div>;
};
