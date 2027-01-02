import { useEffect, useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion, useScroll } from "motion/react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import Intro, { INTRO_MS } from "./Intro";

const SITE = "https://raquelima.vercel.app";
const META: Record<string, { title: string; description: string }> = {
  "/": {
    title: "Raquel Lima | Tecnologia & Soluções Digitais",
    description: "Desenvolvimento de sites, automações inteligentes, inteligência artificial e experiências digitais. Conheça os projetos de Raquel Lima.",
  },
  "/projetos": {
    title: "Projetos | Raquel Lima",
    description: "Projetos de Raquel Lima em web design, UX/UI e produto digital.",
  },
};

export default function StudioLayout() {
  const reduced = useReducedMotion();
  const location = useLocation();
  const [intro, setIntro] = useState(
    () => !location.hash && !window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    if (!intro) return;
    const timer = window.setTimeout(() => setIntro(false), INTRO_MS);
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setIntro(false); };
    window.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("keydown", onKey);
    };
  }, [intro]);

  useEffect(() => {
    const meta = META[location.pathname] ?? { title: "Página não encontrada | Raquel Lima", description: META["/"].description };
    document.title = meta.title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", meta.description);
    document.querySelector('link[rel="canonical"]')?.setAttribute("href", SITE + location.pathname);
  }, [location.pathname]);

  useEffect(() => {
    if (!location.hash) {
      window.scrollTo({ top: 0, behavior: "instant" });
      return;
    }
    const frame = requestAnimationFrame(() =>
      document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: reduced ? "instant" : "smooth" }),
    );
    return () => cancelAnimationFrame(frame);
  }, [location.pathname, location.hash, location.key, reduced]);

  return (
    <>
      <AnimatePresence>
        {intro && <Intro onSkip={() => setIntro(false)} />}
      </AnimatePresence>
      <div {...(intro ? { inert: "" } : {})}>
        <a className="skip-content" href="#conteudo">Pular para o conteúdo</a>
        <motion.div className="scroll-progress" style={{ scaleX: scrollYProgress }} aria-hidden="true" />
        <Navbar />
        {/* a chave reinicia as animações de entrada depois da introdução e a cada rota */}
        <div key={`${location.pathname}-${intro}`}>
          <Outlet />
        </div>
        <Footer />
      </div>
    </>
  );
}
