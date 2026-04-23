import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import logo from "@/assets/logo.png";

const navLinks = [
  { label: "Sobre", href: "/#about" },
  { label: "Projetos", href: "/projetos" },
  { label: "Processo", href: "/#process" },
  { label: "Serviços", href: "/#services" },
  { label: "Contato", href: "/#contact" },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const location = useLocation();
  const [light, setLight] = useState(() => {
    if (typeof window !== "undefined") {
      return localStorage.getItem("theme") === "light";
    }
    return false;
  });

  useEffect(() => {
    document.documentElement.classList.toggle("light", light);
    localStorage.setItem("theme", light ? "light" : "dark");
  }, [light]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (location.pathname !== "/") return;
    const ids = ["about", "services", "projects", "process", "contact"];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActiveSection(e.target.id);
        });
      },
      { threshold: 0.3, rootMargin: "-80px 0px 0px 0px" }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [location.pathname]);

  const isActive = (href: string) => {
    if (href === "/projetos") return location.pathname === "/projetos";
    const id = href.split("#")[1];
    return location.pathname === "/" && activeSection === id;
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? "bg-background/80 backdrop-blur-xl border-b border-border/40" : "bg-transparent"
      }`}
    >
      <div className="max-w-editorial mx-auto flex items-center justify-between py-5 px-6 md:px-10">
        <Link to="/" className="flex items-center gap-3 group" aria-label="Página inicial">
          <span className="w-10 h-10 rounded-md border border-border flex items-center justify-center bg-background/40 backdrop-blur transition-all group-hover:border-accent">
            <img src={logo} alt="Logo Raquel Lima" className="w-6 h-6" />
          </span>
          <span className="font-mono text-[11px] uppercase tracking-[0.3em] text-foreground">
            Raquel Lima
          </span>
        </Link>

        <ul className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => {
            const active = isActive(link.href);
            const isRoute = link.href.startsWith("/projetos");
            const Cmp: any = isRoute ? Link : "a";
            const props = isRoute ? { to: link.href } : { href: link.href };
            return (
              <li key={link.href}>
                <Cmp
                  {...props}
                  className={`font-mono text-[11px] uppercase tracking-[0.3em] transition-colors duration-300 ${
                    active ? "text-accent" : "text-foreground/70 hover:text-foreground"
                  }`}
                >
                  {link.label}
                </Cmp>
              </li>
            );
          })}
          <li>
            <button
              onClick={() => setLight(!light)}
              className="flex items-center gap-3 group"
              aria-label={light ? "Ativar modo escuro" : "Ativar modo claro"}
            >
              <span className="relative w-10 h-5 rounded-full border border-border bg-muted">
                <span
                  className={`absolute top-1/2 -translate-y-1/2 w-3.5 h-3.5 rounded-full bg-accent transition-all duration-300 ${
                    light ? "left-[22px]" : "left-1"
                  }`}
                />
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground group-hover:text-foreground transition-colors">
                {light ? "Claro" : "Escuro"}
              </span>
            </button>
          </li>
        </ul>

        <div className="flex items-center gap-3 md:hidden">
          <button
            onClick={() => setLight(!light)}
            className="w-10 h-5 rounded-full border border-border bg-muted relative"
            aria-label={light ? "Ativar modo escuro" : "Ativar modo claro"}
          >
            <span
              className={`absolute top-1/2 -translate-y-1/2 w-3.5 h-3.5 rounded-full bg-accent transition-all duration-300 ${
                light ? "left-[22px]" : "left-1"
              }`}
            />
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
            {navLinks.map((link) => {
              const isRoute = link.href.startsWith("/projetos");
              const Cmp: any = isRoute ? Link : "a";
              const props = isRoute ? { to: link.href } : { href: link.href };
              return (
                <li key={link.href} className="border-b border-border/40 last:border-0">
                  <Cmp
                    {...props}
                    className="flex items-center justify-between px-6 py-4 font-mono text-xs uppercase tracking-[0.25em]"
                    onClick={() => setMobileOpen(false)}
                  >
                    {link.label}
                    <span className="font-display italic text-accent">→</span>
                  </Cmp>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
