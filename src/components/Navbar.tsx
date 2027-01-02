import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu, Moon, Sun, X } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import logo from "@/assets/logo.png";

const navLinks = [
  { label: "Sobre", href: "/#about" },
  { label: "Projetos", href: "/projetos" },
  { label: "Serviços", href: "/#services" },
  { label: "Processo", href: "/#process" },
  { label: "Contato", href: "/#contact" },
];

const storedLight = () => {
  try { return localStorage.getItem("theme") === "light"; } catch { return false; }
};

export default function Navbar({ ready }: { ready: boolean }) {
  const location = useLocation();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");
  const [light, setLight] = useState(storedLight);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    document.documentElement.classList.toggle("light", light);
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", light ? "#faf9f8" : "#0a0a0a");
    try { localStorage.setItem("theme", light ? "light" : "dark"); } catch { /* armazenamento indisponível */ }
  }, [light]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
    setActive("");
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) setActive(e.target.id); }),
      { rootMargin: "-30% 0px -65% 0px" },
    );
    // espera a rota montar as seções
    const frame = requestAnimationFrame(() =>
      ["inicio", "about", "projects", "services", "process", "contact"].forEach((id) => {
        const el = document.getElementById(id);
        if (el) observer.observe(el);
      }),
    );
    return () => { cancelAnimationFrame(frame); observer.disconnect(); };
  }, [location.pathname, ready]); // as seções são remontadas quando a abertura termina

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        document.getElementById("menu-toggle")?.focus();
      }
      if (e.key !== "Tab" || !headerRef.current) return;
      // mantém o foco dentro do menu aberto
      const items = [...headerRef.current.querySelectorAll<HTMLElement>("a[href], button")].filter((el) => el.offsetParent !== null);
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    const wide = window.matchMedia("(min-width: 900px)");
    const onWide = () => { if (wide.matches) setOpen(false); };
    window.addEventListener("keydown", onKey);
    wide.addEventListener("change", onWide);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
      wide.removeEventListener("change", onWide);
    };
  }, [open]);

  const isActive = (href: string) =>
    href === "/projetos"
      ? location.pathname === "/projetos" || (location.pathname === "/" && active === "projects")
      : location.pathname === "/" && active === href.split("#")[1];

  return (
    <header ref={headerRef} className={`studio-nav ${scrolled || open ? "nav-scrolled" : ""}`}>
      <nav className="nav-inner" aria-label="Navegação principal">
        <Link to="/" className="brand">
          <img src={logo} alt="" width={40} height={40} />
          <span>Raquel Lima<small>Tecnologia & Soluções Digitais</small></span>
        </Link>
        <div className="desktop-nav">
          {navLinks.map((l) => (
            <Link key={l.href} to={l.href} className={isActive(l.href) ? "nav-active" : ""} aria-current={isActive(l.href) ? "location" : undefined}>{l.label}</Link>
          ))}
        </div>
        <div className="nav-controls">
          <button type="button" className="theme-control" onClick={() => setLight(!light)} aria-label={light ? "Ativar modo escuro" : "Ativar modo claro"}>
            {light ? <Moon size={18} /> : <Sun size={18} />}
          </button>
          <Link to="/#contact" className="nav-contact">Vamos conversar <ArrowUpRight size={16} /></Link>
          <button type="button" id="menu-toggle" className="mobile-menu-toggle" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="mobile-navigation" aria-label={open ? "Fechar menu" : "Abrir menu"}>
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>
      {open && (
        <div id="mobile-navigation" className="mobile-navigation">
          {navLinks.map((l, i) => (
            <Link key={l.href} to={l.href} onClick={() => setOpen(false)} style={{ animationDelay: `${i * 55}ms` }}>
              <span>0{i + 1}</span>{l.label}<ArrowUpRight size={22} />
            </Link>
          ))}
          <p>Feira de Santana, Bahia · Brasil</p>
        </div>
      )}
    </header>
  );
}
