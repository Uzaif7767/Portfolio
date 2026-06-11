export interface Milestone {
  title: string;
  desc: string;
  year: string;
}

export interface ExperienceCard {
  title: string;
  metric: string;
  desc: string;
  metricColor: string;
}

export const milestones: Milestone[] = [
  { title: "BCA Graduate", desc: "Built logic foundations, database normalization, and structures.", year: "2021 - 2024" },
  { title: "Frontend Development", desc: "Specialized in pixel-perfection and visual layouts.", year: "2024" },
  { title: "React Ecosystem", desc: "Mastered modular hooks, context states, and API binds.", year: "2024 - 2025" },
  { title: "Next.js Development", desc: "Scaled structures with App Router, SSR, and compilations.", year: "2025" },
  { title: "MCA Journey", desc: "Advancing computer application architectures and structures.", year: "2025 - Present" },
  { title: "Production App Scaling", desc: "Shipping deployment-ready interfaces with 60fps flows.", year: "Current Focus" }
];

export const experienceCards: ExperienceCard[] = [
  {
    title: "User Support & Assistance",
    metric: "98% SLA",
    desc: "Delivering immediate L1 diagnostic assistance. Guiding local and remote users systematically through profile installations, credential controls, and access parameters while meeting strict SLA targets.",
    metricColor: "bg-emerald-500/10 text-emerald-400 border-emerald-500/15"
  },
  {
    title: "Problem Solving",
    metric: "15m Avg Resol.",
    desc: "Resolving configuration blocks and registry conflicts under operational time boundaries. Debugging workstation issues, software setups, and driver bindings efficiently.",
    metricColor: "bg-primary/10 text-primary border-primary/15"
  },
  {
    title: "System Diagnostics",
    metric: "50+ Checked",
    desc: "Conducting complete hardware diagnostics, system benchmark flows, and local network checkups to isolate network anomalies, disk bottlenecks, and memory failures.",
    metricColor: "bg-secondary/10 text-secondary border-secondary/15"
  },
  {
    title: "Issue Resolution & Documentation",
    metric: "200+ Closed",
    desc: "Logging ticket cycles, tracking root-causes, and authoring reference wikis. Maintaining standard reporting protocols to accelerate future troubleshooting loops.",
    metricColor: "bg-emerald-500/10 text-emerald-400 border-emerald-500/15"
  }
];
