"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Terminal as TerminalIcon, Compass, Layers, Cpu,
  Code, BookOpen, Zap, User
} from "lucide-react";
import dynamic from "next/dynamic";
import SpotlightCard from "@/components/ui/SpotlightCard";
import SectionHeading from "@/components/ui/SectionHeading";

// ==========================================
// 1. TERMINAL CONFIGURATION & DATA TYPES
// ==========================================
interface TerminalEntry {
  cmd: string;
  output: string;
  isStreaming?: boolean;
}



// Dynamic import of the 3D playground to prevent Next.js SSR build errors
const Tech3DPlayground = dynamic(
  () => import("./Tech3DPlayground"),
  {
    ssr: false,
    loading: () => (
      <div className="w-full h-[420px] bg-[#030308]/75 border border-border/15 rounded-2xl flex flex-col items-center justify-center gap-3.5 select-none overflow-hidden shadow-inner">
        <div className="w-8 h-8 rounded-full border-2 border-primary/20 border-t-primary animate-spin" />
        <span className="text-zinc-500 font-mono text-[9px] uppercase tracking-widest animate-pulse">Initializing 3D World...</span>
      </div>
    )
  }
);

export default function CommandCenter() {
  // ==========================================
  // A. INTERACTIVE TERMINAL STATE & EXECUTION
  // ==========================================
  const [terminalHistory, setTerminalHistory] = useState<TerminalEntry[]>([
    { cmd: "system --init", output: "Console shell initialized. Type 'help' to start exploring." }
  ]);
  const [terminalInput, setTerminalInput] = useState("");
  const [isStreamingActive, setIsStreamingActive] = useState(false);
  const terminalScrollRef = useRef<HTMLDivElement>(null);

  const executeCommand = (cmdText: string) => {
    if (isStreamingActive) return;
    const cleanCmd = cmdText.trim().toLowerCase();
    if (!cleanCmd) return;

    if (cleanCmd === "clear") {
      setTerminalHistory([]);
      setTerminalInput("");
      return;
    }

    let finalOutput = "";
    switch (cleanCmd) {
      case "help":
        finalOutput = "Available commands:\n- whoami      Identify user attributes\n- stack       View technology list\n- projects    List main projects\n- focus       Show developer focus\n- experience  Show career path\n- contact     Get connection details\n- clear       Wipe terminal output";
        break;
      case "whoami":
        finalOutput = "USER: Mohd Uzaif Siddiqui\nROLE: Frontend Developer & MCA Student\nFOCUS: Crafting high-fidelity SaaS web apps with rich animations.\nGOAL: Building scalable UI systems with hybrid rendering models.";
        break;
      case "stack":
        finalOutput = "NEXT.JS // TYPESCRIPT // REACT // JAVASCRIPT // SUPABASE\nFIREBASE // TAILWIND CSS // GIT // GITHUB";
        break;
      case "projects":
        finalOutput = "ACTIVE PROJECT ECOSYSTEM:\n01. AI Mock Interview Coach (WebRTC voice trainer simulator)\n02. AI Content Generator (Dual content + visual compiler)\n03. PrepPilot AI (Scheduling + Video Room ecosystem)";
        break;
      case "focus":
        finalOutput = "1. Buttery smooth animation loops (60fps)\n2. Reusable clean component libraries\n3. Responsive and accessible CSS grids\n4. Optimized server-client bundle traces";
        break;
      case "experience":
        finalOutput = "- BCA Graduate (Foundation software engineering)\n- MCA Student (Present - Database architectures & algorithms)\n- Frontend Developer (2+ years crafting custom react web panels)";
        break;
      case "contact":
        finalOutput = "EMAIL: uzaifsiddiqui7767@gmail.com\nGITHUB: github.com/Uzaif7767\nJOB STATUS: Open to Frontend Developer opportunities";
        break;
      default:
        finalOutput = `shell: command not found: '${cleanCmd}'. Type 'help' for options.`;
    }

    setTerminalHistory((prev) => [...prev, { cmd: cmdText, output: "", isStreaming: true }]);
    setIsStreamingActive(true);
    setTerminalInput("");

    let charIdx = 0;
    const interval = setInterval(() => {
      setTerminalHistory((prev) => {
        const last = prev[prev.length - 1];
        if (!last || !last.isStreaming) {
          clearInterval(interval);
          return prev;
        }
        const nextOutput = finalOutput.slice(0, charIdx + 1);
        const updated = [...prev];
        updated[updated.length - 1] = {
          ...last,
          output: nextOutput
        };
        return updated;
      });
      charIdx++;
      if (charIdx >= finalOutput.length) {
        clearInterval(interval);
        setTerminalHistory((prev) => {
          const last = prev[prev.length - 1];
          if (last) {
            const updated = [...prev];
            updated[updated.length - 1] = { ...last, isStreaming: false };
            return updated;
          }
          return prev;
        });
        setIsStreamingActive(false);
      }
    }, 8);
  };

  const isFirstRender = useRef(true);
  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    if (terminalScrollRef.current) {
      terminalScrollRef.current.scrollTop = terminalScrollRef.current.scrollHeight;
    }
  }, [terminalHistory]);



  // Typing automation queue sequence on mount
  useEffect(() => {
    let isActive = true;

    const runSequence = async () => {
      const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));
      
      // Wait for initial load animations to finish
      await delay(1600);
      if (!isActive) return;

      // 1. Run whoami
      await typeCommand("whoami");
      await delay(2800);
      if (!isActive) return;

      // 2. Run stack
      await typeCommand("stack");
      await delay(2800);
      if (!isActive) return;

      // 3. Run projects
      await typeCommand("projects");
    };

    const typeCommand = async (cmdText: string) => {
      // Clear input
      setTerminalInput("");
      await new Promise((resolve) => setTimeout(resolve, 150));
      if (!isActive) return;

      // Type out character by character
      for (let i = 1; i <= cmdText.length; i++) {
        setTerminalInput(cmdText.slice(0, i));
        await new Promise((resolve) => setTimeout(resolve, 75));
        if (!isActive) return;
      }

      // Brief delay, then submit command
      await new Promise((resolve) => setTimeout(resolve, 350));
      if (!isActive) return;
      
      executeCommand(cmdText);
    };

    runSequence();

    return () => {
      isActive = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <section 
      id="about" 
      className="py-24 border-t border-border/40 relative overflow-hidden bg-background/25"
    >
      {/* Background neon glows */}
      <div className="absolute inset-0 grid-bg pointer-events-none -z-10 opacity-50" />
      <div className="absolute top-24 left-1/4 w-[300px] h-[300px] bg-primary/5 rounded-full blur-[100px] pointer-events-none -z-10 animate-pulse-slow" />
      <div className="absolute bottom-24 right-1/4 w-[300px] h-[300px] bg-secondary/5 rounded-full blur-[100px] pointer-events-none -z-10 animate-[pulse-slow_5s_infinite]" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        
        {/* Section Header */}
        <SectionHeading
          tag="Technology Ecosystem"
          tagIcon={<Cpu className="h-3.5 w-3.5 animate-pulse" />}
          title="Technology Ecosystem"
          subtitle="Technologies I use to build modern digital products."
        />

        {/* Row 1: Profile and Terminal side-by-side */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch max-w-6xl mx-auto mb-8">
          
          {/* LEFT COLUMN: Profile Card (5/12 width) */}
          <div className="lg:col-span-5 flex">
            
            {/* Developer Profile Core Card */}
            <SpotlightCard className="w-full flex flex-col p-6 shadow-xl relative text-left bg-black/45 overflow-hidden group/profile border border-white/[0.08] outline outline-1 outline-white/[0.02] outline-offset-1 hover:border-primary/25 transition-all duration-300">
              {/* Dynamic Glass shine sweep */}
              <div className="animate-shine-sweep pointer-events-none" />
              
              {/* Top border decoration */}
              <div className="absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-primary/30 to-transparent pointer-events-none" />

              <div className="flex items-center gap-1.5 font-mono text-[9.5px] text-zinc-500 border-b border-border/15 pb-3.5 mb-4 select-none">
                <User className="h-3.5 w-3.5 text-primary animate-pulse" />
                <span>profile_core.env</span>
              </div>

              <div className="space-y-4 mb-6 flex-grow">
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-xl font-bold tracking-tight text-foreground">
                    Mohd Uzaif Siddiqui
                  </h3>
                  
                  {/* Availability Breathing Pulse Dot */}
                  <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-[8.5px] font-mono font-bold select-none shadow-[0_0_15px_rgba(16,185,129,0.15)]">
                    <span className="relative flex h-2 w-2 shrink-0">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500 shadow-[0_0_10px_#10b981]" />
                    </span>
                    <span>ACTIVE SIGNAL</span>
                  </div>
                </div>

                <div className="space-y-2 font-mono text-xs text-zinc-400 mt-4">
                  <div className="flex justify-between">
                    <span className="text-zinc-500">Title</span>
                    <span className="text-zinc-200">Frontend Developer</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-zinc-500">Education</span>
                    <span className="text-zinc-200">MCA Student</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-zinc-500">Availability</span>
                    <span className="text-primary font-bold">Open to Offers</span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 font-mono text-[10px] text-zinc-400 mt-auto pt-4 border-t border-border/10">
                <div className="p-3 rounded-xl bg-[#080811]/60 border border-border/15 shadow-inner">
                  <span className="text-zinc-500 block uppercase mb-1">Ecosystem Status</span>
                  <span className="text-secondary font-bold">Deploying Features</span>
                </div>
                <div className="p-3 rounded-xl bg-[#080811]/60 border border-border/15 shadow-inner">
                  <span className="text-zinc-500 block uppercase mb-1">MCA Timeline</span>
                  <span className="text-primary font-bold">2025 - Present</span>
                </div>
              </div>
            </SpotlightCard>
            
          </div>

          {/* RIGHT COLUMN: Terminal (7/12 width) */}
          <div className="lg:col-span-7 flex">
            
            {/* Interactive Developer Terminal */}
            <SpotlightCard className="w-full flex flex-col p-5 bg-black/45 border border-border/20 shadow-2xl relative text-left">
              {/* Window controls */}
              <div className="flex items-center justify-between border-b border-border/20 pb-3 mb-4 select-none">
                <div className="flex gap-1.5">
                  <div className="h-2 w-2 rounded-full bg-[#ff5f56]" />
                  <div className="h-2 w-2 rounded-full bg-[#ffbd2e]" />
                  <div className="h-2 w-2 rounded-full bg-[#27c93f]" />
                </div>
                <span className="text-[9.5px] font-mono text-zinc-500 uppercase tracking-widest">shell_console // uzaif.sh</span>
                <TerminalIcon className="h-3.5 w-3.5 text-zinc-500" />
              </div>

              {/* Logs output */}
              <div 
                ref={terminalScrollRef}
                className="min-h-[160px] max-h-[190px] overflow-y-auto font-mono text-[10.5px] text-zinc-400 space-y-2.5 pr-2 select-text leading-relaxed scrollbar"
              >
                <AnimatePresence initial={false}>
                  {terminalHistory.map((item, index) => (
                    <motion.div 
                      key={index} 
                      initial={{ opacity: 0, y: 2 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="space-y-1"
                    >
                      <div className="flex items-center gap-1.5 text-zinc-200">
                        <span className="text-primary font-black select-none">&gt;</span>
                        <span>{item.cmd}</span>
                      </div>
                      <div className="text-zinc-400 pl-3 whitespace-pre-wrap">
                        {item.output}
                        {item.isStreaming && (
                          <span className="inline-block w-1.5 h-3 bg-primary animate-pulse-fast ml-0.5 align-middle" />
                        )}
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>

              {/* Input prompt */}
              <div className="flex items-center gap-2 border-t border-border/15 pt-3.5 mt-auto">
                <span className="font-mono text-xs text-primary font-black select-none">&gt;</span>
                <input
                  type="text"
                  value={terminalInput}
                  disabled={isStreamingActive}
                  onChange={(e) => setTerminalInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      executeCommand(terminalInput);
                    }
                  }}
                  placeholder={isStreamingActive ? "Typing..." : "Type help or stack..."}
                  className="flex-grow bg-transparent text-xs text-zinc-100 border-none outline-none font-mono focus:ring-0 placeholder-zinc-700 disabled:opacity-50"
                />
                <span className="w-1.5 h-3.5 bg-primary animate-cursor-blink shrink-0" />
              </div>

              {/* Quick helper badge buttons */}
              <div className="flex flex-wrap items-center gap-1.5 pt-3 border-t border-border/10 mt-3 select-none">
                <span className="text-[7.5px] font-mono text-zinc-600 uppercase tracking-wider font-semibold">Quick commands:</span>
                {["whoami", "stack", "projects", "focus", "experience", "contact", "clear"].map((cmd) => (
                  <button
                    key={cmd}
                    disabled={isStreamingActive}
                    onClick={() => executeCommand(cmd)}
                    className="px-2 py-0.5 text-[8.5px] font-mono rounded bg-[#0b0b14] hover:bg-primary/20 text-zinc-400 hover:text-primary border border-border/40 hover:border-primary/30 transition-all cursor-pointer disabled:opacity-30"
                  >
                    {cmd}
                  </button>
                ))}
              </div>
            </SpotlightCard>

          </div>
        </div>

        {/* Row 2: Premium 3D Tech Stack Playground (FULL WIDTH) */}
        <div className="max-w-6xl mx-auto mb-8 w-full">
          <SpotlightCard className="w-full flex flex-col p-6 shadow-xl relative overflow-hidden bg-black/45 text-left group/bubbles border border-white/[0.08] outline outline-1 outline-white/[0.02] outline-offset-1">
            <div className="absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-primary/30 to-transparent pointer-events-none" />
            
            <div className="flex items-center justify-between border-b border-border/15 pb-3.5 mb-4 select-none">
              <div className="flex items-center gap-1.5 font-mono text-[9.5px] text-zinc-500">
                <Compass className="h-3.5 w-3.5 text-primary animate-spin-slow" />
                <span>interactive_3d_tech_playground</span>
              </div>
              <span className="text-[8.5px] font-mono text-zinc-500 uppercase tracking-widest font-semibold">Drag & Hover to Play</span>
            </div>

            {/* Container for the 3D Canvas - EXPANDED HEIGHT */}
            <div className="w-full h-[460px] relative border border-border/10 rounded-2xl overflow-hidden bg-[#030308]/45 shadow-inner">
              <Tech3DPlayground />
            </div>
          </SpotlightCard>
        </div>

        {/* Row 3: Focus Cards in a 4-column balanced grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto text-left">
          
          <SpotlightCard className="p-5 flex gap-4 shadow-xl border border-border/20 bg-black/45 relative overflow-hidden group/fcard hover:-translate-y-2 hover:shadow-[0_15px_30px_rgba(0,0,0,0.55)] hover:border-primary/30 transition-all duration-300">
            <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-primary/25 to-transparent pointer-events-none" />
            <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/[0.01] to-transparent pointer-events-none" />
            <div className="absolute -inset-x-full top-0 h-full w-1/2 bg-gradient-to-r from-transparent via-white/[0.02] to-transparent -skew-x-12 group-hover/fcard:left-full transition-all duration-[1.2s] ease-out pointer-events-none" />
            
            <div className="bg-primary/10 text-primary p-2.5 h-10 w-10 rounded-xl flex items-center justify-center border border-primary/20 shrink-0 shadow-[0_0_10px_rgba(99,102,241,0.15)] group-hover/fcard:scale-110 transition-transform duration-300">
              <Code className="h-5 w-5 animate-pulse" />
            </div>
            
            <div className="space-y-1.5 flex-grow">
              <h4 className="font-sans text-sm font-bold text-foreground">Building Modern Web Apps</h4>
              <p className="text-xs text-muted-foreground leading-normal font-light">
                Creating high-fidelity front-ends that compile smoothly and execute fast.
              </p>
            </div>
          </SpotlightCard>

          <SpotlightCard className="p-5 flex gap-4 shadow-xl border border-border/20 bg-black/45 relative overflow-hidden group/fcard hover:-translate-y-2 hover:shadow-[0_15px_30px_rgba(0,0,0,0.55)] hover:border-secondary/30 transition-all duration-300">
            <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-secondary/25 to-transparent pointer-events-none" />
            <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/[0.01] to-transparent pointer-events-none" />
            <div className="absolute -inset-x-full top-0 h-full w-1/2 bg-gradient-to-r from-transparent via-white/[0.02] to-transparent -skew-x-12 group-hover/fcard:left-full transition-all duration-[1.2s] ease-out pointer-events-none" />
            
            <div className="bg-secondary/10 text-secondary p-2.5 h-10 w-10 rounded-xl flex items-center justify-center border border-secondary/20 shrink-0 shadow-[0_0_10px_rgba(6,182,212,0.15)] group-hover/fcard:scale-110 transition-transform duration-300">
              <BookOpen className="h-5 w-5" />
            </div>
            
            <div className="space-y-1.5 flex-grow">
              <h4 className="font-sans text-sm font-bold text-foreground">Advanced Architecture</h4>
              <p className="text-xs text-muted-foreground leading-normal font-light">
                Studying complex layouts, rendering strategies, state models, and systems.
              </p>
            </div>
          </SpotlightCard>

          <SpotlightCard className="p-5 flex gap-4 shadow-xl border border-border/20 bg-black/45 relative overflow-hidden group/fcard hover:-translate-y-2 hover:shadow-[0_15px_30px_rgba(0,0,0,0.55)] hover:border-secondary/30 transition-all duration-300">
            <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-secondary/25 to-transparent pointer-events-none" />
            <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/[0.01] to-transparent pointer-events-none" />
            <div className="absolute -inset-x-full top-0 h-full w-1/2 bg-gradient-to-r from-transparent via-white/[0.02] to-transparent -skew-x-12 group-hover/fcard:left-full transition-all duration-[1.2s] ease-out pointer-events-none" />
            
            <div className="bg-secondary/10 text-secondary p-2.5 h-10 w-10 rounded-xl flex items-center justify-center border border-secondary/20 shrink-0 shadow-[0_0_10px_rgba(6,182,212,0.15)] group-hover/fcard:scale-110 transition-transform duration-300">
              <Layers className="h-5 w-5" />
            </div>
            
            <div className="space-y-1.5 flex-grow">
              <h4 className="font-sans text-sm font-bold text-foreground">Scalable UI Systems</h4>
              <p className="text-xs text-muted-foreground leading-normal font-light">
                Engineering reusable themes, visual components, hooks, and spacing layers.
              </p>
            </div>
          </SpotlightCard>

          <SpotlightCard className="p-5 flex gap-4 shadow-xl border border-border/20 bg-black/45 relative overflow-hidden group/fcard hover:-translate-y-2 hover:shadow-[0_15px_30px_rgba(0,0,0,0.55)] hover:border-primary/30 transition-all duration-300">
            <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-primary/25 to-transparent pointer-events-none" />
            <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/[0.01] to-transparent pointer-events-none" />
            <div className="absolute -inset-x-full top-0 h-full w-1/2 bg-gradient-to-r from-transparent via-white/[0.02] to-transparent -skew-x-12 group-hover/fcard:left-full transition-all duration-[1.2s] ease-out pointer-events-none" />
            
            <div className="bg-primary/10 text-primary p-2.5 h-10 w-10 rounded-xl flex items-center justify-center border border-primary/20 shrink-0 shadow-[0_0_10px_rgba(99,102,241,0.15)] group-hover/fcard:scale-110 transition-transform duration-300">
              <Zap className="h-5 w-5 animate-pulse" />
            </div>
            
            <div className="space-y-1.5 flex-grow">
              <h4 className="font-sans text-sm font-bold text-foreground">Developer Experience</h4>
              <p className="text-xs text-muted-foreground leading-normal font-light">
                Improving productivity setups, bundle analysis, and continuous delivery loops.
              </p>
            </div>
          </SpotlightCard>
        </div>

        {/* Custom blinking cursor and shine sweep animations inside JSX scope */}
        <style>{`
          .animate-pulse-fast {
            animation: pulse 1s cubic-bezier(0.4, 0, 0.6, 1) infinite;
          }
          @keyframes blink {
            50% { opacity: 0; }
          }
          .animate-cursor-blink {
            animation: blink 0.9s steps(1) infinite;
          }
          @keyframes shine {
            0% { left: -100%; }
            100% { left: 200%; }
          }
          .animate-shine-sweep {
            position: absolute;
            top: 0;
            width: 50%;
            height: 100%;
            background: linear-gradient(to right, transparent, rgba(255, 255, 255, 0.05), transparent);
            transform: skewX(-12deg);
            animation: shine 4s ease-in-out infinite;
          }
        `}</style>
      </div>
    </section>
  );
}
