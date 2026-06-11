"use client";

import React, { useState, useEffect } from "react";
import { motion, Variants } from "framer-motion";
import { Github, Linkedin, Mail, FileText, ArrowRight, ChevronRight } from "lucide-react";
import Link from "next/link";
import { useMousePosition } from "@/hooks/useMousePosition";
import { roles } from "@/data/contact";

function Typewriter() {
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
  const [currentText, setCurrentText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    const fullText = roles[currentRoleIndex];
    const typeSpeed = isDeleting ? 40 : 80;

    const handleType = () => {
      if (!isDeleting) {
        setCurrentText(fullText.substring(0, currentText.length + 1));
        if (currentText === fullText) {
          timer = setTimeout(() => setIsDeleting(true), 2200);
          return;
        }
      } else {
        setCurrentText(fullText.substring(0, currentText.length - 1));
        if (currentText === "") {
          setIsDeleting(false);
          setCurrentRoleIndex((prev) => (prev + 1) % roles.length);
          return;
        }
      }
      timer = setTimeout(handleType, typeSpeed);
    };

    timer = setTimeout(handleType, typeSpeed);
    return () => clearTimeout(timer);
  }, [currentText, isDeleting, currentRoleIndex]);

  return (
    <span className="text-secondary font-semibold font-mono relative">
      {currentText}
      <span className="w-1.5 h-5 bg-secondary inline-block ml-1 animate-pulse" />
    </span>
  );
}

