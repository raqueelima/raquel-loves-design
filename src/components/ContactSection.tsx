import { ArrowUpRight, MessageCircle } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const WHATSAPP_URL =
  "https://wa.me/5575982851592?text=" +
  encodeURIComponent("Olá Raquel, vi seu portfólio e gostaria de solicitar um orçamento.");

const socials = [
  { label: "LinkedIn", value: "linkedin.com/in/raqueelima", href: "https://www.linkedin.com/in/raquel-lima-a72046269/" },
  { label: "Instagram", value: "@raquelima.ux", href: "https://instagram.com/raquelima.ux" },
  { label: "WhatsApp", value: "Solicitar orçamento", href: WHATSAPP_URL },
  { label: "E-mail", value: "contatoraquelimaux@gmail.com", href: "mailto:contatoraquelimaux@gmail.com" },
];

const ContactSection = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="contact" className="relative py-32 md:py-40 noise-bg overflow-hidden">
      <div ref={ref} className="max-w-editorial mx-auto px-6 md:px-16">
        <div className={`flex items-baseline gap-6 mb-12 scroll-hidden ${isVisible ? "scroll-visible" : ""}`}>
          <span className="font-mono text-[11px] uppercase tracking-[0.3em] text-accent">06 / Contato</span>
          <div className="flex-1 h-px bg-border" />
        </div>

        <div className={`scroll-hidden ${isVisible ? "scroll-visible" : ""}`} style={{ transitionDelay: isVisible ? "100ms" : "0ms" }}>
          <p className="label-eyebrow mb-6 text-accent">Vamos conversar</p>
          <h2 className="display-tight text-5xl md:text-7xl lg:text-[8rem] font-light leading-[0.95] mb-16">
            Pronta para<br />
            <span className="display-italic">criar algo<br />incrível?</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-12 gap-12 mt-16">
          {/* Left CTA block */}
          <div className={`md:col-span-5 md:border-r md:border-border md:pr-12 scroll-hidden ${isVisible ? "scroll-visible" : ""}`} style={{ transitionDelay: isVisible ? "200ms" : "0ms" }}>
            <p className="font-body text-base text-muted-foreground leading-relaxed mb-8 max-w-md">
              Estou disponível para projetos freelance, colaborações criativas e novas oportunidades. Entre em contato — vamos criar algo memorável juntas.
            </p>
            <a
              href="mailto:contatoraquelimaux@gmail.com"
              className="inline-block link-underline font-display text-xl md:text-2xl mb-8"
            >
              contatoraquelimaux@gmail.com
            </a>
            <div>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 px-6 py-3 border border-accent text-accent rounded-full font-mono text-[11px] uppercase tracking-[0.3em] hover:bg-accent hover:text-accent-foreground transition-all duration-300"
              >
                <MessageCircle size={14} /> Solicitar orçamento via WhatsApp
              </a>
            </div>
          </div>

          {/* Right - socials */}
          <div className={`md:col-span-6 md:col-start-7 scroll-hidden ${isVisible ? "scroll-visible" : ""}`} style={{ transitionDelay: isVisible ? "300ms" : "0ms" }}>
            <p className="label-eyebrow mb-6">Redes sociais</p>
            <ul>
              {socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target={s.href.startsWith("http") ? "_blank" : undefined}
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between py-5 border-b border-border hover:border-accent transition-colors duration-300"
                  >
                    <span className="font-display text-lg md:text-xl">{s.label}</span>
                    <span className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.25em] text-muted-foreground group-hover:text-accent transition-colors">
                      {s.value}
                      <ArrowUpRight size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
