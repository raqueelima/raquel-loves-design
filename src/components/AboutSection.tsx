const AboutSection = () => {
  return (
    <section id="about" className="py-24 relative">
      <div className="container mx-auto px-6 max-w-3xl text-center">
        <p className="font-body text-sm tracking-[0.2em] uppercase text-accent mb-3">About Me</p>
        <h2 className="font-display text-3xl md:text-4xl font-bold mb-8">
          Nice to meet you! ✨
        </h2>
        <p className="font-body text-base md:text-lg leading-relaxed text-muted-foreground">
          I'm Raquel, an Information Systems student with a deep passion for UX/UI Design. 
          I believe that great design goes beyond aesthetics — it's about understanding people, 
          solving real problems, and creating digital experiences that feel intuitive and delightful. 
          I'm constantly learning about usability, accessibility, and design systems to craft 
          interfaces that truly connect with users.
        </p>
        <div className="mt-10 w-20 h-1 rounded-full bg-gradient-to-r from-secondary to-accent mx-auto" />
      </div>
    </section>
  );
};

export default AboutSection;
