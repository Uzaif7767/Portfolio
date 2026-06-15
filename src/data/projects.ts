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
      { value: "5k+", label: "Sessions" },
      { value: "< 1.5s", label: "AI Latency" }
    ],
    techStack: ["Next.js", "OpenAI API", "WebRTC", "Tailwind CSS", "Framer Motion"],
    githubLink: "https://github.com/Uzaif7767/mockmate-ai",
    demoLink: "https://mockmate-ai-ten.vercel.app/",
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
      { value: "150k+", label: "Creations" },
      { value: "99.9%", label: "Uptime" },
      { value: "10x", label: "Writing Speed" }
    ],
    techStack: ["React", "Gemini API", "Node.js", "Firebase", "Tailwind CSS"],
    githubLink: "https://github.com/Uzaif7767/content-generator-ai",
    demoLink: "https://content-generator-jtgj82eg6-uzaif7767s-projects.vercel.app/",
    caseStudyLink: "#case-study-2",
    badgeColorClass: "text-secondary"
  },
  {
    id: "preppilot-ai",
    index: "03",
    badge: "AI INTERVIEW ECOSYSTEM",
    title: "PrepPilot AI",
    description: "PrepPilot AI is a modern interview preparation ecosystem that combines scheduling, live video interviews, interviewer discovery, and interview management into a single intelligent platform.",
    metrics: [
      { value: "99.8%", label: "Connection Reliability" },
      { value: "12k+", label: "Prep Sessions" },
      { value: "4.9★", label: "User Rating" }
    ],
    techStack: ["Next.js", "TypeScript", "Supabase", "Stream Video", "Tailwind CSS", "ShadCN UI", "Arcjet"],
    githubLink: "https://github.com/Uzaif7767/ai-interview-prep",
    demoLink: "https://github.com",
    caseStudyLink: "#case-study-3",
    badgeColorClass: "text-primary"
  }
];
