import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import logo from "@/assets/logo.png";
import { EASE } from "./StudioElements";

export const INTRO_MS = 3200;
const NAME = "RAQUEL LIMA";
const GLYPHS = "01<>/{}[]#*+=";
const STEPS = ["carregando ideias", "conectando design e código", "ativando interface", "tudo pronto"];

type Dot = { x: number; y: number; z: number; sx: number; sy: number; pink: boolean; ring: boolean };

/** Partículas espalhadas que se juntam em uma esfera com anel, como a órbita do topo. */
function useParticles(canvasRef: React.RefObject<HTMLCanvasElement>) {
  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = window.innerWidth;
    const h = window.innerHeight;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.scale(dpr, dpr);
    const count = w < 700 ? 360 : 700;
    const radius = Math.min(w, h) * 0.24;
    const dots: Dot[] = Array.from({ length: count }, (_, i) => {
      const ring = i % 3 === 0;
      const a = Math.random() * Math.PI * 2;
      const t = Math.acos(2 * Math.random() - 1);
      const r = ring ? radius * (1.55 + Math.random() * 0.16) : radius;
      return {
        x: ring ? Math.cos(a) * r : r * Math.sin(t) * Math.cos(a),
        y: ring ? (Math.random() - 0.5) * 6 : r * Math.cos(t),
        z: ring ? Math.sin(a) * r : r * Math.sin(t) * Math.sin(a),
        sx: (Math.random() - 0.5) * w * 1.6,
        sy: (Math.random() - 0.5) * h * 1.6,
        pink: Math.random() < 0.3,
        ring,
      };
    });
    const start = performance.now();
    let frame = 0;
    const draw = (now: number) => {
      const elapsed = now - start;
      const join = 1 - Math.pow(1 - Math.min(elapsed / 1600, 1), 4);
      const burst = Math.max(0, (elapsed - (INTRO_MS - 450)) / 450);
      const spin = elapsed * 0.0007;
      const tilt = 0.38;
      ctx.clearRect(0, 0, w, h);
      for (const d of dots) {
        const s = d.ring ? spin * 1.6 : spin;
        const x = d.x * Math.cos(s) - d.z * Math.sin(s);
        const z = d.x * Math.sin(s) + d.z * Math.cos(s);
        const y = d.y * Math.cos(tilt) - z * Math.sin(tilt);
        const depth = d.y * Math.sin(tilt) + z * Math.cos(tilt);
        const p = 700 / (700 - depth);
        const scale = p * (1 + burst * burst * 3);
        const px = w / 2 + d.sx * (1 - join) + x * scale * join;
        const py = h * 0.42 + d.sy * (1 - join) + y * scale * join;
        ctx.globalAlpha = Math.max(0, Math.min(1, 0.25 + (depth / radius + 1) * 0.32)) * (1 - Math.min(burst, 1));
        ctx.fillStyle = d.pink ? "#fa6bb0" : "#c494f8";
        ctx.fillRect(px, py, 1.8 * p, 1.8 * p);
      }
      if (elapsed < INTRO_MS + 700) frame = requestAnimationFrame(draw);
    };
    frame = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(frame);
  }, [canvasRef]);
}

export default function Intro({ onSkip }: { onSkip: () => void }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const skipRef = useRef<HTMLButtonElement>(null);
  const [progress, setProgress] = useState(0);
  useParticles(canvasRef);

  useEffect(() => {
    skipRef.current?.focus();
    const start = performance.now();
    const timer = window.setInterval(() => setProgress(Math.min(100, Math.round(((performance.now() - start) / (INTRO_MS - 500)) * 100))), 45);
    return () => window.clearInterval(timer);
  }, []);

  // o nome é "decodificado" da esquerda para a direita
  const solved = Math.floor((progress / 75) * NAME.length);
  const name = [...NAME].map((c, i) => (c === " " || i < solved ? c : GLYPHS[(i * 7 + progress) % GLYPHS.length])).join("");

  return (
    <motion.div className="studio-intro" role="dialog" aria-modal="true" aria-label="Apresentação de Raquel Lima" exit={{ clipPath: "inset(50% 0 50% 0)" }} transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}>
      <div className="intro-floor" aria-hidden="true" />
      <div className="intro-scan" aria-hidden="true" />
      <canvas ref={canvasRef} aria-hidden="true" />
      <div className="intro-hud" aria-hidden="true"><i /><i /><i /><i /></div>
      <motion.img src={logo} alt="" width={88} height={88} className="intro-logo" initial={{ opacity: 0, scale: 0.3 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.9, duration: 0.8, ease: EASE }} />
      <div className="intro-text" aria-hidden="true">
        <p className="intro-name">{name}</p>
        <p className="intro-sub">Tecnologia & Soluções Digitais</p>
        <div className="intro-bar"><span style={{ transform: `scaleX(${progress / 100})` }} /></div>
        <p className="intro-step"><span>{STEPS[Math.min(STEPS.length - 1, Math.floor(progress / 34))]}</span><span>{progress}%</span></p>
      </div>
      <button ref={skipRef} type="button" onClick={onSkip} className="intro-skip">Pular introdução</button>
    </motion.div>
  );
}
