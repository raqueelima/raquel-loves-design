const HeroSection = () => {
  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20">
      {/* Background decorations */}
      <div className="absolute top-20 right-10 w-72 h-72 rounded-full bg-lilac-soft opacity-60 blur-3xl animate-float" />
      <div className="absolute bottom-20 left-10 w-96 h-96 rounded-full bg-pink-soft opacity-40 blur-3xl animate-float" style={{ animationDelay: "1.5s" }} />

      <div className="container mx-auto px-6 text-center relative z-10">
        <p className="font-body text-sm tracking-[0.3em] uppercase text-muted-foreground mb-4 opacity-0 animate-fade-up" style={{ animationDelay: "0.1s" }}>
          Portfolio
        </p>
        <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-bold mb-4 opacity-0 animate-fade-up" style={{ animationDelay: "0.2s" }}>
          Raquel <span className="gradient-text">Lima</span>
        </h1>
        <p className="font-body text-lg md:text-xl text-muted-foreground mb-2 opacity-0 animate-fade-up" style={{ animationDelay: "0.35s" }}>
          UX/UI Designer in training
        </p>
        <p className="font-body text-base text-muted-foreground max-w-lg mx-auto mb-10 opacity-0 animate-fade-up" style={{ animationDelay: "0.45s" }}>
          Information Systems student passionate about creating intuitive and beautiful digital experiences.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 opacity-0 animate-fade-up" style={{ animationDelay: "0.6s" }}>
          <a
            href="#projects"
            className="px-8 py-3 rounded-full bg-primary text-primary-foreground font-body font-medium text-sm hover:glow-lilac transition-all duration-300 hover:scale-105"
          >
            View Projects
          </a>
          <a
            href="#contact"
            className="px-8 py-3 rounded-full border-2 border-accent text-accent font-body font-medium text-sm hover:bg-accent hover:text-accent-foreground transition-all duration-300 hover:scale-105"
          >
            Contact
          </a>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
