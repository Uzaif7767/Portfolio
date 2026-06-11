"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, useMotionValue, useTransform, useSpring, useMotionTemplate, Variants } from "framer-motion";
import { Github, Linkedin, Mail, FileText, ArrowRight, ChevronRight, ExternalLink, Video, Compass, Code2, Sparkles, Mic, Terminal, Zap, BookOpen, User, Layers } from "lucide-react";
import Link from "next/link";

// Custom Typewriter Roles
const roles = [
  "Frontend Developer",
  "React Developer",
  "Next.js Developer",
  "TypeScript Developer"
];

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

// Hover Spotlight Card Component
interface SpotlightCardProps {
  children: React.ReactNode;
  className?: string;
}

function SpotlightCard({ children, className }: SpotlightCardProps) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    const { left, top } = event.currentTarget.getBoundingClientRect();
    mouseX.set(event.clientX - left);
    mouseY.set(event.clientY - top);
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      className={`relative group rounded-3xl border border-border/30 bg-card/25 backdrop-blur-md p-8 transition-all duration-300 hover:border-primary/25 overflow-hidden ${className || ""}`}
    >
      <motion.div
        className="pointer-events-none absolute -inset-px rounded-3xl opacity-0 transition duration-300 group-hover:opacity-100"
        style={{
          background: useMotionTemplate`
            radial-gradient(
              650px circle at ${mouseX}px ${mouseY}px,
              rgba(99, 102, 241, 0.08),
              transparent 80%
            )
          `,
        }}
      />
      {children}
    </div>
  );
}

// Tech Network Data
const techNodes = [
  { id: "react", label: "React", x: 100, y: 70 },
  { id: "nextjs", label: "Next.js", x: 230, y: 50 },
  { id: "ts", label: "TypeScript", x: 360, y: 80 },
  { id: "git", label: "Git", x: 60, y: 150 },
  { id: "github", label: "GitHub", x: 400, y: 160 },
  { id: "js", label: "JavaScript", x: 120, y: 220 },
  { id: "tailwind", label: "Tailwind", x: 260, y: 230 },
  { id: "firebase", label: "Firebase", x: 360, y: 210 }
];

const techConnections = [
  { from: "git", to: "github" },
  { from: "git", to: "react" },
  { from: "git", to: "js" },
  { from: "react", to: "nextjs" },
  { from: "react", to: "ts" },
  { from: "react", to: "tailwind" },
  { from: "nextjs", to: "ts" },
  { from: "nextjs", to: "firebase" },
  { from: "ts", to: "js" },
  { from: "ts", to: "tailwind" },
  { from: "firebase", to: "tailwind" },
  { from: "firebase", to: "github" },
  { from: "tailwind", to: "js" }
];

// Timeline milestones
const milestones = [
  { title: "BCA Graduate", desc: "Built logic foundations, database normalization, and structures.", year: "2021 - 2024" },
  { title: "Frontend Development", desc: "Specialized in pixel-perfection and visual layouts.", year: "2024" },
  { title: "React Ecosystem", desc: "Mastered modular hooks, context states, and API binds.", year: "2024 - 2025" },
  { title: "Next.js Development", desc: "Scaled structures with App Router, SSR, and compilations.", year: "2025" },
  { title: "MCA Journey", desc: "Advancing computer application architectures and structures.", year: "2025 - Present" },
  { title: "Production App Scaling", desc: "Shipping deployment-ready interfaces with 60fps flows.", year: "Current Focus" }
];

