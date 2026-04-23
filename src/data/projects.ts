import camila from "@/assets/project-camila.jpg";
import caroline from "@/assets/project-caroline.jpg";
import agendai from "@/assets/project-agendai.jpg";

export interface Project {
  slug: string;
  num: string;
  year: string;
  title: string;
  category: string;
  shortDesc: string;
  description: string;
  tags: string[];
  image: string;
  alt: string;
  link: string;
  status: string;
}

// 👉 Edite os links / textos / imagens dos projetos aqui.
export const projects: Project[] = [
  {
    slug: "camila-cruz-dermatologista",
    num: "01",
    year: "2026",
    title: "Camila Cruz Dermatologista",
    category: "Web Design",
    shortDesc: "Website com foco em autoridade digital e experiência premium.",
    description:
      "Website desenvolvido para dermatologista com foco em autoridade digital e experiência premium para pacientes. Estrutura clara, identidade refinada e jornada otimizada para agendamento.",
    tags: ["Web Design", "UX/UI", "Branding"],
    image: camila,
    alt: "Mockup do website Camila Cruz Dermatologista em laptop e mobile",
    link: "#", // 👉 substitua pelo link real
    status: "Em desenvolvimento",
  },
  {
    slug: "caroline-gabriela-biomedica",
    num: "02",
    year: "2026",
    title: "Caroline Gabriela — Biomédica Esteta",
    category: "Web Design",
    shortDesc: "Website profissional focado em conversão e apresentação estratégica.",
    description:
      "Website profissional focado em conversão e apresentação estratégica de serviços. Estrutura visual sofisticada que comunica autoridade e cuidado.",
    tags: ["Web Design", "UX Strategy", "UI"],
    image: caroline,
    alt: "Apresentação visual do projeto Caroline Gabriela Biomédica Esteta",
    link: "#", // 👉 substitua pelo link real
    status: "Em desenvolvimento",
  },
  {
    slug: "agendai",
    num: "03",
    year: "2026",
    title: "AgendAI",
    category: "Product · Startup",
    shortDesc: "Agendamento inteligente focado em experiência do usuário.",
    description:
      "Projeto startup focado em agendamento inteligente e experiência do usuário. Interfaces que combinam IA, simplicidade e fluidez.",
    tags: ["Product Design", "UX", "AI"],
    image: agendai,
    alt: "Mockup do produto AgendAI com interface de agendamento inteligente",
    link: "#", // 👉 substitua pelo link real
    status: "Em desenvolvimento",
  },
];