export default function Hero() {
  const { springX, springY, handleMouseMove, handleMouseLeave } = useMousePosition();

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { y: 24, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 15,
      },
    },
  };

  return (
    <section 
      id="home" 
      className="flex-grow flex items-center justify-center min-h-[calc(100vh-4rem)] py-8 md:py-12 lg:py-16 relative overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full z-10 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Left Column: Text Content & CTAs */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="lg:col-span-7 flex flex-col items-start space-y-6 text-left"
          >
            {/* Status Badge */}
            <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold bg-accent text-accent-foreground border border-border">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span>Available for Opportunities</span>
            </motion.div>

            {/* Intro Header */}
            <motion.div variants={itemVariants} className="space-y-3">
              <span className="text-primary font-mono tracking-widest font-bold text-sm block uppercase">
                {"HI, I'M"}
              </span>
              <h1 className="font-display text-4xl sm:text-6xl font-extrabold tracking-tight text-foreground leading-tight">
                Mohd Uzaif Siddiqui
              </h1>
              <div className="text-xl sm:text-2xl font-medium flex items-center gap-2 h-8">
                <span className="text-muted-foreground">Specialized in</span>
                <Typewriter />
              </div>
            </motion.div>

            {/* Sub-introduction */}
            <motion.div variants={itemVariants}>
              <p className="font-sans text-base sm:text-lg text-muted-foreground max-w-xl leading-relaxed">
                Frontend Developer & MCA Student passionate about creating highly interactive, production-ready user interfaces and modern web applications with clean code.
              </p>
            </motion.div>

            {/* CTA Button Group */}
            <motion.div variants={itemVariants} className="flex flex-wrap items-center gap-4 w-full">
              <Link
                href="#projects"
                className="group inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-2xl font-medium transition-all shadow-lg shadow-primary/25 hover:shadow-primary/35 hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
              >
                <span>View Projects</span>
                <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <a
                href="#resume"
                className="inline-flex items-center gap-2 bg-muted text-muted-foreground border border-border px-6 py-3 rounded-2xl font-medium hover:bg-accent hover:text-foreground hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer"
              >
                <FileText className="h-4 w-4" />
                <span>Download Resume</span>
              </a>
              <Link
                href="#contact"
                className="group inline-flex items-center gap-1.5 px-4 py-3 rounded-2xl font-medium text-muted-foreground hover:text-foreground transition-all cursor-pointer"
              >
                <span>Contact Me</span>
                <ChevronRight className="h-4 w-4 group-hover:translate-x-0.5 transition-transform" />
              </Link>
            </motion.div>

            {/* Social Link Indicators */}
            <motion.div variants={itemVariants} className="flex items-center gap-4 pt-4 border-t border-border/40 w-full sm:w-auto">
              <span className="text-xs font-mono font-medium text-muted-foreground uppercase tracking-wider">
                Connect
              </span>
              <div className="flex gap-3">
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-xl bg-muted text-muted-foreground hover:bg-accent hover:text-primary transition-all border border-border hover:border-primary/20 hover:scale-105"
                  aria-label="GitHub"
                >
                  <Github className="h-4.5 w-4.5" />
                </a>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-xl bg-muted text-muted-foreground hover:bg-accent hover:text-primary transition-all border border-border hover:border-primary/20 hover:scale-105"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="h-4.5 w-4.5" />
                </a>
                <a
                  href="mailto:uzaif.siddiqui@example.com"
                  className="p-2.5 rounded-xl bg-muted text-muted-foreground hover:bg-accent hover:text-primary transition-all border border-border hover:border-primary/20 hover:scale-105"
                  aria-label="Email"
                >
                  <Mail className="h-4.5 w-4.5" />
                </a>
              </div>
            </motion.div>

          </motion.div>

          {/* Right Column: Premium Interactive 3D Visual */}
          <div className="lg:col-span-5 flex items-center justify-center perspective-[1000px]">
            <motion.div
              style={{ rotateX: springX, rotateY: springY, transformStyle: "preserve-3d" }}
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              initial={{ opacity: 0, scale: 0.95, rotateY: 5 }}
              animate={{ opacity: 1, scale: 1, rotateY: 0 }}
              transition={{ duration: 0.8, type: "spring", bounce: 0.2 }}
              className="relative w-full max-w-sm sm:max-w-md xl:max-w-lg aspect-[4/3] sm:aspect-square glass rounded-3xl p-5 shadow-2xl flex flex-col cursor-pointer border border-primary/15 hover:border-primary/30 transition-colors group"
            >
              {/* Parallax Depth Glow (floats behind panel) */}
              <div 
                className="absolute inset-0 bg-radial-gradient from-primary/8 opacity-0 group-hover:opacity-100 transition-opacity blur-2xl pointer-events-none rounded-3xl"
                style={{ transform: "translateZ(-20px)" }}
              />

              {/* macOS Style Code Editor Header */}
              <div className="flex items-center justify-between border-b border-border/40 pb-3 mb-4 select-none">
                <div className="flex gap-2">
                  <div className="h-3 w-3 rounded-full bg-[#ff5f56]" />
                  <div className="h-3 w-3 rounded-full bg-[#ffbd2e]" />
                  <div className="h-3 w-3 rounded-full bg-[#27c93f]" />
                </div>
                <span className="text-xs font-mono text-muted-foreground">uzaif_siddiqui.tsx</span>
                <div className="w-12" />
              </div>

              {/* Code Editor Body */}
              <div className="font-mono text-[11px] sm:text-xs text-zinc-400 space-y-2 select-none overflow-x-auto">
                <div>
                  <span className="text-pink-500">const</span> <span className="text-cyan-400">MohdUzaifSiddiqui</span> = <span className="text-amber-300">{"{"}</span>
                </div>
                <div className="pl-4">
                  <span className="text-zinc-500">role:</span> <span className="text-emerald-400">{"\"Frontend Developer\""}</span>,
                </div>
                <div className="pl-4">
                  <span className="text-zinc-500">education:</span> <span className="text-emerald-400">{"\"MCA Student\""}</span>,
                </div>
                <div className="pl-4">
                  <span className="text-zinc-500">specialty:</span> <span className="text-indigo-400">{"[\"React\", \"Next.js\", \"TS\"]"}</span>,
                </div>
                <div className="pl-4">
                  <span className="text-zinc-500">goal:</span> <span className="text-emerald-400">{"\"Build pixel-perfect UI\""}</span>,
                </div>
                <div className="pl-4">
                  <span className="text-zinc-500">cleanCode:</span> <span className="text-purple-400">true</span>,
                </div>
                <div className="pl-4">
                  <span className="text-zinc-500">status:</span> <span className="text-emerald-400">{"\"Hiring now\""}</span>
                </div>
                <div>
                  <span className="text-amber-300">{"};"}</span>
                </div>
              </div>

              {/* Divider */}
              <div className="h-px bg-border/40 my-4" />

              {/* Simulated Command Terminal Mockup */}
              <div className="flex-grow rounded-2xl bg-black/40 border border-border/30 p-4 font-mono text-[10px] sm:text-xs select-none">
                <div className="flex items-center justify-between text-zinc-500 text-[10px] border-b border-border/20 pb-1.5 mb-2">
                  <span>bash - terminal</span>
                  <span>● online</span>
                </div>
                <div className="space-y-1">
                  <div className="flex gap-1.5">
                    <span className="text-primary">$</span>
                    <span className="text-zinc-200">npx uzaif-siddiqui --stats</span>
                  </div>
                  <div className="text-muted-foreground pl-3 text-[10px] sm:text-xs text-left">
                    Location: India <br />
                    Focus: Design Systems & Performance <br />
                    State: Building responsive portfolio...
                  </div>
                  <div className="flex items-center gap-1 text-emerald-400 pt-1">
                    <span className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-400 animate-ping" />
                    <span>Server compiled successfully.</span>
                  </div>
                </div>
              </div>

              {/* Floating Skill Badges (Orbits) with 3D Depth */}
              
              {/* React Badge */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-6 -right-4 bg-muted border border-border hover:border-cyan-400/35 p-3 rounded-2xl shadow-xl flex items-center justify-center"
                style={{ transform: "translateZ(50px)", transformStyle: "preserve-3d" }}
              >
                <svg viewBox="-11.5 -10.23174 23 20.46348" className="h-6 w-6 text-cyan-400 animate-pulse-slow">
                  <circle cx="0" cy="0" r="2.05" fill="currentColor" />
                  <g stroke="currentColor" strokeWidth="1" fill="none">
                    <ellipse rx="11" ry="4.2" />
                    <ellipse rx="11" ry="4.2" transform="rotate(60)" />
                    <ellipse rx="11" ry="4.2" transform="rotate(120)" />
                  </g>
                </svg>
              </motion.div>

              {/* Next.js Badge */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                className="absolute -bottom-6 -left-4 bg-muted border border-border hover:border-foreground/25 p-3 rounded-2xl shadow-xl flex items-center justify-center"
                style={{ transform: "translateZ(70px)", transformStyle: "preserve-3d" }}
              >
                <svg viewBox="0 0 180 180" className="h-6 w-6 text-foreground bg-background rounded-full border border-border/80 p-0.5">
                  <path fill="currentColor" d="M90 180c49.7 0 90-40.3 90-90S149.7 0 90 0 0 40.3 0 90s40.3 90 90 90zM82 50h13v80H82V50zm41 12.3c2.3 0 4.6.4 6.7 1.2s4 2 5.5 3.5c1.5 1.5 2.7 3.4 3.5 5.5s1.2 4.4 1.2 6.7v30.8h-13V79.2c0-2.3-.4-4.2-1.2-5.7s-2.1-2.3-3.9-2.3c-1.8 0-3.1.8-3.9 2.3s-1.2 3.4-1.2 5.7v30.8H88.3V62.3h12v7c2-2.5 4.3-4.4 6.9-5.7s5.4-1.3 7.8-1.3z" />
                </svg>
              </motion.div>

              {/* TypeScript Badge */}
              <motion.div
                animate={{ y: [0, -12, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute top-1/2 -right-10 bg-muted border border-border hover:border-sky-400/35 p-3 rounded-2xl shadow-xl flex items-center justify-center"
                style={{ transform: "translateZ(60px)", transformStyle: "preserve-3d" }}
              >
                <svg viewBox="0 0 100 100" className="h-6 w-6 text-sky-400 rounded bg-background p-0.5 border border-border/40">
                  <path fill="currentColor" d="M0 0h100v100H0z" />
                  <text x="85" y="85" fill="var(--background)" fontSize="50" fontWeight="bold" textAnchor="end" fontFamily="Arial, Helvetica, sans-serif">TS</text>
                </svg>
              </motion.div>

              {/* Tailwind Logo Badge */}
              <motion.div
                animate={{ y: [0, -9, 0] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
                className="absolute top-12 -left-10 bg-muted border border-border hover:border-cyan-400/30 p-3 rounded-2xl shadow-xl flex items-center justify-center"
                style={{ transform: "translateZ(40px)", transformStyle: "preserve-3d" }}
              >
                <svg viewBox="0 0 24 24" className="h-6 w-6 text-cyan-400">
                  <path fill="currentColor" d="M12.001 4.8c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C13.666 10.618 15.027 12 18.001 12c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C16.337 6.182 14.976 4.8 12.001 4.8zm-6 7.2c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C7.666 17.818 9.027 19 12.001 19c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C10.337 13.382 8.976 12 6.001 12z" />
                </svg>
              </motion.div>

            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
