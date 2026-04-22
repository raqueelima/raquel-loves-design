import { Mail, Linkedin, Instagram, ArrowUpRight } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const contacts = [
  {
    icon: Mail,
    label: "E-mail",
    value: "raqueelima1@gmail.com",
    href: "mailto:raqueelima1@gmail.com",
    ariaLabel: "Enviar e-mail para Raquel Lima",
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    value: "/in/raquel-lima",
    href: "https://www.linkedin.com/in/raquel-lima-a72046269/",
    ariaLabel: "Perfil do LinkedIn de Raquel Lima",
  },
  {
    icon: Instagram,
    label: "Instagram",
    value: "@raquelima.ux",
    href: "https://instagram.com/raquelima.ux",
    ariaLabel: "Perfil do Instagram de Raquel Lima",
  },
];

const ContactSection = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="contact" className="relative py-32 md:py-40 noise-bg overflow-hidden">
      <div ref={ref} className="max-w-editorial mx-auto px-6 md:px-16">
        {/* Header */}
        <div className={`flex items-baseline gap-6 mb-16 md:mb-20 scroll-hidden ${isVisible ? "scroll-visible" : ""}`}>
          <span className="font-mono text-xs uppercase tracking-[0.25em] text-accent">(05)</span>
          <span className="label-eyebrow">Contato</span>
          <div className="flex-1 h-px bg-border" />
        </div>

        <div className="grid md:grid-cols-12 gap-12">
          {/* Big statement */}
          <div className={`md:col-span-7 scroll-hidden ${isVisible ? "scroll-visible" : ""}`}>
            <h2 className="display-tight text-5xl md:text-7xl lg:text-8xl mb-8">
              Vamos criar<br />
              algo <span className="display-italic gradient-text">memorável</span>?
            </h2>
            <p className="font-body text-lg md:text-xl text-muted-foreground max-w-lg leading-relaxed">
              Tem um projeto em mente, uma colaboração ou só quer trocar ideias sobre design? Adoraria conversar.
            </p>

            <a
              href="mailto:raqueelima1@gmail.com"
              className="group inline-flex items-baseline gap-3 mt-10 font-display text-2xl md:text-3xl link-underline"
            >
              raqueelima1@gmail.com
              <ArrowUpRight size={20} className="text-accent transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
            </a>
          </div>

          {/* Contact list */}
          <div className={`md:col-span-4 md:col-start-9 scroll-hidden ${isVisible ? "scroll-visible" : ""}`} style={{ transitionDelay: isVisible ? "200ms" : "0ms" }}>
            <p className="label-eyebrow mb-6">Em outros lugares</p>
            <ul className="space-y-1">
              {contacts.map((c) => (
                <li key={c.label}>
                  <a
                    href={c.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={c.ariaLabel}
                    className="group flex items-center justify-between py-4 border-b border-border hover:border-accent transition-colors duration-300"
                  >
                    <div className="flex items-center gap-4">
                      <c.icon size={16} className="text-muted-foreground group-hover:text-accent transition-colors" aria-hidden="true" />
                      <div>
                        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">{c.label}</p>
                        <p className="font-body text-base text-foreground">{c.value}</p>
                      </div>
                    </div>
                    <ArrowUpRight
                      size={16}
                      className="text-foreground/30 group-hover:text-accent group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
                    />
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
