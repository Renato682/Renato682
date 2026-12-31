export type Project = {
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  category: string;
  technologies: string[];
  repositoryUrl: string;
  demoUrl?: string;
  featured?: boolean;
};

export const projects: Project[] = [
  {
    title: "LudoPet",
    description:
      "Trabalho em equipe de uma plataforma para organizar animais disponíveis para adoção e facilitar o acompanhamento de cada etapa.",
    image: "/projects/ludopet.svg",
    imageAlt: "Ilustração de uma pata em um cartão lavanda",
    category: "Aplicação web",
    technologies: ["Java", "Spring Boot", "MySQL"],
    repositoryUrl: "https://github.com/Vitoria1705/LudoPet",
    demoUrl: "https://github.com/Vitoria1705/LudoPet",
    featured: true,
  },
  {
    title: "Dashboard de vendas",
    description:
      "Painel interativo para acompanhar metas, faturamento por região e margem de lucro.",
    image: "/projects/sales-dashboard.svg",
    imageAlt: "Gráfico de vendas em um cartão azul",
    category: "Dados & BI",
    technologies: ["Power BI", "DAX", "Power Query"],
    repositoryUrl: "https://github.com/Renato682/Dashboard-de-vendas",
    demoUrl: "https://github.com/Renato682/Dashboard-de-vendas",
    featured: true,
  },
  {
    title: "Detector de Fake News",
    description:
      "Trabalho em equipe sobre pesquisa em PLN para detectar desinformação em português, comparando TF-IDF, Qwen com LoRA e BERTimbau.",
    image: "/projects/automation.svg",
    imageAlt: "Símbolos de código em uma ilustração",
    category: "PLN & Machine Learning",
    technologies: ["Python", "Transformers", "BERTimbau", "Qwen", "LoRA"],
    repositoryUrl: "https://github.com/isaquesilvadata/pesquisa-fakenews-br",
    featured: true,
  },
  {
    title: "BasicPython",
    description:
      "Projeto educativo com exemplos comentados e exercícios para aprender os fundamentos da linguagem Python.",
    image: "/projects/automation.svg",
    imageAlt: "Símbolos de código em uma ilustração",
    category: "Educação",
    technologies: ["Python"],
    repositoryUrl: "https://github.com/Renato682/BasicPython",
  },
  {
    title: "Automação contábil",
    description:
      "Automação de tarefas repetitivas para agilizar o preenchimento de informações em um site.",
    image: "/projects/automation.svg",
    imageAlt: "Símbolo de código em um cartão pêssego",
    category: "Automação",
    technologies: ["Python", "PyAutoGUI", "Openpyxl"],
    repositoryUrl: "https://github.com/Renato682/Automa-o-python",
    demoUrl: "https://github.com/Renato682/Automa-o-python",
  },
];
