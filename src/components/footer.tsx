import React from "react";
import Link from "next/link";
import { Terminal, Github, Linkedin, Mail, Twitter } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { icon: <Github className="h-5 w-5" />, href: "https://github.com", label: "GitHub" },
    { icon: <Linkedin className="h-5 w-5" />, href: "https://linkedin.com", label: "LinkedIn" },
    { icon: <Twitter className="h-5 w-5" />, href: "https://twitter.com", label: "Twitter" },
    { icon: <Mail className="h-5 w-5" />, href: "mailto:hello@example.com", label: "Email" }
  ];

  return (
    <footer className="w-full border-t border-border bg-background/50 backdrop-blur-md relative z-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center justify-between">
          
          {/* Logo & Subtitle */}
          <div className="flex flex-col items-center md:items-start gap-3">
            <Link href="/" className="flex items-center gap-2 group">
              <div className="bg-primary/10 text-primary p-2 rounded-xl border border-primary/20">
                <Terminal className="h-5 w-5" />
              </div>
              <span className="font-display font-bold text-lg tracking-tight bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                dev.portfolio
              </span>
            </Link>
            <p className="text-sm text-muted-foreground text-center md:text-left max-w-xs">
              Designing and building clean, high-performance web experiences with modern tech stacks.
            </p>
          </div>

          {/* Quick Nav Links */}
          <div className="flex justify-center gap-6 text-sm font-medium text-muted-foreground">
            <Link href="#about" className="hover:text-foreground transition-colors">About</Link>
            <Link href="#skills" className="hover:text-foreground transition-colors">Skills</Link>
            <Link href="#projects" className="hover:text-foreground transition-colors">Projects</Link>
            <Link href="#contact" className="hover:text-foreground transition-colors">Contact</Link>
          </div>

          {/* Social Icons */}
          <div className="flex justify-center md:justify-end gap-4">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-xl bg-muted text-muted-foreground hover:bg-accent hover:text-primary transition-all duration-300 border border-border hover:border-primary/20 hover:scale-105"
                aria-label={social.label}
              >
                {social.icon}
              </a>
            ))}
          </div>

        </div>

        <div className="h-px bg-border/40 my-8" />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
          <p>© {currentYear} dev.portfolio. All rights reserved.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:underline">Privacy Policy</a>
            <a href="#" className="hover:underline">Terms of Service</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
