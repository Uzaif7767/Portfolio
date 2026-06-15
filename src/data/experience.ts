export interface CompanyOverview {
  name: string;
  role: string;
  duration: string;
  status: string;
  responsibilities: string[];
  metrics: { label: string; value: string; description: string }[];
  technologies: string[];
}

export interface ERPModule {
  id: string;
  name: string;
  status: "Active" | "Completed" | "In Production";
  description: string;
  impact: string;
  technologies: string[];
}

export interface KPICard {
  label: string;
  value: string;
  change: string;
  trend: "up" | "stable";
  description: string;
}

export interface ActivityFeedItem {
  id: string;
  type: "ACTIVE" | "COMPLETED" | "SUCCESS" | "UPDATE";
  message: string;
  timestamp: string;
}

export const companyOverview: CompanyOverview = {
  name: "Francina & Francis Consulting (OPC) Pvt. Ltd.",
  role: "Frontend Web Developer",
  duration: "Jan 2025 – Present",
  status: "Active",
  responsibilities: [
    "Developed, tested, and deployed clean, scalable, and maintainable ERP modules across Sales, Service, and Workflow systems.",
    "Improved business process efficiency by 20–25%.",
    "Translated high-fidelity business requirements and mockups from Figma and Canva into modular, pixel-perfect, and fully responsive user interfaces.",
    "Built and documented reusable UI components using React.js and Next.js.",
    "Reduced frontend development time across internal projects by 30%.",
    "Integrated REST APIs and optimized frontend state management.",
    "Improved page load performance and application responsiveness.",
    "Collaborated with cross-functional engineering teams and clients to deliver business-aligned software solutions."
  ],
  metrics: [
    { label: "Business Efficiency", value: "20–25%", description: "Improved business process efficiency across ERP modules" },
    { label: "Frontend Speedup", value: "30%", description: "Reduced frontend development time across internal projects" }
  ],
  technologies: [
    "React.js",
    "Next.js",
    "TypeScript",
    "Tailwind CSS",
    "ShadCN UI",
    "REST APIs",
    "PostgreSQL",
    "Firebase",
    "Clerk Authentication"
  ]
};

export const erpModules: ERPModule[] = [
  {
    id: "sales-module",
    name: "ERP Sales Module",
    status: "Active",
    description: "Developed, tested, and deployed core modules managing pipeline interfaces, order entry sheets, client databases, and billing dashboards.",
    impact: "+20-25% Efficiency Increase",
    technologies: ["React.js", "Next.js", "TypeScript", "REST APIs"]
  },
  {
    id: "service-module",
    name: "ERP Service Module",
    status: "In Production",
    description: "Engineered ticketing panels, customer query modules, support dispatch boards, and live SLA trackers for client operations.",
    impact: "Pixel-Perfect Fully Responsive UI",
    technologies: ["React.js", "TypeScript", "Tailwind CSS", "ShadCN UI"]
  },
  {
    id: "workflow-system",
    name: "ERP Workflow System",
    status: "Completed",
    description: "Constructed workflow tracking utilities, automated event action timelines, and responsive control structures.",
    impact: "Optimized State Management",
    technologies: ["Next.js", "TypeScript", "REST APIs", "PostgreSQL"]
  },
  {
    id: "reusable-components",
    name: "Reusable UI Library",
    status: "Active",
    description: "Built and documented modular component collections using React and Next.js, standardizing styling across ERP interfaces.",
    impact: "30% Dev Time Reduction",
    technologies: ["React.js", "Next.js", "Tailwind CSS", "ShadCN UI"]
  }
];

export const kpiCards: KPICard[] = [
  {
    label: "Business Efficiency",
    value: "20–25%",
    change: "ERP Automations",
    trend: "up",
    description: "Efficiency improvement across Sales, Service, & Workflow systems"
  },
  {
    label: "Development Time",
    value: "-30%",
    change: "Reusable Library",
    trend: "up",
    description: "Reduction in development cycles across internal projects"
  },
  {
    label: "Technologies Stacked",
    value: "9 Nodes",
    change: "Full integrations",
    trend: "up",
    description: "React, Next, TypeScript, Tailwind, ShadCN, Firebase, Auth, REST, Postgres"
  },
  {
    label: "Project Status",
    value: "ACTIVE",
    change: "SLA nominal",
    trend: "stable",
    description: "Currently deployed at Francina & Francis Consulting"
  }
];

export const activityFeed: ActivityFeedItem[] = [
  {
    id: "feed-1",
    type: "ACTIVE",
    message: "ERP Sales Module state caching optimized & deployed",
    timestamp: "10 mins ago"
  },
  {
    id: "feed-2",
    type: "COMPLETED",
    message: "Figma mockup layout translated to responsive Next.js views",
    timestamp: "2 hours ago"
  },
  {
    id: "feed-3",
    type: "SUCCESS",
    message: "Reusable component library documented & pushed to master",
    timestamp: "5 hours ago"
  },
  {
    id: "feed-4",
    type: "UPDATE",
    message: "REST API telemetry integrated into Workflow automation dashboard",
    timestamp: "1 day ago"
  }
];

export const aiOperationsMessages: string[] = [
  "ERP modules across Sales, Service, and Workflows verified.",
  "Business process efficiency increased by 20-25%.",
  "Figma requirements translated to pixel-perfect layouts.",
  "Reusable components optimized, dev cycles reduced by 30%."
];
