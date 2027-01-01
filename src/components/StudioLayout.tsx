import { useEffect, useRef, useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import logo from "@/assets/logo.png";

let introSeen = false;
export default function StudioLayout() {
  const reduced = useReducedMotion();
  const [intro, setIntro] = useState(() => !introSeen && !window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const location = useLocation();
  const mainRef = useRef<HTMLDivElement>(null);
  const skipRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!intro) return;
    introSeen = true;
    skipRef.current?.focus();
    const timer = window.setTimeout(() => setIntro(false), 1900);
    return () => window.clearTimeout(timer);
  }, [intro]);
  useEffect(() => {
    document.title = location.pathname === "/projetos" ? "Projetos | Raquel Lima — Tecnologia & Soluções Digitais" : "Raquel Lima | Tecnologia & Soluções Digitais";
    if (location.hash) requestAnimationFrame(() => document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: reduced ? "instant" : "smooth" }));
    else window.scrollTo({ top: 0, behavior: "instant" });
  }, [location.pathname, location.hash, reduced]);
  return <>
    <AnimatePresence onExitComplete={() => mainRef.current?.focus({ preventScroll: true })}>
      {intro && <motion.div className="studio-intro" role="dialog" aria-modal="true" aria-label="Apresentação de Raquel Lima" exit={{ opacity: 0, y: "-8%" }} transition={{ duration: 0.5 }}>
        <div className="intro-halo" aria-hidden="true" />
        <motion.img src={logo} alt="Logo original de Raquel Lima" initial={{ opacity: 0, scale: 0.85 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.9 }} />
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}>RAQUEL LIMA <span>Tecnologia & Soluções Digitais</span></motion.p>
        <button ref={skipRef} onClick={() => setIntro(false)} className="intro-skip">Pular introdução ↗</button>
      </motion.div>}
    </AnimatePresence>
    <div {...(intro ? { inert: "" } : {})}>
      <a className="skip-content" href="#conteudo">Pular para o conteúdo</a>
      <Navbar />
      <motion.div ref={mainRef} tabIndex={-1} key={location.pathname} initial={reduced ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}><Outlet /></motion.div>
      <Footer />
    </div>
  </>;
}
