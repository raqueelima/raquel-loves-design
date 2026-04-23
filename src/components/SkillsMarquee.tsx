import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const skills = [
  "UX Research",
  "UI Design",
  "Prototipação",
  "Wireframes",
  "Design Systems",
  "Acessibilidade",
];

const Star = () => (
  <svg
    aria-hidden="true"
    viewBox="0 0 24 24"
    className="w-5 h-5 md:w-6 md:h-6 text-accent shrink-0"
    fill="currentColor"
  >
    <path d="M12 2l1.8 7.5L21 12l-7.2 2.5L12 22l-1.8-7.5L3 12l7.2-2.5z" />
  </svg>
);

const SkillsMarquee = () => {
  const { ref, isVisible } = useScrollAnimation();
  // Duplicate enough times to ensure seamless loop
  const items = [...skills, ...skills, ...skills, ...skills];

  return (
    <section
      aria-label="Habilidades"
      ref={ref}
      className={`relative py-16 md:py-24 border-y border-border overflow-hidden bg-background scroll-hidden ${
        isVisible ? "scroll-visible" : ""
      }`}
    >
      {/* Edge fades */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-24 md:w-40 bg-gradient-to-r from-background to-transparent z-10" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-24 md:w-40 bg-gradient-to-l from-background to-transparent z-10" />

      <div className="group flex w-max animate-marquee will-change-transform [animation-play-state:running] hover:[animation-play-state:paused]">
        {items.map((skill, i) => (
          <div key={`${skill}-${i}`} className="flex items-center gap-8 md:gap-12 pr-8 md:pr-12">
            <span className="display-tight text-4xl md:text-6xl lg:text-7xl font-light whitespace-nowrap text-foreground/90">
              {skill}
            </span>
            <Star />
          </div>
        ))}
      </div>
    </section>
  );
};

export default SkillsMarquee;
