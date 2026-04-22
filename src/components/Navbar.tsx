import { useState, useEffect } from "react";
import { Menu, X, Sun, Moon } from "lucide-react";
import logo from "@/assets/logo.png";

const navLinks = [
  { label: "Sobre", href: "#about", num: "01" },
  { label: "Serviços", href: "#services", num: "02" },
  { label: "Projetos", href: "#projects", num: "03" },
  { label: "Processo", href: "#process", num: "04" },
  { label: "Contato", href: "#contact", num: "05" },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const [dark, setDark] = useState(() => {
    if (typeof window !== "undefined") {
      return localStorage.getItem("theme") === "dark";
    }
    return false;
  });

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    localStorage.setItem("theme", dark ? "dark" : "light");
  }, [dark]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = navLinks.map((l) => l.href.slice(1));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { threshold: 0.3, rootMargin: "-80px 0px 0px 0px" }
    );
    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? "bg-background/70 backdrop-blur-xl border-b border-border/40" : "bg-transparent"
      }`}
    >
      <div className="max-w-editorial mx-auto flex items-center justify-between py-5 px-6 md:px-10">
        <a href="#" className="flex items-center gap-3 group">
          <img src={logo} alt="Logo Raquel Lima" className="w-8 h-8 transition-transform group-hover:rotate-12" />
          <span className="font-display text-lg font-medium tracking-tight">
            Raquel Lima
          </span>
        </a>

        <ul className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => {
            const active = activeSection === link.href.slice(1);
            return (
              <li key={link.href}>
                <a
                  href={link.href}
                  className={`group flex items-center gap-1.5 px-4 py-2 rounded-full font-body text-sm font-medium transition-all duration-300 ${
                    active
                      ? "bg-foreground text-background"
                      : "text-foreground/70 hover:text-foreground hover:bg-muted"
                  }`}
                >
                  <span className={`font-mono text-[10px] ${active ? "text-background/60" : "text-muted-foreground"}`}>
                    {link.num}
                  </span>
                  <span>{link.label}</span>
                </a>
              </li>
            );
          })}
          <li className="ml-2">
            <button
              onClick={() => setDark(!dark)}
              className="p-2.5 rounded-full border border-border hover:border-accent hover:text-accent transition-all duration-300"
              aria-label={dark ? "Ativar modo claro" : "Ativar modo escuro"}
            >
              {dark ? <Sun size={16} /> : <Moon size={16} />}
            </button>
          </li>
        </ul>

        <div className="flex items-center gap-2 md:hidden">
          <button
            onClick={() => setDark(!dark)}
            className="p-2.5 rounded-full border border-border"
            aria-label={dark ? "Ativar modo claro" : "Ativar modo escuro"}
          >
            {dark ? <Sun size={16} /> : <Moon size={16} />}
          </button>
          <button
            className="p-2.5 rounded-full border border-border"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Menu"
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden bg-background/95 backdrop-blur-xl border-t border-border">
          <ul className="flex flex-col py-4">
            {navLinks.map((link) => (
              <li key={link.href} className="border-b border-border/40 last:border-0">
                <a
                  href={link.href}
                  className="flex items-center justify-between px-6 py-4 font-body text-base"
                  onClick={() => setMobileOpen(false)}
                >
                  <span className="flex items-center gap-3">
                    <span className="font-mono text-xs text-muted-foreground">{link.num}</span>
                    {link.label}
                  </span>
                  <span className="font-display italic text-accent">→</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