export default function Home() {
  // 3D Parallax Mouse Tracking for Hero Visual
  const heroX = useMotionValue(0);
  const heroY = useMotionValue(0);

  const rotateX = useTransform(heroY, [-300, 300], [12, -12]);
  const rotateY = useTransform(heroX, [-300, 300], [-12, 12]);

  const springX = useSpring(rotateX, { stiffness: 150, damping: 20 });
  const springY = useSpring(rotateY, { stiffness: 150, damping: 20 });

  const handleHeroMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = event.clientX - rect.left - width / 2;
    const mouseY = event.clientY - rect.top - height / 2;
    heroX.set(mouseX);
    heroY.set(mouseY);
  };

  const handleHeroMouseLeave = () => {
    heroX.set(0);
    heroY.set(0);
  };

  // Staggered Entrance Animations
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

  // Audio wave heights helper
  const waveHeights = [20, 45, 60, 35, 55, 75, 40, 25, 50, 65, 30, 45, 55, 20];

  // Tech Network State
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);

  // Terminal Runner State
  const [terminalHistory, setTerminalHistory] = useState<{ cmd: string; output: string }[]>([
    { cmd: "system --init", output: "Command Center Shell initialized. Type 'help' for options." }
  ]);
  const [terminalInput, setTerminalInput] = useState("");
  const terminalEndRef = useRef<HTMLDivElement>(null);

  const executeCommand = (cmdText: string) => {
    const cleanCmd = cmdText.trim().toLowerCase();
    if (!cleanCmd) return;

    let outputText = "";
    switch (cleanCmd) {
      case "help":
        outputText = "Available commands: whoami, role, education, stack, status, clear";
        break;
      case "whoami":
        outputText = "Mohd Uzaif Siddiqui // Frontend Developer & MCA Student. Building premium interfaces.";
        break;
      case "role":
        outputText = "Frontend Developer specializing in React/Next.js ecosystem and high-end animations.";
        break;
      case "education":
        outputText = "BCA Graduate (Completed) | Master of Computer Applications (MCA) Student.";
        break;
      case "stack":
        outputText = "React, Next.js, TypeScript, JavaScript, Tailwind CSS, Firebase, Git, GitHub.";
        break;
      case "status":
        outputText = "Active! Building production-ready projects and available for opportunities.";
        break;
      case "clear":
        setTerminalHistory([]);
        setTerminalInput("");
        return;
      default:
        outputText = `bash: command not found: ${cleanCmd}. Type 'help' for options.`;
    }

    setTerminalHistory((prev) => [...prev, { cmd: cmdText, output: outputText }]);
    setTerminalInput("");
  };

  useEffect(() => {
    terminalEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [terminalHistory]);

  return (
    <div className="flex flex-col w-full">
      {/* ----------------- HERO SECTION ----------------- */}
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
                onMouseMove={handleHeroMouseMove}
                onMouseLeave={handleHeroMouseLeave}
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
                  <div className="w-12" /> {/* alignment spacer */}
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
                    <div className="text-muted-foreground pl-3 text-[10px] sm:text-xs">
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

      {/* ----------------- FEATURED PROJECTS SECTION ----------------- */}
      <section 
        id="projects" 
        className="py-24 border-t border-border/40 relative overflow-hidden bg-background/30"
      >
        <div className="absolute inset-0 grid-bg pointer-events-none -z-10 opacity-70" />

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10 w-full">
          
          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
            <span className="inline-flex items-center gap-1 bg-primary/10 text-primary border border-primary/25 rounded-full px-3 py-1.5 text-xs font-mono font-bold uppercase tracking-wider">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Portfolio Highlights</span>
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-black tracking-tight text-foreground uppercase">
              Featured Work
            </h2>
            <p className="font-sans text-base sm:text-lg text-muted-foreground leading-relaxed">
              {"Building real-world products with modern technologies and exceptional user experiences."}
            </p>
          </div>

          {/* Project List */}
          <div className="space-y-28">
            
            {/* Project 1: AI Mock Interview (Visual Left, Content Right) */}
            <motion.div 
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center"
            >
              {/* Visual Mockup Left */}
              <div className="lg:col-span-6 flex items-center justify-center w-full">
                <SpotlightCard className="w-full flex flex-col p-6 shadow-2xl relative">
                  <div className="flex items-center justify-between border-b border-border/30 pb-3 mb-4 select-none">
                    <div className="flex gap-2">
                      <div className="h-2.5 w-2.5 rounded-full bg-[#ff5f56]" />
                      <div className="h-2.5 w-2.5 rounded-full bg-[#ffbd2e]" />
                      <div className="h-2.5 w-2.5 rounded-full bg-[#27c93f]" />
                    </div>
                    <span className="text-[11px] font-mono text-muted-foreground">mock_interview_app</span>
                    <Video className="h-3.5 w-3.5 text-zinc-500" />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="rounded-2xl bg-black/60 border border-border/30 p-4 aspect-[4/3] flex flex-col items-center justify-center relative overflow-hidden">
                      <div className="absolute top-2 left-2 flex items-center gap-1.5 bg-red-500/20 text-red-400 text-[9px] px-2 py-0.5 rounded-md font-mono select-none">
                        <span className="h-1.5 w-1.5 rounded-full bg-red-500 animate-ping" />
                        <span>REC</span>
                      </div>
                      
                      <div className="relative flex items-center justify-center h-16 w-16 rounded-full bg-primary/20 text-primary border border-primary/30">
                        <span className="font-semibold text-lg">M</span>
                        <div className="absolute inset-0 rounded-full border border-primary/30 animate-pulse-slow" />
                      </div>
                      
                      <div className="absolute bottom-3 flex items-end justify-center gap-0.5 h-8 w-2/3">
                        {waveHeights.map((h, i) => (
                          <div
                            key={i}
                            className="w-[2.5px] bg-primary/75 rounded-full animate-pulse-slow"
                            style={{ 
                              height: `${h}%`, 
                              animationDuration: `${0.6 + (i % 3) * 0.2}s`,
                              animationDelay: `${i * 0.05}s`
                            }}
                          />
                        ))}
                      </div>
                    </div>

                    <div className="flex flex-col justify-between p-4 rounded-2xl bg-muted/40 border border-border/20 font-mono text-[10px] space-y-3">
                      <div className="flex items-center gap-1.5 text-zinc-400">
                        <Mic className="h-3 w-3 text-secondary animate-pulse" />
                        <span>AI FEEDBACK TRACKER</span>
                      </div>
                      
                      <div className="space-y-2">
                        <div className="space-y-1">
                          <div className="flex justify-between">
                            <span>Clarity Index</span>
                            <span className="text-emerald-400">94%</span>
                          </div>
                          <div className="h-1 bg-border rounded-full overflow-hidden">
                            <div className="h-full bg-emerald-400" style={{ width: "94%" }} />
                          </div>
                        </div>

                        <div className="space-y-1">
                          <div className="flex justify-between">
                            <span>Vocal Cadence</span>
                            <span className="text-secondary">Optimal</span>
                          </div>
                          <div className="h-1 bg-border rounded-full overflow-hidden">
                            <div className="h-full bg-secondary" style={{ width: "85%" }} />
                          </div>
                        </div>
                      </div>

                      <div className="bg-black/30 border border-border/20 p-2 rounded-lg text-zinc-400 text-[9px] leading-relaxed">
                        <span className="text-primary font-bold">Coach:</span>{" "}
                        {"Try avoiding 'like' or 'basically'. Speak slowly."}
                      </div>
                    </div>
                  </div>

                  <div className="absolute -inset-px bg-gradient-to-r from-primary/5 to-secondary/5 opacity-0 group-hover:opacity-100 transition-opacity blur-xl rounded-3xl -z-10 pointer-events-none" />
                </SpotlightCard>
              </div>

              {/* Content Right */}
              <div className="lg:col-span-6 space-y-6">
                <div className="space-y-2">
                  <span className="text-xs font-mono font-bold tracking-widest text-primary uppercase">
                    01 // FLAGSHIP AI PRODUCT
                  </span>
                  <h3 className="font-display text-2xl sm:text-4xl font-extrabold tracking-tight text-foreground leading-none">
                    AI Mock Interview Coach
                  </h3>
                </div>

                <p className="font-sans text-base text-muted-foreground leading-relaxed">
                  {"An immersive interview training simulator evaluating verbal communication quality. Incorporates real-time audio analysis, sentiment trackers, and customized role prompts to build confident interviewing techniques."}
                </p>

                {/* Metrics */}
                <div className="grid grid-cols-3 gap-4 border-y border-border/30 py-4 font-mono">
                  <div>
                    <span className="text-xl font-bold text-foreground block">94%</span>
                    <span className="text-[10px] text-muted-foreground uppercase tracking-wider">Clarity Score</span>
                  </div>
                  <div>
                    <span className="text-xl font-bold text-primary block">{"< 1.5s"}</span>
                    <span className="text-[10px] text-muted-foreground uppercase tracking-wider">AI Latency</span>
                  </div>
                  <div>
                    <span className="text-xl font-bold text-secondary block">5k+</span>
                    <span className="text-[10px] text-muted-foreground uppercase tracking-wider">Interviews Run</span>
                  </div>
                </div>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2">
                  {["Next.js", "OpenAI API", "WebRTC", "Tailwind CSS", "Framer Motion"].map((tech) => (
                    <span key={tech} className="px-3 py-1 text-xs font-mono rounded-lg bg-muted text-muted-foreground border border-border/50">
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Links Buttons */}
                <div className="flex items-center gap-4 pt-2">
                  <a
                    href="https://github.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-5 py-2.5 rounded-xl text-sm font-semibold transition-all hover:scale-[1.02] active:scale-[0.98] shadow-md shadow-primary/20"
                  >
                    <span>Live Demo</span>
                    <ExternalLink className="h-4 w-4" />
                  </a>
                  <a
                    href="https://github.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-muted text-muted-foreground border border-border px-5 py-2.5 rounded-xl text-sm font-semibold transition-all hover:bg-accent hover:text-foreground"
                  >
                    <Github className="h-4 w-4" />
                    <span>Source Code</span>
                  </a>
                  <Link
                    href="#case-study-1"
                    className="text-sm font-semibold text-muted-foreground hover:text-foreground transition-colors py-2 px-1"
                  >
                    Case Study
                  </Link>
                </div>
              </div>

            </motion.div>

            {/* Project 2: AI Content Generator (Content Left, Visual Right) */}
            <motion.div 
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center"
            >
              {/* Content Left (Order adjustment on desktop) */}
              <div className="lg:col-span-6 space-y-6 order-2 lg:order-1">
                <div className="space-y-2">
                  <span className="text-xs font-mono font-bold tracking-widest text-secondary uppercase">
                    02 // GENERATIVE AI PLATFORM
                  </span>
                  <h3 className="font-display text-2xl sm:text-4xl font-extrabold tracking-tight text-foreground leading-none">
                    AI Content Generator
                  </h3>
                </div>

                <p className="font-sans text-base text-muted-foreground leading-relaxed">
                  {"An intelligent generation platform delivering marketing copies, documentation sheets, and abstract visuals in seconds. Combines context-aware templates with dual textual and visual outputs."}
                </p>

                {/* Metrics */}
                <div className="grid grid-cols-3 gap-4 border-y border-border/30 py-4 font-mono">
                  <div>
                    <span className="text-xl font-bold text-foreground block">10x</span>
                    <span className="text-[10px] text-muted-foreground uppercase tracking-wider">Writing Speed</span>
                  </div>
                  <div>
                    <span className="text-xl font-bold text-secondary block">150k+</span>
                    <span className="text-[10px] text-muted-foreground uppercase tracking-wider">Creations</span>
                  </div>
                  <div>
                    <span className="text-xl font-bold text-primary block">99.9%</span>
                    <span className="text-[10px] text-muted-foreground uppercase tracking-wider">Uptime Rate</span>
                  </div>
                </div>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2">
                  {["React", "Gemini API", "Node.js", "Firebase", "Tailwind CSS"].map((tech) => (
                    <span key={tech} className="px-3 py-1 text-xs font-mono rounded-lg bg-muted text-muted-foreground border border-border/50">
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Links Buttons */}
                <div className="flex items-center gap-4 pt-2">
                  <a
                    href="https://github.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-5 py-2.5 rounded-xl text-sm font-semibold transition-all hover:scale-[1.02] active:scale-[0.98] shadow-md shadow-primary/20"
                  >
                    <span>Live Demo</span>
                    <ExternalLink className="h-4 w-4" />
                  </a>
                  <a
                    href="https://github.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-muted text-muted-foreground border border-border px-5 py-2.5 rounded-xl text-sm font-semibold transition-all hover:bg-accent hover:text-foreground"
                  >
                    <Github className="h-4 w-4" />
                    <span>Source Code</span>
                  </a>
                  <Link
                    href="#case-study-2"
                    className="text-sm font-semibold text-muted-foreground hover:text-foreground transition-colors py-2 px-1"
                  >
                    Case Study
                  </Link>
                </div>
              </div>

              {/* Visual Mockup Right */}
              <div className="lg:col-span-6 flex items-center justify-center w-full order-1 lg:order-2">
                <SpotlightCard className="w-full flex flex-col p-6 shadow-2xl relative">
                  <div className="flex items-center justify-between border-b border-border/30 pb-3 mb-4 select-none">
                    <div className="flex gap-2">
                      <div className="h-2.5 w-2.5 rounded-full bg-[#ff5f56]" />
                      <div className="h-2.5 w-2.5 rounded-full bg-[#ffbd2e]" />
                      <div className="h-2.5 w-2.5 rounded-full bg-[#27c93f]" />
                    </div>
                    <span className="text-[11px] font-mono text-muted-foreground">ai_workspace.env</span>
                    <Code2 className="h-3.5 w-3.5 text-zinc-500" />
                  </div>

                  <div className="space-y-4 font-mono text-[10px] sm:text-xs">
                    <div className="p-3.5 rounded-xl bg-black/60 border border-border/30 text-zinc-300">
                      <span className="text-secondary font-bold">Prompt:</span>{" "}
                      <span>{"Create code visual background gradients..."}</span>
                    </div>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <div className="sm:col-span-2 p-3.5 rounded-xl bg-muted/40 border border-border/20 space-y-2 text-[10px] leading-relaxed text-zinc-400 overflow-hidden">
                        <div className="flex items-center justify-between text-zinc-500 border-b border-border/10 pb-1 mb-1">
                          <span>Output Editor</span>
                          <span className="text-emerald-500">streaming...</span>
                        </div>
                        <div className="text-zinc-200 font-bold">{"### Cyber Grid Style"}</div>
                        <div>{"Add smooth linear gradients mapped in 3D rotation panels."}</div>
                        <div className="w-1.5 h-3.5 bg-primary inline-block animate-pulse" />
                      </div>

                      <div className="rounded-xl border border-border/20 relative overflow-hidden flex items-center justify-center bg-black/40 aspect-[4/3] sm:aspect-auto">
                        <div className="absolute inset-0 bg-radial-gradient from-primary/30 via-secondary/15 to-transparent blur-md animate-pulse-slow" />
                        <div className="h-10 w-10 rounded-full border border-secondary/30 flex items-center justify-center animate-spin-slow relative z-10">
                          <Sparkles className="h-4 w-4 text-secondary" />
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="absolute -inset-px bg-gradient-to-r from-secondary/5 to-primary/5 opacity-0 group-hover:opacity-100 transition-opacity blur-xl rounded-3xl -z-10 pointer-events-none" />
                </SpotlightCard>
              </div>

            </motion.div>

            {/* Project 3: Indian Adventure Spots (Full-Width Magazine Layout) */}
            <motion.div 
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7 }}
              className="w-full"
            >
              <SpotlightCard className="w-full p-8 lg:p-12 shadow-2xl relative overflow-hidden">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                  
                  {/* Project Info Column */}
                  <div className="lg:col-span-5 space-y-6">
                    <div className="space-y-2">
                      <span className="text-xs font-mono font-bold tracking-widest text-primary uppercase">
                        03 // LUXURY GEOGRAPHIC PLATFORM
                      </span>
                      <h3 className="font-display text-2xl sm:text-4xl font-extrabold tracking-tight text-foreground leading-none">
                        Indian Adventure Spots
                      </h3>
                    </div>

                    <p className="font-sans text-base text-muted-foreground leading-relaxed">
                      {"A high-end geographic index map plotting remote hiking trails, extreme motorcycle pathways, and travel forecast logbooks. Features interactive contours, altitude graphics, and offline planning kits."}
                    </p>

                    {/* Metrics */}
                    <div className="grid grid-cols-3 gap-4 border-y border-border/30 py-4 font-mono">
                      <div>
                        <span className="text-xl font-bold text-foreground block">120+</span>
                        <span className="text-[10px] text-muted-foreground uppercase tracking-wider">Spots Mapped</span>
                      </div>
                      <div>
                        <span className="text-xl font-bold text-primary block">10k+</span>
                        <span className="text-[10px] text-muted-foreground uppercase tracking-wider">Active Users</span>
                      </div>
                      <div>
                        <span className="text-xl font-bold text-secondary block">4.8★</span>
                        <span className="text-[10px] text-muted-foreground uppercase tracking-wider">User Rating</span>
                      </div>
                    </div>

                    {/* Tech Stack */}
                    <div className="flex flex-wrap gap-2">
                      {["Next.js", "Mapbox GL", "Framer Motion", "Tailwind CSS", "PostgreSQL"].map((tech) => (
                        <span key={tech} className="px-3 py-1 text-xs font-mono rounded-lg bg-muted text-muted-foreground border border-border/50">
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Links Buttons */}
                    <div className="flex items-center gap-4 pt-2">
                      <a
                        href="https://github.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-5 py-2.5 rounded-xl text-sm font-semibold transition-all hover:scale-[1.02] active:scale-[0.98] shadow-md shadow-primary/20"
                      >
                        <span>Live Demo</span>
                        <ExternalLink className="h-4 w-4" />
                      </a>
                      <a
                        href="https://github.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 bg-muted text-muted-foreground border border-border px-5 py-2.5 rounded-xl text-sm font-semibold transition-all hover:bg-accent hover:text-foreground"
                      >
                        <Github className="h-4 w-4" />
                        <span>Source Code</span>
                      </a>
                      <Link
                        href="#case-study-3"
                        className="text-sm font-semibold text-muted-foreground hover:text-foreground transition-colors py-2 px-1"
                      >
                        Case Study
                      </Link>
                    </div>
                  </div>

                  {/* Topographic Visual Column */}
                  <div className="lg:col-span-7 flex flex-col gap-4 w-full">
                    <div className="rounded-2xl bg-black/45 border border-border/30 p-5 flex flex-col justify-between aspect-[16/10] relative overflow-hidden group/map select-none">
                      <div className="flex items-center justify-between border-b border-border/20 pb-2.5 mb-3 font-mono text-[10px] text-zinc-400 relative z-10">
                        <div className="flex items-center gap-1.5">
                          <Compass className="h-3.5 w-3.5 text-primary animate-spin-slow" />
                          <span>topographical_mapper_in_01</span>
                        </div>
                        <span className="text-secondary">Ladakh Sector active</span>
                      </div>

                      <div className="absolute inset-0 opacity-15 pointer-events-none select-none">
                        <svg className="w-full h-full stroke-primary/30 fill-none" viewBox="0 0 500 300">
                          <path d="M 10,120 Q 150,40 300,120 T 490,120" strokeWidth="1" />
                          <path d="M 10,180 Q 150,100 300,180 T 490,180" strokeWidth="1.5" />
                          <path d="M 10,240 Q 150,160 300,240 T 490,240" strokeWidth="1" />
                          <circle cx="120" cy="80" r="40" strokeWidth="0.5" strokeDasharray="3 3" />
                          <circle cx="350" cy="180" r="60" strokeWidth="0.5" strokeDasharray="3 3" />
                        </svg>
                      </div>

                      <div className="absolute top-[28%] left-[23%] flex flex-col items-center z-10 pointer-events-auto">
                        <div className="relative flex h-3 w-3 items-center justify-center cursor-pointer">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
                          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-primary" />
                        </div>
                        <div className="mt-1 px-2 py-0.5 rounded bg-muted/95 border border-border text-[8px] font-mono font-semibold">
                          Leh
                        </div>
                      </div>

                      <div className="absolute top-[55%] left-[68%] flex flex-col items-center z-10 pointer-events-auto">
                        <div className="relative flex h-3 w-3 items-center justify-center cursor-pointer">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary opacity-75" />
                          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-secondary" />
                        </div>
                        <div className="mt-1 px-2 py-0.5 rounded bg-muted/95 border border-border text-[8px] font-mono font-semibold">
                          Munnar
                        </div>
                      </div>

                      <div className="flex grid grid-cols-2 gap-4 mt-auto relative z-10 select-none">
                        <div className="p-3 rounded-xl bg-black/60 border border-border/20 font-mono text-[9px] sm:text-[10px] space-y-1">
                          <span className="text-zinc-500 block uppercase tracking-wider">Sector Elevation</span>
                          <span className="text-zinc-200 font-bold block">4,200 meters</span>
                          <div className="h-1 bg-border rounded-full overflow-hidden mt-1.5">
                            <div className="h-full bg-primary" style={{ width: "70%" }} />
                          </div>
                        </div>

                        <div className="p-3 rounded-xl bg-black/60 border border-border/20 font-mono text-[9px] sm:text-[10px] space-y-1">
                          <span className="text-zinc-500 block uppercase tracking-wider">Current Forecast</span>
                          <span className="text-emerald-400 font-bold block">Clear // -2°C</span>
                          <span className="text-[8px] text-zinc-500 block">Wind Direction: NNE 14km/h</span>
                        </div>
                      </div>
                    </div>
                  </div>

                </div>
              </SpotlightCard>
            </motion.div>

          </div>

        </div>
      </section>

      {/* ----------------- DEVELOPER COMMAND CENTER ----------------- */}
      <section 
        id="about" 
        className="py-24 border-t border-border/40 relative overflow-hidden bg-background/40"
      >
        <div className="absolute inset-0 grid-bg pointer-events-none -z-10 opacity-50" />

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10 w-full">
          
          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
            <span className="inline-flex items-center gap-1 bg-primary/10 text-primary border border-primary/25 rounded-full px-3 py-1.5 text-xs font-mono font-bold uppercase tracking-wider">
              <Zap className="h-3.5 w-3.5" />
              <span>Ecosystem Metrics</span>
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-black tracking-tight text-foreground uppercase animate-fade-in">
              Developer Command Center
            </h2>
            <p className="font-sans text-base sm:text-lg text-muted-foreground leading-relaxed">
              {"A live overview of my journey, expertise, and development ecosystem."}
            </p>
          </div>

          {/* OS Dashboard Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* LEFT COLUMN: Profile & Timeline (4/12 width) */}
            <div className="lg:col-span-5 space-y-8 flex flex-col">
              
              {/* Profile Core Module */}
              <SpotlightCard className="w-full flex flex-col p-6 shadow-xl relative">
                <div className="flex items-center justify-between border-b border-border/20 pb-3.5 mb-4">
                  <div className="flex items-center gap-1.5 font-mono text-[10px] text-zinc-500">
                    <User className="h-3.5 w-3.5 text-primary" />
                    <span>system_profile_v1.0</span>
                  </div>
                  <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 text-[9px] font-mono select-none">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-ping" />
                    <span>ONLINE</span>
                  </span>
                </div>

                <div className="flex items-center gap-4">
                  {/* Glowing core indicator */}
                  <div className="relative h-14 w-14 rounded-2xl bg-gradient-to-tr from-primary to-secondary flex items-center justify-center border border-primary/30 shadow-lg shadow-primary/25 overflow-hidden">
                    <span className="font-display font-black text-xl text-primary-foreground select-none">U</span>
                    <div className="absolute inset-0 bg-white/10 opacity-0 hover:opacity-100 transition-opacity" />
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-bold tracking-tight">Mohd Uzaif Siddiqui</h3>
                    <p className="text-xs font-mono text-muted-foreground">Frontend Developer | MCA Student</p>
                  </div>
                </div>

                <div className="h-px bg-border/20 my-4" />

                {/* Status Indicator grid */}
                <div className="grid grid-cols-2 gap-4 font-mono text-[10px] text-zinc-400">
                  <div className="p-3 rounded-xl bg-black/35 border border-border/20">
                    <span className="text-zinc-500 block uppercase mb-1">Ecosystem Status</span>
                    <span className="text-secondary font-bold">Deploying Features</span>
                  </div>
                  <div className="p-3 rounded-xl bg-black/35 border border-border/20">
                    <span className="text-zinc-500 block uppercase mb-1">MCA Timeline</span>
                    <span className="text-primary font-bold">2025 - Present</span>
                  </div>
                </div>
              </SpotlightCard>

              {/* Mission Timeline Module */}
              <SpotlightCard className="w-full flex flex-col p-6 shadow-xl relative">
                <div className="flex items-center gap-1.5 font-mono text-[10px] text-zinc-500 border-b border-border/20 pb-3.5 mb-4">
                  <Layers className="h-3.5 w-3.5 text-primary" />
                  <span>mission_roadmap.sh</span>
                </div>

                <div className="relative border-l border-border/30 pl-5 ml-2.5 space-y-6 text-left font-sans">
                  {milestones.map((step, idx) => (
                    <motion.div 
                      key={step.title}
                      initial={{ opacity: 0, x: -15 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, margin: "-80px" }}
                      transition={{ duration: 0.5, delay: idx * 0.1 }}
                      className="relative space-y-1.5"
                    >
                      {/* Timeline Glow Indicator Dot */}
                      <span className="absolute -left-[27.5px] top-1.5 flex h-3.5 w-3.5 items-center justify-center">
                        <span className="absolute h-full w-full rounded-full bg-primary/20 animate-pulse" />
                        <span className="h-2 w-2 rounded-full bg-primary border border-background" />
                      </span>
                      
                      <div className="flex items-center justify-between text-xs font-mono">
                        <span className="font-bold text-foreground">{step.title}</span>
                        <span className="text-zinc-500 text-[9px]">{step.year}</span>
                      </div>
                      <p className="text-xs text-muted-foreground leading-relaxed">
                        {step.desc}
                      </p>
                    </motion.div>
                  ))}
                </div>
              </SpotlightCard>

            </div>

            {/* RIGHT COLUMN: Terminal & Tech Networks (7/12 width) */}
            <div className="lg:col-span-7 space-y-8 flex flex-col">
              
              {/* Interactive Developer Terminal */}
              <SpotlightCard className="w-full flex flex-col p-5 shadow-xl relative bg-black/45">
                {/* Header Window Controls */}
                <div className="flex items-center justify-between border-b border-border/20 pb-3 mb-4 select-none">
                  <div className="flex gap-2">
                    <div className="h-2.5 w-2.5 rounded-full bg-[#ff5f56]" />
                    <div className="h-2.5 w-2.5 rounded-full bg-[#ffbd2e]" />
                    <div className="h-2.5 w-2.5 rounded-full bg-[#27c93f]" />
                  </div>
                  <span className="text-[10px] font-mono text-zinc-400">interactive_terminal // sh</span>
                  <Terminal className="h-3.5 w-3.5 text-zinc-500" />
                </div>

                {/* Log Outputs */}
                <div className="min-h-[160px] max-h-[200px] overflow-y-auto font-mono text-[11px] text-zinc-400 space-y-2.5 pr-2 select-text">
                  {terminalHistory.map((item, index) => (
                    <div key={index} className="space-y-1">
                      <div className="flex items-center gap-1.5 text-zinc-200">
                        <span className="text-primary font-black">&gt;</span>
                        <span>{item.cmd}</span>
                      </div>
                      <div className="text-muted-foreground pl-3 whitespace-pre-wrap leading-relaxed">
                        {item.output}
                      </div>
                    </div>
                  ))}
                  <div ref={terminalEndRef} />
                </div>

                {/* Input Prompt */}
                <div className="flex items-center gap-2 border-t border-border/20 pt-3.5 mt-4">
                  <span className="font-mono text-xs text-primary font-black select-none">&gt;</span>
                  <input
                    type="text"
                    value={terminalInput}
                    onChange={(e) => setTerminalInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        executeCommand(terminalInput);
                      }
                    }}
                    placeholder="Type help or whoami..."
                    className="flex-grow bg-transparent text-xs text-zinc-100 border-none outline-none font-mono focus:ring-0 placeholder-zinc-600"
                  />
                </div>

                {/* Quick Helper badging buttons */}
                <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-border/10 mt-3 select-none">
                  <span className="text-[8px] font-mono text-zinc-500 uppercase tracking-wider">Quick Commands:</span>
                  {["whoami", "role", "education", "stack", "status", "clear"].map((cmd) => (
                    <button
                      key={cmd}
                      onClick={() => executeCommand(cmd)}
                      className="px-2 py-0.5 text-[9px] font-mono rounded bg-muted hover:bg-primary/20 hover:text-primary border border-border/40 hover:border-primary/20 transition-all cursor-pointer"
                    >
                      {cmd}
                    </button>
                  ))}
                </div>
              </SpotlightCard>

              {/* Interactive SVG Network Map */}
              <SpotlightCard className="w-full flex flex-col p-6 shadow-xl relative overflow-hidden">
                <div className="flex items-center justify-between border-b border-border/20 pb-3.5 mb-4 select-none">
                  <div className="flex items-center gap-1.5 font-mono text-[10px] text-zinc-500">
                    <Compass className="h-3.5 w-3.5 text-primary" />
                    <span>ecosystem_network_visualizer</span>
                  </div>
                  <span className="text-[9px] font-mono text-zinc-500">Hover nodes to track linkages</span>
                </div>

                {/* SVG Visual Network Canvas */}
                <div className="relative w-full aspect-[16/9] min-h-[220px] bg-black/20 border border-border/20 rounded-2xl flex items-center justify-center select-none overflow-hidden">
                  <svg className="absolute inset-0 w-full h-full stroke-zinc-700/35" viewBox="0 0 480 280">
                    {/* Visual linkage lines */}
                    {techConnections.map((conn, idx) => {
                      const fromNode = techNodes.find((n) => n.id === conn.from);
                      const toNode = techNodes.find((n) => n.id === conn.to);
                      if (!fromNode || !toNode) return null;

                      const isHighlighted = hoveredNode === conn.from || hoveredNode === conn.to;

                      return (
                        <line
                          key={idx}
                          x1={fromNode.x}
                          y1={fromNode.y}
                          x2={toNode.x}
                          y2={toNode.y}
                          className="transition-all duration-500"
                          stroke={isHighlighted ? "#6366f1" : "rgba(255,255,255,0.06)"}
                          strokeWidth={isHighlighted ? 1.8 : 0.8}
                          strokeDasharray={isHighlighted ? "none" : "3 3"}
                        />
                      );
                    })}

                    {/* Nodes group */}
                    {techNodes.map((node) => (
                      <g
                        key={node.id}
                        className="cursor-pointer"
                        onMouseEnter={() => setHoveredNode(node.id)}
                        onMouseLeave={() => setHoveredNode(null)}
                      >
                        {hoveredNode === node.id && (
                          <circle
                            cx={node.x}
                            cy={node.y}
                            r="18"
                            className="fill-primary/25 filter blur-sm transition-all duration-300"
                          />
                        )}
                        <circle
                          cx={node.x}
                          cy={node.y}
                          r="6.5"
                          className={`stroke-2 transition-all duration-300 ${hoveredNode === node.id ? "fill-primary stroke-primary-foreground scale-110" : "fill-muted stroke-border/80"}`}
                        />
                        <text
                          x={node.x}
                          y={node.y - 12}
                          textAnchor="middle"
                          className={`text-[9px] font-mono font-bold select-none transition-colors duration-300 ${hoveredNode === node.id ? "fill-primary font-black scale-105" : "fill-zinc-400"}`}
                        >
                          {node.label}
                        </text>
                      </g>
                    ))}
                  </svg>
                </div>
              </SpotlightCard>

              {/* Current Focus Dashboard */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                
                <SpotlightCard className="p-5 flex gap-4 shadow-sm border border-border/20">
                  <div className="bg-primary/10 text-primary p-2.5 h-10 w-10 rounded-xl flex items-center justify-center border border-primary/20 shrink-0">
                    <Video className="h-5 w-5" />
                  </div>
                  <div className="space-y-1">
                    <h4 className="font-sans text-sm font-semibold">Building Modern Web Apps</h4>
                    <p className="text-xs text-muted-foreground leading-normal">
                      Creating high-fidelity front-ends that compile smoothly and execute fast.
                    </p>
                  </div>
                </SpotlightCard>

                <SpotlightCard className="p-5 flex gap-4 shadow-sm border border-border/20">
                  <div className="bg-secondary/10 text-secondary p-2.5 h-10 w-10 rounded-xl flex items-center justify-center border border-secondary/20 shrink-0">
                    <BookOpen className="h-5 w-5" />
                  </div>
                  <div className="space-y-1">
                    <h4 className="font-sans text-sm font-semibold">Advanced Architecture</h4>
                    <p className="text-xs text-muted-foreground leading-normal">
                      Studying complex layouts, rendering strategies, state models, and systems.
                    </p>
                  </div>
                </SpotlightCard>

                <SpotlightCard className="p-5 flex gap-4 shadow-sm border border-border/20">
                  <div className="bg-secondary/10 text-secondary p-2.5 h-10 w-10 rounded-xl flex items-center justify-center border border-secondary/20 shrink-0">
                    <Layers className="h-5 w-5" />
                  </div>
                  <div className="space-y-1">
                    <h4 className="font-sans text-sm font-semibold">Scalable UI Systems</h4>
                    <p className="text-xs text-muted-foreground leading-normal">
                      Engineering reusable themes, visual components, hooks, and spacing layers.
                    </p>
                  </div>
                </SpotlightCard>

                <SpotlightCard className="p-5 flex gap-4 shadow-sm border border-border/20">
                  <div className="bg-primary/10 text-primary p-2.5 h-10 w-10 rounded-xl flex items-center justify-center border border-primary/20 shrink-0">
                    <Zap className="h-5 w-5" />
                  </div>
                  <div className="space-y-1">
                    <h4 className="font-sans text-sm font-semibold">Developer Experience</h4>
                    <p className="text-xs text-muted-foreground leading-normal">
                      Improving productivity setups, bundle analysis, and continuous delivery loops.
                    </p>
                  </div>
                </SpotlightCard>

              </div>

            </div>

          </div>

        </div>
      </section>
    </div>
  );
}
