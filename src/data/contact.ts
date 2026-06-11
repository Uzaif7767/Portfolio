export const roles = [
  "Frontend Developer",
  "React Developer",
  "Next.js Developer",
  "TypeScript Developer"
];

export interface ContactChannel {
  label: string;
  value: string;
  href: string;
  isExternal: boolean;
}

export const contactChannels: ContactChannel[] = [
  { 
    label: "Email", 
    value: "uzaif.siddiqui@example.com", 
    href: "mailto:uzaif.siddiqui@example.com",
    isExternal: false
  },
  { 
    label: "GitHub", 
    value: "github.com", 
    href: "https://github.com",
    isExternal: true
  },
  { 
    label: "LinkedIn", 
    value: "linkedin.com", 
    href: "https://linkedin.com",
    isExternal: true
  },
  { 
    label: "Location", 
    value: "Noida / Delhi NCR", 
    href: "https://maps.google.com",
    isExternal: true
  }
];
