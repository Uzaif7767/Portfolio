"use client";

import React, { useState, useEffect } from "react";
import { motion, Variants, useMotionValue, useMotionTemplate, useSpring, MotionValue } from "framer-motion";
import { Github, Linkedin, Mail, FileText, ArrowRight, ChevronRight } from "lucide-react";
import Link from "next/link";
import { useMousePosition } from "@/hooks/useMousePosition";
import { roles } from "@/data/contact";
import MagneticButton from "@/components/ui/MagneticButton";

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

// Interactive floating skills orb with cursor repulsion
interface FloatingOrbProps {
  children: React.ReactNode;
  badgeX: number;
  badgeY: number;
  mouseX: MotionValue<number>;
  mouseY: MotionValue<number>;
  glowColor: "cyan" | "white" | "sky" | "amber" | "orange";
  className?: string;
  style?: React.CSSProperties;
}

function FloatingOrb({ children, badgeX, badgeY, mouseX, mouseY, glowColor, className, style }: FloatingOrbProps) {
  const orbX = useMotionValue(0);
  const orbY = useMotionValue(0);

  const springX = useSpring(orbX, { stiffness: 80, damping: 15 });
  const springY = useSpring(orbY, { stiffness: 80, damping: 15 });

  useEffect(() => {
    const handleMouseChange = () => {
      const latestX = mouseX.get();
      const latestY = mouseY.get();
      const dx = badgeX - latestX;
      const dy = badgeY - latestY;
      const dist = Math.sqrt(dx * dx + dy * dy);
      
      if (dist < 180) {
        // Push away relative to proximity
        const force = (180 - dist) * 0.25; // Push strength up to 45px
        const angle = Math.atan2(dy, dx);
        orbX.set(Math.cos(angle) * force);
        orbY.set(Math.sin(angle) * force);
      } else {
        orbX.set(0);
        orbY.set(0);
      }
    };

    const unsubscribeX = mouseX.on("change", handleMouseChange);
    const unsubscribeY = mouseY.on("change", handleMouseChange);

    return () => {
      unsubscribeX();
      unsubscribeY();
    };
  }, [mouseX, mouseY, badgeX, badgeY, orbX, orbY]);

  const glowStyles = {
    cyan: "shadow-[0_0_20px_rgba(6,182,212,0.18)] border-cyan-500/35 hover:border-cyan-400/70 hover:shadow-[0_0_30px_rgba(6,182,212,0.35)] bg-gradient-to-br from-cyan-950/20 to-card/25 text-cyan-400",
    white: "shadow-[0_0_20px_rgba(255,255,255,0.12)] border-white/20 hover:border-white/50 hover:shadow-[0_0_30px_rgba(255,255,255,0.25)] bg-gradient-to-br from-zinc-800/10 to-card/25 text-foreground",
    sky: "shadow-[0_0_20px_rgba(14,165,233,0.18)] border-sky-500/35 hover:border-sky-400/70 hover:shadow-[0_0_30px_rgba(14,165,233,0.35)] bg-gradient-to-br from-sky-950/20 to-card/25 text-sky-400",
    amber: "shadow-[0_0_20px_rgba(245,158,11,0.18)] border-amber-500/35 hover:border-amber-400/70 hover:shadow-[0_0_30px_rgba(245,158,11,0.35)] bg-gradient-to-br from-amber-950/20 to-card/25 text-amber-500",
    orange: "shadow-[0_0_20px_rgba(249,115,22,0.18)] border-orange-500/35 hover:border-orange-400/70 hover:shadow-[0_0_30px_rgba(249,115,22,0.35)] bg-gradient-to-br from-orange-950/20 to-card/25 text-orange-500"
  };

  return (
    <motion.div
      style={{
        ...style,
        x: springX,
        y: springY,
      }}
      className={`absolute select-none z-20 ${className || ""}`}
    >
      <motion.div
        animate={{
          y: [0, -10, 0],
          rotate: [0, 2, -2, 0]
        }}
        transition={{
          duration: 5 + (Math.abs(Math.sin(badgeX) * 1000 + Math.cos(badgeY) * 1000) % 20) * 0.1,
          repeat: Infinity,
          ease: "easeInOut",
          delay: (Math.abs(Math.sin(badgeX) * 1000 + Math.cos(badgeY) * 1000) % 15) * 0.1
        }}
        whileHover={{ scale: 1.15 }}
        className={`w-14 h-14 rounded-full backdrop-blur-md border flex items-center justify-center transition-all duration-300 group/orb relative ${glowStyles[glowColor]}`}
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(255,255,255,0.18),transparent_50%)] rounded-full pointer-events-none" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_70%,rgba(0,0,0,0.1),transparent_50%)] rounded-full pointer-events-none" />
        <div className="relative z-10 flex items-center justify-center w-full h-full">{children}</div>
      </motion.div>
    </motion.div>
  );
}

