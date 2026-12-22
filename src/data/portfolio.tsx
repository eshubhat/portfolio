
export const portfolio = {
  name: "Eshan Bhat",
  role: "Full-Stack & AI Engineer",

  hero: {
    eyebrow: "FULL-STACK & AI ENGINEER",
    headline: "Building software that solves real problems.",
    description:
      "I build full-stack applications and explore how AI can make software more useful, intelligent and accessible.",
  },

  about: {
    eyebrow: "ABOUT ME",
    title: "Engineering ideas into useful products.",
    paragraphs: [
      "I'm a software engineer interested in building products from the ground up — from designing intuitive interfaces to developing reliable backend systems.",
      "My work spans full-stack development, databases, cloud infrastructure and AI-powered applications. I enjoy understanding problems deeply, learning new technologies and turning ideas into practical solutions.",
    ],
    highlights: [
      "Full-stack application development",
      "Backend systems and API design",
      "AI integration, RAG and vector search",
      "Real-time applications and cloud deployment",
    ],
  },

  skills: [
    {
      category: "Languages",
      items: ["JavaScript", "TypeScript", "Java", "Python", "C", "C++"],
    },
    {
      category: "Frontend",
      items: ["React", "Next.js", "HTML", "CSS", "Tailwind CSS"],
    },
    {
      category: "Backend",
      items: ["Node.js", "NestJS", "Express.js", "REST APIs"],
    },
    {
      category: "Databases & Tools",
      items: [
        "PostgreSQL",
        "MongoDB",
        "Redis",
        "Prisma",
        "Mongoose",
        "BullMQ",
      ],
    },
    {
      category: "Cloud & DevOps",
      items: ["AWS", "Docker", "Cloudflare", "GitHub Actions", "CI/CD"],
    },
    {
      category: "AI & Real-time",
      items: [
        "Gemini API",
        "LangGraph",
        "RAG",
        "Vector Search",
        "WebSockets",
        "WebRTC",
        "SSE",
      ],
    },
  ],

  experience: [
    {
      company: "JuriCloud",
      role: "Full-Stack Developer",
      period: "March 2025 — Present",
      description:
        "Working on a legal technology platform, contributing to full-stack product development and AI-powered workflows.",
      highlights: [
        "Contributed to a retrieval-augmented generation workflow for legal research.",
        "Worked with frontend applications, backend APIs and database integrations.",
        "Explored hybrid retrieval approaches combining keyword and vector search.",
      ],
    },
    {
      company: "ScaleYou",
      role: "Software Developer Intern",
      period: "6-month internship",
      description:
        "Worked as a software developer intern, gaining practical experience in application development and collaborative engineering.",
      highlights: [],
    },
  ],

  projects: [
    {
      name: "JuriCloud",
      category: "Legal Technology · AI · Full Stack",
      description:
        "A legal technology platform incorporating AI-assisted research and retrieval workflows to help users work with legal information.",
      technologies: [
        "Next.js",
        "React",
        "TypeScript",
        "RAG",
        "Vector Search",
      ],
      featured: true,
    },
    {
      name: "JobsPorto",
      category: "Recruitment · Full Stack",
      description:
        "A recruitment platform with job and application workflows, multi-job drives and communication features connecting universities and employers.",
      technologies: [
        "NestJS",
        "TypeORM",
        "PostgreSQL",
        "Socket.IO",
      ],
      featured: true,
    },
    {
      name: "Lakeside",
      category: "Real-time · WebRTC",
      description:
        "A real-time collaboration and recording application built around browser-based communication and media workflows.",
      technologies: [
        "React",
        "TypeScript",
        "Node.js",
        "WebRTC",
        "WebSockets",
      ],
      featured: true,
    },
  ],

  contact: {
    heading: "Have an interesting problem to solve?",
    description:
      "I'm always interested in connecting with people building thoughtful products and solving meaningful engineering challenges.",
    // Add your real email address before publishing.
    email: "",
    links: [] as { label: string; url: string }[],
  },
} as const;
