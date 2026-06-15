export const roles = [
  "Frontend Engineer",
  "React • Next.js • TypeScript",
  "Building Production-Ready Interfaces",
  "Creating Interactive Web Experiences"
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
    value: "uzaifsid83@gmail.com", 
    href: "mailto:uzaifsid83@gmail.com",
    isExternal: false
  },
  { 
    label: "GitHub", 
    value: "github.com/Uzaif7767", 
    href: "https://github.com/Uzaif7767",
    isExternal: true
  },
  { 
    label: "LinkedIn", 
    value: "linkedin.com/in/uzaif-siddiqui", 
    href: "https://www.linkedin.com/in/uzaif-siddiqui/",
    isExternal: true
  },
  { 
    label: "Location", 
    value: "Bengaluru, India", 
    href: "https://maps.google.com/?q=Bengaluru,India",
    isExternal: true
  }
];

