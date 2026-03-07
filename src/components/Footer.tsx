import logo from "@/assets/logo.png";

const Footer = () => {
  return (
    <footer className="py-8 border-t border-border/50">
      <div className="container mx-auto px-6 flex flex-col items-center gap-3">
        <img src={logo} alt="Logo Raquel Lima" className="w-8 h-8 rounded-lg" />
        <p className="font-body text-sm text-muted-foreground">
          © 2026 Raquel Lima – UX/UI Designer
        </p>
      </div>
    </footer>
  );
};

export default Footer;