export default function Hero() {
  // 3D Parallax Mouse Tracking (Subtle Tilt)
  const { springX, springY, handleMouseMove, handleMouseLeave } = useMousePosition(
    [-300, 300],
    [-300, 300],
    [4, -4],  // Subtle tilt rotateX
    [-4, 4]   // Subtle tilt rotateY
  );

  // Mouse coordinates to feed into the Floating orbs repulsion math
  const cardMouseX = useMotionValue(0);
  const cardMouseY = useMotionValue(0);

  // Glare motion values for code card 3D depth sheen
  const glareX = useMotionValue(0);
  const glareY = useMotionValue(0);
  const glareOpacity = useMotionValue(0);

  const springGlareX = useSpring(glareX, { stiffness: 120, damping: 20 });
  const springGlareY = useSpring(glareY, { stiffness: 120, damping: 20 });
  const springGlareOpacity = useSpring(glareOpacity, { stiffness: 120, damping: 20 });

  const handleCardMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    handleMouseMove(e);
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    
    // Map cursor location relative to card center
    cardMouseX.set(e.clientX - rect.left - width / 2);
    cardMouseY.set(e.clientY - rect.top - height / 2);

    // Percentage coordinates for glare overlay
    glareX.set(((e.clientX - rect.left) / width) * 100);
    glareY.set(((e.clientY - rect.top) / height) * 100);
    glareOpacity.set(0.12);
  };

  const handleCardMouseLeave = () => {
    handleMouseLeave();
    cardMouseX.set(9999); // Place far away on leave to prevent pull
    cardMouseY.set(9999);
    glareOpacity.set(0);
  };

  const handleResumeClick = () => {
    fetch("/resume.pdf", { method: "HEAD" }).then((res) => {
      if (!res.ok) {
        console.warn("Resume file (public/resume.pdf) is missing. Please ensure it is uploaded to the public directory.");
      }
    }).catch(() => {
      console.warn("Resume file (public/resume.pdf) check failed.");
    });
  };

  // Section Cursor Spotlight
  const sectionMouseX = useMotionValue(0);
  const sectionMouseY = useMotionValue(0);
  const spotlightOpacity = useMotionValue(0);

  const springSpotlightX = useSpring(sectionMouseX, { stiffness: 60, damping: 20 });
  const springSpotlightY = useSpring(sectionMouseY, { stiffness: 60, damping: 20 });
  const springSpotlightOpacity = useSpring(spotlightOpacity, { stiffness: 100, damping: 20 });

  const handleSectionMouseMove = (event: React.MouseEvent<HTMLElement>) => {
    const { left, top } = event.currentTarget.getBoundingClientRect();
    sectionMouseX.set(event.clientX - left);
    sectionMouseY.set(event.clientY - top);
    spotlightOpacity.set(0.35); // soft low opacity spotlight
  };

  const handleSectionMouseLeave = () => {
    spotlightOpacity.set(0);
  };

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
      onMouseMove={handleSectionMouseMove}
      onMouseLeave={handleSectionMouseLeave}
      className="flex-grow flex items-center justify-center min-h-[calc(100vh-4rem)] py-8 md:py-12 lg:py-16 relative overflow-hidden"
    >
      {/* Background Motion Layer: Drifting radial glow spheres */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none -z-20">
        <motion.div
          animate={{
            x: ["-10%", "10%", "-5%", "-10%"],
            y: ["-10%", "5%", "15%", "-10%"],
            scale: [1, 1.15, 0.9, 1],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -top-40 -left-40 w-96 h-96 rounded-full bg-primary/8 blur-[100px]"
        />
        <motion.div
          animate={{
            x: ["10%", "-10%", "5%", "10%"],
            y: ["10%", "-5%", "-15%", "10%"],
            scale: [1, 0.9, 1.2, 1],
          }}
          transition={{
            duration: 30,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -bottom-40 -right-40 w-96 h-96 rounded-full bg-secondary/8 blur-[100px]"
        />
      </div>

      {/* Subtle grid movement */}
      <motion.div 
        className="absolute inset-0 grid-bg opacity-30 pointer-events-none -z-10"
        animate={{
          backgroundPosition: ["0px 0px", "40px 40px"],
        }}
        transition={{
          duration: 20,
          ease: "linear",
          repeat: Infinity,
        }}
      />

      {/* Subtle cursor spotlight overlay */}
      <motion.div
        className="pointer-events-none absolute inset-0 transition duration-300 pointer-events-none -z-10"
        style={{
          background: useMotionTemplate`
            radial-gradient(
              700px circle at ${springSpotlightX}px ${springSpotlightY}px,
              rgba(99, 102, 241, 0.08),
              transparent 80%
            )
          `,
          opacity: springSpotlightOpacity,
        }}
      />

      {/* Ambient glow particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none -z-10 select-none">
        <motion.div
          animate={{ x: [0, 40, -20, 0], y: [0, -50, 30, 0], opacity: [0.2, 0.5, 0.2] }}
          transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/4 left-1/3 w-2 h-2 rounded-full bg-primary/30 blur-[1px]"
        />
        <motion.div
          animate={{ x: [0, -35, 50, 0], y: [0, 70, -40, 0], opacity: [0.15, 0.4, 0.15] }}
          transition={{ duration: 19, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-1/4 right-1/4 w-2.5 h-2.5 rounded-full bg-secondary/25 blur-[2px]"
        />
        <motion.div
          animate={{ x: [0, 25, -45, 0], y: [0, 40, 50, 0], opacity: [0.2, 0.6, 0.2] }}
          transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/2 left-1/4 w-1.5 h-1.5 rounded-full bg-indigo-500/35 blur-[1px]"
        />
        <motion.div
          animate={{ x: [0, 30, -30, 0], y: [0, 30, -60, 0], opacity: [0.1, 0.5, 0.1] }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          className="absolute top-1/3 right-1/3 w-2 h-2 rounded-full bg-emerald-500/25 blur-[1px]"
        />
        <motion.div
          animate={{ x: [0, -20, 20, 0], y: [0, -40, 40, 0], opacity: [0.15, 0.55, 0.15] }}
          transition={{ duration: 24, repeat: Infinity, ease: "easeInOut", delay: 4 }}
          className="absolute bottom-1/3 left-1/2 w-2 h-2 rounded-full bg-cyan-500/30 blur-[2px]"
        />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full z-10 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Left Column: Text Content & CTAs */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="lg:col-span-7 flex flex-col items-start space-y-6 text-left"
          >
            {/* Availability Badge Upgrade */}
            <motion.div 
              variants={itemVariants}
              animate={{
                scale: [1, 1.02, 1],
                boxShadow: [
                  "0 0 0 0 rgba(16,185,129,0.2)", 
                  "0 0 0 10px rgba(16,185,129,0)", 
                  "0 0 0 0 rgba(16,185,129,0.2)"
                ],
              }}
              transition={{ 
                duration: 2.5, 
                repeat: Infinity, 
                ease: "easeInOut" 
              }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 select-none backdrop-blur-sm relative overflow-hidden"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500 shadow-[0_0_8px_#10b981]"></span>
              </span>
              <span className="relative z-10 font-mono tracking-wider">Available for Opportunities</span>
              <div className="absolute inset-0 bg-emerald-500/5 animate-pulse" style={{ animationDuration: "2s" }} />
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
                {"I build modern web applications focused on performance, scalability, clean architecture, and exceptional user experiences. Passionate about transforming ideas into polished digital products."}
              </p>
            </motion.div>

            {/* CTA Button Group */}
            <motion.div variants={itemVariants} className="flex flex-wrap items-center gap-4 w-full">
              <MagneticButton>
                <Link
                  href="#projects"
                  className="group inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-2xl font-medium transition-all duration-300 shadow-[0_0_15px_rgba(99,102,241,0.2)] hover:shadow-[0_0_25px_rgba(99,102,241,0.45)] hover:scale-[1.02] active:scale-[0.98] border border-primary/20 hover:border-primary/40 cursor-pointer relative overflow-hidden"
                >
                  <span className="absolute inset-0 bg-gradient-to-r from-white/12 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <span>View Projects</span>
                  <ArrowRight className="h-4 w-4 group-hover:translate-x-2 transition-transform duration-300 ease-out" />
                </Link>
              </MagneticButton>

              <MagneticButton>
                <a
                  href="/resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={handleResumeClick}
                  className="inline-flex items-center gap-2 bg-muted text-muted-foreground border border-border px-6 py-3 rounded-2xl font-medium hover:bg-accent hover:text-foreground hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer"
                >
                  <FileText className="h-4 w-4" />
                  <span>Download Resume</span>
                </a>
              </MagneticButton>

              <Link
                href="#contact"
                className="group relative inline-flex items-center gap-1.5 py-3 px-3 rounded-2xl font-medium text-muted-foreground hover:text-foreground hover:translate-x-0.5 transition-all duration-300 cursor-pointer overflow-hidden"
              >
                <span>Contact Me</span>
                <ChevronRight className="h-4 w-4 group-hover:translate-x-1.5 transition-transform duration-300 text-primary" />
                <span className="absolute bottom-1.5 left-3 w-0 h-[2px] bg-gradient-to-r from-primary to-secondary transition-all duration-300 group-hover:w-[calc(100%-1.5rem)]" />
              </Link>
            </motion.div>

            {/* Social Link Indicators */}
            <motion.div variants={itemVariants} className="flex items-center gap-4 pt-4 border-t border-border/40 w-full sm:w-auto">
              <span className="text-xs font-mono font-medium text-muted-foreground uppercase tracking-wider">
                Connect
              </span>
              <div className="flex gap-3">
                <a
                  href="https://github.com/Uzaif7767"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-xl bg-muted text-muted-foreground hover:bg-accent hover:text-primary transition-all border border-border hover:border-primary/20 hover:scale-105"
                  aria-label="GitHub"
                >
                  <Github className="h-4.5 w-4.5" />
                </a>
                <a
                  href="https://www.linkedin.com/in/uzaif-siddiqui/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-xl bg-muted text-muted-foreground hover:bg-accent hover:text-primary transition-all border border-border hover:border-primary/20 hover:scale-105"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="h-4.5 w-4.5" />
                </a>
                <a
                  href="mailto:uzaifsid83@gmail.com.com"
                  className="p-2.5 rounded-xl bg-muted text-muted-foreground hover:bg-accent hover:text-primary transition-all border border-border hover:border-primary/20 hover:scale-105"
                  aria-label="Email"
                >
                  <Mail className="h-4.5 w-4.5" />
                </a>
              </div>
            </motion.div>

          </motion.div>

          {/* Right Column: Premium Interactive 3D Visual */}
          <div className="lg:col-span-5 flex items-center justify-center perspective-[1000px] relative">
            <motion.div
              style={{ rotateX: springX, rotateY: springY, transformStyle: "preserve-3d" }}
              onMouseMove={handleCardMouseMove}
              onMouseLeave={handleCardMouseLeave}
              initial={{ opacity: 0, scale: 0.95, rotateY: 5 }}
              animate={{ opacity: 1, scale: 1, rotateY: 0 }}
              transition={{ duration: 0.8, type: "spring", bounce: 0.2 }}
              className="relative w-full max-w-sm sm:max-w-md xl:max-w-lg aspect-[4/3] sm:aspect-square glass rounded-3xl p-5 shadow-2xl flex flex-col cursor-pointer border border-primary/15 hover:border-primary/30 transition-colors group z-10"
            >
              {/* Parallax Depth Glow */}
              <div 
                className="absolute inset-0 bg-radial-gradient from-primary/8 opacity-0 group-hover:opacity-100 transition-opacity blur-2xl pointer-events-none rounded-3xl"
                style={{ transform: "translateZ(-20px)" }}
              />

              {/* Glossy Sheen/Glare overlay */}
              <motion.div
                className="absolute inset-0 rounded-3xl pointer-events-none z-30"
                style={{
                  background: useMotionTemplate`
                    radial-gradient(
                      circle at ${springGlareX}% ${springGlareY}%,
                      rgba(255, 255, 255, 0.12) 0%,
                      transparent 50%
                    )
                  `,
                  opacity: springGlareOpacity,
                }}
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
              <div className="font-mono text-[11px] sm:text-xs text-zinc-400 space-y-2 select-none overflow-x-auto text-left">
                <div>
                  <span className="text-pink-500">const</span> <span className="text-cyan-400">uzaif</span> = <span className="text-amber-300">{"{"}</span>
                </div>
                <div className="pl-4">
                  <span className="text-zinc-500">role:</span> <span className="text-emerald-400">{"\"Frontend Engineer\""}</span>,
                </div>
                <div className="pl-4">
                  <span className="text-zinc-500">education:</span> <span className="text-emerald-400">{"\"Master of Computer Applications\""}</span>,
                </div>
                <div className="pl-4">
                  <span className="text-zinc-500">stack:</span> <span className="text-indigo-400">{"[\"React\", \"Next.js\", \"TypeScript\"]"}</span>,
                </div>
                <div className="pl-4">
                  <span className="text-zinc-500">focus:</span> <span className="text-emerald-400">{"\"Performance & UX\""}</span>,
                </div>
                <div className="pl-4">
                  <span className="text-zinc-500">goal:</span> <span className="text-emerald-400">{"\"Build scalable digital products\""}</span>,
                </div>
                <div className="pl-4">
                  <span className="text-zinc-500">status:</span> <span className="text-emerald-400">{"\"Building Products\""}</span>,
                </div>
                <div className="pl-4">
                  <span className="text-zinc-500">availability:</span> <span className="text-emerald-400">{"\"Open\""}</span>
                </div>
                <div>
                  <span className="text-amber-300">{"};"}</span>
                </div>
              </div>

              {/* Divider */}
              <div className="h-px bg-border/40 my-4" />

              {/* Simulated Command Terminal Mockup */}
              <div className="flex-grow rounded-2xl bg-black/40 border border-border/30 p-4 font-mono text-[10px] sm:text-xs select-none text-left">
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
                    Focus: Frontend Architecture & Performance <br />
                    State: Shipping production-ready interfaces... <br />
                    Status: Available
                  </div>
                  <div className="flex items-center gap-1 text-emerald-400 pt-1">
                    <span className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-400 animate-ping" />
                    <span>System online. Signals active.</span>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Floating Tech Orbs circling the Visual Area with Repulsion */}
            
            {/* React Orb */}
            <FloatingOrb 
              badgeX={180} 
              badgeY={-180} 
              mouseX={cardMouseX} 
              mouseY={cardMouseY}
              glowColor="cyan"
              className="-top-6 -right-6"
              style={{ transform: "translateZ(50px)", transformStyle: "preserve-3d" }}
            >
              <svg viewBox="-11.5 -10.23174 23 20.46348" className="h-6 w-6 animate-pulse-slow">
                <circle cx="0" cy="0" r="2.05" fill="currentColor" />
                <g stroke="currentColor" strokeWidth="1.2" fill="none">
                  <ellipse rx="11" ry="4.2" />
                  <ellipse rx="11" ry="4.2" transform="rotate(60)" />
                  <ellipse rx="11" ry="4.2" transform="rotate(120)" />
                </g>
              </svg>
            </FloatingOrb>

            {/* Next.js Orb */}
            <FloatingOrb 
              badgeX={-180} 
              badgeY={180} 
              mouseX={cardMouseX} 
              mouseY={cardMouseY}
              glowColor="white"
              className="-bottom-6 -left-6"
              style={{ transform: "translateZ(70px)", transformStyle: "preserve-3d" }}
            >
              <svg viewBox="0 0 180 180" className="h-6 w-6 rounded-full bg-background p-0.5">
                <path fill="currentColor" d="M90 180c49.7 0 90-40.3 90-90S149.7 0 90 0 0 40.3 0 90s40.3 90 90 90zM82 50h13v80H82V50zm41 12.3c2.3 0 4.6.4 6.7 1.2s4 2 5.5 3.5c1.5 1.5 2.7 3.4 3.5 5.5s1.2 4.4 1.2 6.7v30.8h-13V79.2c0-2.3-.4-4.2-1.2-5.7s-2.1-2.3-3.9-2.3c-1.8 0-3.1.8-3.9 2.3s-1.2 3.4-1.2 5.7v30.8H88.3V62.3h12v7c2-2.5 4.3-4.4 6.9-5.7s5.4-1.3 7.8-1.3z" />
              </svg>
            </FloatingOrb>

            {/* TypeScript Orb */}
            <FloatingOrb 
              badgeX={240} 
              badgeY={20} 
              mouseX={cardMouseX} 
              mouseY={cardMouseY}
              glowColor="sky"
              className="top-1/2 -right-12"
              style={{ transform: "translateZ(60px)", transformStyle: "preserve-3d" }}
            >
              <svg viewBox="0 0 100 100" className="h-5.5 w-5.5 rounded bg-background p-0.5">
                <path fill="currentColor" d="M0 0h100v100H0z" />
                <text x="85" y="85" fill="var(--background)" fontSize="50" fontWeight="bold" textAnchor="end" fontFamily="Arial, Helvetica, sans-serif">TS</text>
              </svg>
            </FloatingOrb>

            {/* Tailwind Orb */}
            <FloatingOrb 
              badgeX={-240} 
              badgeY={-60} 
              mouseX={cardMouseX} 
              mouseY={cardMouseY}
              glowColor="cyan"
              className="top-20 -left-12"
              style={{ transform: "translateZ(40px)", transformStyle: "preserve-3d" }}
            >
              <svg viewBox="0 0 24 24" className="h-6 w-6">
                <path fill="currentColor" d="M12.001 4.8c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C13.666 10.618 15.027 12 18.001 12c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C16.337 6.182 14.976 4.8 12.001 4.8zm-6 7.2c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C7.666 17.818 9.027 19 12.001 19c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C10.337 13.382 8.976 12 6.001 12z" />
              </svg>
            </FloatingOrb>

            {/* Firebase Orb */}
            <FloatingOrb 
              badgeX={-100} 
              badgeY={-220} 
              mouseX={cardMouseX} 
              mouseY={cardMouseY}
              glowColor="amber"
              className="-top-8 -left-4"
              style={{ transform: "translateZ(45px)", transformStyle: "preserve-3d" }}
            >
              <svg viewBox="0 0 116 160" className="h-6 w-6">
                <path fill="#FFC229" d="M11.5 125.7l13.3-84.5 14.4 27.2L11.5 125.7z" />
                <path fill="#FFA712" d="M82.8 16.3c-1.4-2.8-5.3-2.8-6.7 0L64.3 38.6l21.1-22.3H82.8z" />
                <path fill="#FF7C00" d="M0 135.5L78.1 14.3c1.4-2.8 5.3-2.8 6.7 0l21.1 121.2-5.4 5.4L0 135.5z" />
                <path fill="#DD2C00" d="M104.9 140.9L0 135.5l9.2 12.6c1.1 1.5 2.8 2.4 4.7 2.4h86.3c1.9 0 3.6-.9 4.7-2.4l9.2-12.6-9.2 5.4z" />
              </svg>
            </FloatingOrb>

            {/* Git Orb */}
            <FloatingOrb 
              badgeX={100} 
              badgeY={220} 
              mouseX={cardMouseX} 
              mouseY={cardMouseY}
              glowColor="orange"
              className="-bottom-8 -right-4"
              style={{ transform: "translateZ(55px)", transformStyle: "preserve-3d" }}
            >
              <svg viewBox="0 0 24 24" className="h-6 w-6">
                <path fill="currentColor" d="M23.3 11.7l-11-11c-.4-.4-1-.4-1.4 0l-11 11c-.4.4-.4 1 0 1.4l11 11c.4.4 1 .4 1.4 0l11-11c.4-.4.4-1 0-1.4zM18.8 13c-.2.7-.8 1.2-1.5 1.2s-1.3-.5-1.5-1.2h-2.6c-.3.8-1 1.3-1.8 1.3-.9 0-1.6-.6-1.8-1.4L7.8 11V8.4c.7-.2 1.2-.8 1.2-1.5 0-.9-.7-1.6-1.6-1.6S5.8 6 5.8 6.9c0 .7.5 1.3 1.2 1.5v3.1c-.7.2-1.2.8-1.2 1.5 0 .9.7 1.6 1.6 1.6.8 0 1.5-.5 1.8-1.3l1.8.1c.2.8.9 1.4 1.8 1.4.9 0 1.6-.6 1.8-1.4h2.6c.2.7.8 1.2 1.5 1.2.9 0 1.6-.7 1.6-1.6s-.7-1.5-1.6-1.5z" />
              </svg>
            </FloatingOrb>

          </div>

        </div>
      </div>
    </section>
  );
}
