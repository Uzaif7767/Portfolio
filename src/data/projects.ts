export interface ProjectMetric {
  value: string;
  label: string;
}

export interface ProjectItem {
  id: string;
  index: string;
  badge: string;
  title: string;
  description: string;
  metrics: ProjectMetric[];
  techStack: string[];
  githubLink: string;
  demoLink: string;
  caseStudyLink: string;
  badgeColorClass: string;
}

export const projectsData: ProjectItem[] = [
  {
    id: "mock-interview",
    index: "01",
    badge: "FLAGSHIP AI PRODUCT",
    title: "AI Mock Interview Coach",
    description: "An immersive interview training simulator evaluating verbal communication quality. Incorporates real-time audio analysis, sentiment trackers, and customized role prompts to build confident interviewing techniques.",
    metrics: [
      { value: "94%", label: "Clarity Score" },
      { value: "< 1.5s", label: "AI Latency" },
      { value: "5k+", label: "Interviews Run" }
    ],
    techStack: ["Next.js", "OpenAI API", "WebRTC", "Tailwind CSS", "Framer Motion"],
    githubLink: "https://github.com",
    demoLink: "https://github.com",
    caseStudyLink: "#case-study-1",
    badgeColorClass: "text-primary"
  },
  {
    id: "content-generator",
    index: "02",
    badge: "GENERATIVE AI PLATFORM",
    title: "AI Content Generator",
    description: "An intelligent generation platform delivering marketing copies, documentation sheets, and abstract visuals in seconds. Combines context-aware templates with dual textual and visual outputs.",
    metrics: [
      { value: "10x", label: "Writing Speed" },
      { value: "150k+", label: "Creations" },
      { value: "99.9%", label: "Uptime Rate" }
    ],
    techStack: ["React", "Gemini API", "Node.js", "Firebase", "Tailwind CSS"],
    githubLink: "https://github.com",
    demoLink: "https://github.com",
    caseStudyLink: "#case-study-2",
    badgeColorClass: "text-secondary"
  },
  {
    id: "adventure-spots",
    index: "03",
    badge: "LUXURY GEOGRAPHIC PLATFORM",
    title: "Indian Adventure Spots",
    description: "A high-end geographic index map plotting remote hiking trails, extreme motorcycle pathways, and travel forecast logbooks. Features interactive contours, altitude graphics, and offline planning kits.",
    metrics: [
      { value: "120+", label: "Spots Mapped" },
      { value: "10k+", label: "Active Users" },
      { value: "4.8★", label: "User Rating" }
    ],
    techStack: ["Next.js", "Mapbox GL", "Framer Motion", "Tailwind CSS", "PostgreSQL"],
    githubLink: "https://github.com",
    demoLink: "https://github.com",
    caseStudyLink: "#case-study-3",
    badgeColorClass: "text-primary"
  }
];
