import { useState } from "react";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { Headline, Magnetic, Reveal, SectionLabel } from "./StudioElements";

const EMAIL = "contatoraquelimatech@gmail.com";
export const WHATSAPP_URL = "https://wa.me/5575982851592?text=" + encodeURIComponent("Olá Raquel, conheci seu portfólio e gostaria de conversar sobre um projeto.");
export const socials = [
  { label: "E-mail", value: EMAIL, href: `mailto:${EMAIL}` },
  { label: "Instagram", value: "@raquelima.tech", href: "https://instagram.com/raquelima.tech" },
  { label: "LinkedIn", value: "linkedin.com/in/raqueelima", href: "https://www.linkedin.com/in/raqueelima" },
];

export default function ContactSection() {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");
  const copy = async () => {
    try { await navigator.clipboard.writeText(EMAIL); setStatus("copied"); }
    catch { setStatus("failed"); }
    window.setTimeout(() => setStatus("idle"), 3000);
  };

  return (
    <section id="contact" className="studio-section contact-section">
      <div className="editorial-wrap">
        <SectionLabel num="06">O próximo capítulo</SectionLabel>
        <Headline className="contact-headline" lines={["Vamos construir", <em>algo incrível?</em>]} />
        <div className="contact-bottom">
          <Reveal>
            <p>Tem uma ideia, precisa de um site ou quer automatizar processos do seu negócio? Vamos conversar e transformar seu projeto em realidade.</p>
            <div className="contact-actions">
              <Magnetic><a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="studio-button">Solicitar orçamento <ArrowUpRight size={18} /></a></Magnetic>
              <button type="button" className="studio-link" onClick={copy}>
                {status === "copied" ? <>E-mail copiado <Check size={17} /></> : <>Copiar e-mail <Copy size={17} /></>}
              </button>
            </div>
            <p className="copy-status" role="status">
              {status === "failed" ? `Não foi possível copiar. O endereço é ${EMAIL}.` : status === "copied" ? <span className="sr-only">E-mail copiado.</span> : ""}
            </p>
          </Reveal>
          <Reveal className="contact-socials">
            {socials.map((s) => {
              const external = s.href.startsWith("http");
              return (
                <a key={s.label} href={s.href} target={external ? "_blank" : undefined} rel={external ? "noopener noreferrer" : undefined}>
                  <span>{s.label}<small>{s.value}</small></span>
                  <ArrowUpRight size={22} />
                </a>
              );
            })}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
