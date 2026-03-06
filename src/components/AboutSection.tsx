const AboutSection = () => {
  return (
    <section id="about" className="py-24 relative">
      <div className="container mx-auto px-6 max-w-3xl text-center">
        <p className="font-body text-sm tracking-[0.2em] uppercase text-accent mb-3">Sobre Mim</p>
        <h2 className="font-display text-3xl md:text-4xl font-bold mb-8">
          Prazer em conhecê-lo! ✨
        </h2>
        <p className="font-body text-base md:text-lg leading-relaxed text-muted-foreground">
          Sou a Raquel, estudante de Sistemas de Informação com uma grande paixão por Design UX/UI. 
          Acredito que um bom design vai além da estética — é sobre entender pessoas, 
          resolver problemas reais e criar experiências digitais que sejam intuitivas e encantadoras. 
          Estou sempre aprendendo sobre usabilidade, acessibilidade e design systems para criar 
          interfaces que realmente se conectem com os usuários.
        </p>
        <div className="mt-10 w-20 h-1 rounded-full bg-gradient-to-r from-secondary to-accent mx-auto" />
      </div>
    </section>
  );
};

export default AboutSection;
