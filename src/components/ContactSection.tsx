import { Mail, Linkedin, Instagram } from "lucide-react";

const contacts = [
  {
    icon: Mail,
    label: "E-mail",
    value: "raqueelima1@gmail.com",
    href: "mailto:raqueelima1@gmail.com",
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    value: "/in/raquel-lima",
    href: "https://www.linkedin.com/in/raquel-lima-a72046269/",
  },
  {
    icon: Instagram,
    label: "Instagram",
    value: "@raquelima.ux",
    href: "https://instagram.com/raquelima.ux",
  },
];

const ContactSection = () => {
  return (
    <section id="contact" className="py-24 gradient-lilac-pink">
      <div className="container mx-auto px-6 max-w-2xl text-center">
        <p className="font-body text-sm tracking-[0.2em] uppercase text-accent mb-3">Contato</p>
        <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">
          Vamos trabalhar juntos 💌
        </h2>
        <p className="font-body text-muted-foreground mb-12">
          Fique à vontade para entrar em contato — adoraria me conectar!
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-5">
          {contacts.map((contact) => (
            <a
              key={contact.label}
              href={contact.href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 bg-background/80 backdrop-blur-sm rounded-2xl px-6 py-4 border border-border/50 shadow-sm hover:shadow-md hover:scale-105 transition-all duration-300 w-full sm:w-auto"
            >
              <contact.icon size={20} className="text-accent" />
              <div className="text-left">
                <p className="font-body text-xs text-muted-foreground">{contact.label}</p>
                <p className="font-body text-sm font-medium text-foreground">{contact.value}</p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
