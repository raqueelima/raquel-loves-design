import project1 from "@/assets/project-1.jpg";
import project2 from "@/assets/project-2.jpg";
import project3 from "@/assets/project-3.jpg";

const projects = [
  {
    title: "Mobile App Redesign",
    description: "A complete redesign of a mobile app focused on improving usability and creating a more intuitive navigation flow.",
    image: project1,
  },
  {
    title: "Dashboard UI Concept",
    description: "A clean and modern dashboard concept with data visualization components and a user-friendly layout.",
    image: project2,
  },
  {
    title: "E-commerce UX Case Study",
    description: "An end-to-end UX case study exploring the online shopping experience with research-driven improvements.",
    image: project3,
  },
];

const ProjectsSection = () => {
  return (
    <section id="projects" className="py-24">
      <div className="container mx-auto px-6">
        <div className="text-center mb-14">
          <p className="font-body text-sm tracking-[0.2em] uppercase text-accent mb-3">Projects</p>
          <h2 className="font-display text-3xl md:text-4xl font-bold">
            Selected Work
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {projects.map((project) => (
            <div
              key={project.title}
              className="group bg-card rounded-3xl overflow-hidden border border-border/50 shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
            >
              <div className="overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-52 object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6">
                <h3 className="font-display text-xl font-semibold mb-2">{project.title}</h3>
                <p className="font-body text-sm text-muted-foreground mb-5 leading-relaxed">
                  {project.description}
                </p>
                <button className="px-6 py-2.5 rounded-full bg-secondary/20 text-secondary-foreground font-body text-sm font-medium hover:bg-secondary hover:text-secondary-foreground transition-all duration-300">
                  View Case Study
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
