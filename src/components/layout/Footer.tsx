"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Terminal, Github, Linkedin, Mail, FileText } from "lucide-react";

export default function Footer() {
  const handleResumeClick = () => {
    fetch("/resume.pdf", { method: "HEAD" }).then((res) => {
      if (!res.ok) {
        console.warn("Resume file (public/resume.pdf) is missing. Please ensure it is uploaded to the public directory.");
      }
    }).catch(() => {
      console.warn("Resume file (public/resume.pdf) check failed.");
    });
  };

  const socialLinks = [
    { icon: <Github className="h-4.5 w-4.5" />, href: "https://github.com/Uzaif7767", label: "GitHub" },
    { icon: <Linkedin className="h-4.5 w-4.5" />, href: "https://www.linkedin.com/in/uzaif-siddiqui/", label: "LinkedIn" },
    { icon: <Mail className="h-4.5 w-4.5" />, href: "mailto:uzaifsid83@gmail.com", label: "Email" },
    { icon: <FileText className="h-4.5 w-4.5" />, href: "/resume.pdf", label: "Resume" }
  ];

  const quickLinks = [
    { label: "Home", href: "#home" },
    { label: "Featured Work", href: "#projects" },
    { label: "Command Center", href: "#about" },
    { label: "Experience", href: "#experience" },
    { label: "Contact", href: "#contact" }
  ];

  return (
    <footer className="w-full border-t border-border bg-background/50 backdrop-blur-md relative z-10 overflow-hidden">
      {/* Grid background continuation */}
      <div className="absolute inset-0 grid-bg pointer-events-none -z-10 opacity-40" />
      
      {/* Ambient gradient glow in the center-top */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[100px] bg-gradient-to-r from-primary/10 via-secondary/10 to-primary/10 rounded-full blur-[60px] pointer-events-none -z-10" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        
        {/* Main Footer Grid */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="grid grid-cols-1 md:grid-cols-12 gap-10 items-start border-b border-border/40 pb-12"
        >
          
          {/* LEFT COLUMN: Logo & Tagline */}
          <div className="md:col-span-5 space-y-4 text-left">
            <Link href="/" className="flex items-center gap-2 group inline-flex select-none">
              <div className="bg-primary/10 text-primary p-2.5 rounded-xl border border-primary/20 group-hover:scale-105 group-hover:border-primary/40 group-hover:shadow-glow transition-all duration-300">
                <Terminal className="h-5 w-5" />
              </div>
              <span className="font-display font-black text-xl tracking-tight bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent group-hover:opacity-95 transition-opacity">
                Uzaif.dev
              </span>
            </Link>
            <p className="font-sans text-sm text-muted-foreground leading-relaxed max-w-xs">
              {"Building modern digital experiences with precision and performance."}
            </p>
          </div>

          {/* CENTER COLUMN: Quick Links */}
          <div className="md:col-span-4 space-y-4 text-left md:pl-8">
            <h4 className="text-[10px] font-mono font-bold text-zinc-500 uppercase tracking-widest">
              {"Quick Links"}
            </h4>
            <ul className="grid grid-cols-1 gap-2.5 font-sans text-sm font-medium">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <Link 
                    href={link.href}
                    className="relative text-muted-foreground hover:text-primary transition-colors duration-300 py-0.5 inline-block group"
                  >
                    {link.label}
                    {/* Animated Underline */}
                    <span className="absolute bottom-0 left-0 w-0 h-px bg-primary transition-all duration-300 group-hover:w-full" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* RIGHT COLUMN: Social Links & Contact */}
          <div className="md:col-span-3 space-y-4 text-left">
            <h4 className="text-[10px] font-mono font-bold text-zinc-500 uppercase tracking-widest">
              {"Connect With Me"}
            </h4>
            <div className="flex flex-wrap gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target={social.label !== "Email" ? "_blank" : undefined}
                  rel={social.label !== "Email" ? "noopener noreferrer" : undefined}
                  onClick={social.label === "Resume" ? handleResumeClick : undefined}
                  className="p-3 rounded-xl bg-card/15 backdrop-blur-md text-muted-foreground hover:text-primary hover:bg-primary/10 transition-all duration-300 border border-border/30 hover:border-primary/20 hover:scale-105 active:scale-95 shadow-sm group"
                  aria-label={social.label}
                >
                  <div className="transition-transform duration-300 group-hover:rotate-6">
                    {social.icon}
                  </div>
                </a>
              ))}
            </div>
          </div>

        </motion.div>

        {/* BOTTOM BAR */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 text-[11px] font-mono text-zinc-500"
        >
          {/* Left copyright */}
          <div className="order-2 sm:order-1 select-none">
            {"© 2026 Mohd Uzaif Siddiqui"}
          </div>

          {/* Center tech stack badges */}
          <div className="order-1 sm:order-2 text-center max-w-xs sm:max-w-none text-zinc-600 leading-normal select-none">
            {"Built with "}
            <span className="text-zinc-500 hover:text-primary transition-colors cursor-default">{"Next.js"}</span>
            {", "}
            <span className="text-zinc-500 hover:text-primary transition-colors cursor-default">{"TypeScript"}</span>
            {", "}
            <span className="text-zinc-500 hover:text-primary transition-colors cursor-default">{"Tailwind CSS"}</span>
            {", and "}
            <span className="text-zinc-500 hover:text-primary transition-colors cursor-default">{"Framer Motion"}</span>
          </div>

          {/* Right version */}
          <div className="order-3 select-none text-zinc-500 bg-muted/40 px-2 py-0.5 rounded border border-border/40 font-bold">
            {"Version 1.0"}
          </div>

        </motion.div>

      </div>
    </footer>
  );
}
