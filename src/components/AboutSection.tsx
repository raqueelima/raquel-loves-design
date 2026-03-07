import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const AboutSection = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="about" className="py-24 relative">
      <div
        ref={ref}
        className={`container mx-auto px-6 max-w-3xl text-center scroll-hidden ${isVisible ? "scroll-visible" : ""}`}
      >
        <p className="font-body text-sm tracking-[0.2em] uppercase text-accent mb-3">Sobre Mim</p>
        <h2 className="font-display text-3xl md:text-4xl font-bold mb-8">
          Prazer em conhecê-lo! ✨
        </h2>
        <div className="space-y-4">
          <p className="font-body text-base md:text-lg leading-relaxed text-muted-foreground">
            Sou estudante de Sistemas de Informação e UX/UI Designer em formação, apaixonada por criar interfaces intuitivas, acessíveis e visualmente agradáveis.
          </p>
          <p className="font-body text-base md:text-lg leading-relaxed text-muted-foreground">
            Tenho interesse em transformar ideias em experiências digitais funcionais e bem estruturadas, sempre priorizando usabilidade, clareza e estética.
          </p>
          <p className="font-body text-base md:text-lg leading-relaxed text-muted-foreground">
            Atualmente resido em Feira de Santana – Bahia, e busco constantemente evoluir minhas habilidades em design de interfaces e experiência do usuário.
          </p>
        </div>
        <div className="mt-10 w-24 mx-auto gradient-divider rounded-full" />
      </div>
    </section>
  );
};

export default AboutSection;
