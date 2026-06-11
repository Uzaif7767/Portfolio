"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Compass, Layers, Terminal, Video, BookOpen, Zap, User } from "lucide-react";
import SpotlightCard from "@/components/ui/SpotlightCard";
import SectionHeading from "@/components/ui/SectionHeading";
import { milestones } from "@/data/experience";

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

export default function CommandCenter() {
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);

  // Terminal State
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
    <section 
      id="about" 
      className="py-24 border-t border-border/40 relative overflow-hidden bg-background/40"
    >
      <div className="absolute inset-0 grid-bg pointer-events-none -z-10 opacity-70" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        
        {/* Section Header */}
        <SectionHeading
          tag="Developer Ecosystem"
          tagIcon={<Compass className="h-3.5 w-3.5" />}
          title="Developer Command Center"
          subtitle="A live overview of my journey, expertise, and development ecosystem."
        />

        {/* 12-Column Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start max-w-6xl mx-auto">
          
          {/* LEFT COLUMN: Profile Core & Timeline (5/12 width) */}
          <div className="lg:col-span-5 space-y-8 flex flex-col">
            
            {/* Developer Profile Core Module */}
            <SpotlightCard className="w-full flex flex-col p-6 shadow-xl relative text-left">
              <div className="flex items-center gap-1.5 font-mono text-[10px] text-zinc-500 border-b border-border/20 pb-3.5 mb-4 select-none">
                <User className="h-3.5 w-3.5 text-primary" />
                <span>profile_core.env</span>
              </div>

              <div className="space-y-4 mb-6">
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-xl font-bold tracking-tight">Mohd Uzaif Siddiqui</h3>
                  <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/15 text-[9px] font-mono font-bold">
                    <span className="h-1 w-1 rounded-full bg-emerald-400 animate-pulse" />
                    <span>ACTIVE SIGNAL</span>
                  </div>
                </div>

                <div className="space-y-2 font-mono text-xs text-zinc-400">
                  <div className="flex justify-between">
                    <span className="text-zinc-500">Title</span>
                    <span>Frontend Developer</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-zinc-500">Education</span>
                    <span>MCA Student</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-zinc-500">Availability</span>
                    <span className="text-primary font-bold">Open to Offers</span>
                  </div>
                </div>
              </div>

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
            <SpotlightCard className="w-full flex flex-col p-6 shadow-xl relative text-left">
              <div className="flex items-center gap-1.5 font-mono text-[10px] text-zinc-500 border-b border-border/20 pb-3.5 mb-4 select-none">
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
            <SpotlightCard className="w-full flex flex-col p-5 shadow-xl relative bg-black/45 text-left">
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
              <div className="min-h-[160px] max-h-[200px] overflow-y-auto font-mono text-[11px] text-zinc-400 space-y-2.5 pr-2 select-text text-left">
                {terminalHistory.map((item, index) => (
                  <div key={index} className="space-y-1">
                    <div className="flex items-center gap-1.5 text-zinc-200">
                      <span className="text-primary font-black">&gt;</span>
                      <span>{item.cmd}</span>
                    </div>
                    <div className="text-muted-foreground pl-3 whitespace-pre-wrap leading-relaxed text-left">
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
            <SpotlightCard className="w-full flex flex-col p-6 shadow-xl relative overflow-hidden text-left">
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
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-left">
              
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
  );
}
