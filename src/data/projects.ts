import camila from "@/assets/project-camila-site.webp";
import caroline from "@/assets/project-caroline-site.webp";
import agendai from "@/assets/project-agendai.webp";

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
  /** medidas da captura de tela, para exibir o site sem cortes */
  shot?: { width: number; height: number };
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
    alt: "Página inicial do site da dermatologista Camila Cruz",
    link: "https://camilacruzdermatologia.com.br",
    shot: { width: 1905, height: 991 },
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
    alt: "Página inicial do site da Dra. Caroline Gabriela, biomédica esteta",
    link: "https://dracarolinegabriela.vercel.app",
    shot: { width: 1901, height: 969 },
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
