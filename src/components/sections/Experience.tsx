"use client";

import React, { useState, useRef, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Activity, Cpu, ArrowUpRight, Lock, Wifi, BarChart3, Database,
  Server, Layers, CheckSquare
} from "lucide-react";
import {
  companyOverview,
  erpModules,
  kpiCards,
  aiOperationsMessages
} from "@/data/experience";

// Double-Ring Breathing status LED indicator
function BreathingLED({ colorClass = "bg-emerald-500" }: { colorClass?: string }) {
  return (
    <span className="relative inline-flex items-center justify-center w-2.5 h-2.5 shrink-0">
      <span className={`absolute w-4.5 h-4.5 rounded-full ${colorClass} opacity-20 animate-ping`} style={{ animationDuration: "2.4s" }} />
      <span className={`absolute w-3 h-3 rounded-full ${colorClass} opacity-35 animate-pulse`} />
      <span className={`relative w-1.5 h-1.5 rounded-full ${colorClass}`} />
    </span>
  );
}

// Typewriter component for AI Portfolio Intelligence Summaries
function TypewriterAI({ text }: { text: string }) {
  const [typedText, setTypedText] = useState("");

  useEffect(() => {
    setTypedText("");
    let index = 0;
    const interval = setInterval(() => {
      setTypedText((prev) => prev + text.charAt(index));
      index++;
      if (index >= text.length) {
        clearInterval(interval);
      }
    }, 25);

    return () => clearInterval(interval);
  }, [text]);

  return (
    <div className="font-mono text-[10px] text-zinc-300 leading-relaxed text-left min-h-[70px] select-text">
      <span className="text-primary font-bold mr-1.5">&gt;_SYS_INTEL:</span>
      {typedText}
      {typedText.length < text.length && <span className="animate-pulse text-primary font-bold">_</span>}
    </div>
  );
}

// Count-up stats widget count loader
function AnimatedMetricCounter({ value, prefix = "" }: { value: string; prefix?: string }) {
  const numericVal = parseFloat(value.replace(/[^0-9.]/g, ""));
  const suffix = value.replace(/[0-9.]/g, "");
  const ref = useRef<HTMLSpanElement>(null);
  const [displayValue, setDisplayValue] = useState("0");
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    const currentRef = ref.current;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true);
        }
      },
      { threshold: 0.1 }
    );

    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) observer.unobserve(currentRef);
    };
  }, [hasAnimated]);

  useEffect(() => {
    if (!hasAnimated || isNaN(numericVal)) {
      setDisplayValue(value);
      return;
    }

    const start = 0;
    const duration = 1200;
    const startTime = performance.now();

    function updateNumber(now: number) {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const easeProgress = progress * (2 - progress); // Ease out
      const current = start + easeProgress * (numericVal - start);

      if (value.includes(".")) {
        setDisplayValue(current.toFixed(2));
      } else {
        setDisplayValue(Math.floor(current).toString());
      }

      if (progress < 1) {
        requestAnimationFrame(updateNumber);
      }
    }

    requestAnimationFrame(updateNumber);
  }, [numericVal, value, hasAnimated]);

  return <span ref={ref}>{prefix}{displayValue}{suffix}</span>;
}

// Oscillating dev velocity wave visualizer
function CPUOscillatingWave() {
  return (
    <div className="flex gap-[2px] items-end h-8 justify-between bg-black/8 p-1.5 border border-border/20 rounded-xl overflow-hidden">
      {Array.from({ length: 18 }).map((_, i) => {
        const randomHeightMultiplier = Math.sin(i * 1.5) * 10 + 18;
        const randomDuration = Math.cos(i * 2.3) * 0.25 + 0.65;
        return (
          <motion.div
            key={i}
            animate={{
              height: [4, randomHeightMultiplier, 4]
            }}
            transition={{
              duration: randomDuration,
              repeat: Infinity,
              delay: i * 0.03
            }}
            className="w-[2.5px] bg-primary rounded-t"
          />
        );
      })}
    </div>
  );
}

// RAM Oscilloscope
function RAMTelemetryGauge() {
  const [ram, setRam] = useState(4.18);
  useEffect(() => {
    const interval = setInterval(() => {
      setRam(4.18 + Math.random() * 0.15);
    }, 1200);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="space-y-1">
      <div className="flex justify-between font-mono text-[9px] text-zinc-500">
        <span>RAM_USED</span>
        <span className="text-zinc-300 font-bold">{ram.toFixed(2)} GB / 8.00 GB</span>
      </div>
      <div className="w-full h-1.5 bg-black/10 border border-border/25 rounded overflow-hidden relative">
        <div 
          className="h-full bg-primary transition-all duration-700 shadow-[0_0_8px_var(--primary)]" 
          style={{ width: `${(ram / 8.00) * 100}%` }}
        />
      </div>
    </div>
  );
}

// Animated Network Nodes (Tab 4)
interface NodeItem {
  id: string;
  label: string;
  x: number; // percentage
  y: number; // percentage
  color: string;
}

const technologyNodes: NodeItem[] = [
  { id: "react", label: "React.js", x: 18, y: 35, color: "from-[#61dafb]/30 to-[#61dafb]/10" },
  { id: "next", label: "Next.js", x: 50, y: 15, color: "from-[#ffffff]/30 to-[#ffffff]/10" },
  { id: "ts", label: "TypeScript", x: 82, y: 35, color: "from-[#3178c6]/30 to-[#3178c6]/10" },
  { id: "tailwind", label: "Tailwind CSS", x: 22, y: 70, color: "from-[#38bdf8]/30 to-[#38bdf8]/10" },
  { id: "shadcn", label: "ShadCN UI", x: 50, y: 48, color: "from-[#a855f7]/30 to-[#a855f7]/10" },
  { id: "postgres", label: "PostgreSQL", x: 78, y: 70, color: "from-[#336791]/30 to-[#336791]/10" },
  { id: "firebase", label: "Firebase", x: 18, y: 53, color: "from-[#ffca28]/30 to-[#ffca28]/10" },
  { id: "clerk", label: "Clerk Auth", x: 82, y: 53, color: "from-[#6c47ff]/30 to-[#6c47ff]/10" },
  { id: "rest", label: "REST APIs", x: 50, y: 82, color: "from-[#10b981]/30 to-[#10b981]/10" }
];

const nodeConnections = [
  { from: "react", to: "next" },
  { from: "next", to: "ts" },
  { from: "react", to: "tailwind" },
  { from: "tailwind", to: "shadcn" },
  { from: "shadcn", to: "next" },
  { from: "shadcn", to: "rest" },
  { from: "next", to: "clerk" },
  { from: "ts", to: "clerk" },
  { from: "clerk", to: "rest" },
  { from: "firebase", to: "react" },
  { from: "postgres", to: "rest" },
  { from: "postgres", to: "ts" }
];

const tabsList = [
  { id: "overview", label: "Experience Overview", code: "SYS_OVERVIEW.LOG" },
  { id: "projects", label: "ERP Projects & Modules", code: "ERP_MODULES.SCH" },
  { id: "metrics", label: "Performance Metrics", code: "DEV_METRICS.ANL" },
  { id: "stack", label: "Technology Stack", code: "STACK_ECOSYSTEM.NET" },
  { id: "logs", label: "Deployment Logs", code: "LIVE_COMPILER.STREAM" }
] as const;

export default function Experience() {
  const [activeTab, setActiveTab] = useState<"overview" | "projects" | "metrics" | "stack" | "logs">("overview");
  
  // Mouse tracking context glow
  const sectionRef = useRef<HTMLDivElement>(null);
  const [mouseX, setMouseX] = useState(0);
  const [mouseY, setMouseY] = useState(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    setMouseX(e.clientX - rect.left);
    setMouseY(e.clientY - rect.top);
  };

  const handleMouseLeave = () => {
    setMouseX(0);
    setMouseY(0);
  };

  // Telemetry system live clock
  const [timeStr, setTimeStr] = useState("");
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const pad = (v: number) => v.toString().padStart(2, "0");
      setTimeStr(`${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())} ${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`);
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  // AI intelligence scrolling index
  const [aiMsgIdx, setAiMsgIdx] = useState(0);
  useEffect(() => {
    const interval = setInterval(() => {
      setAiMsgIdx((prev) => (prev + 1) % aiOperationsMessages.length);
    }, 7000);
    return () => clearInterval(interval);
  }, []);

  // Live Compiler / Deployment Log Stream
  const [logItems, setLogItems] = useState<{ id: string; type: "SUCCESS" | "INFO" | "WARN" | "DEBUG"; text: string; time: string }[]>([]);
  const [logFilter, setLogFilter] = useState<"ALL" | "SUCCESS" | "INFO" | "WARN">("ALL");
  const logEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Initial logs seed
    const now = new Date();
    const pad = (v: number) => v.toString().padStart(2, "0");
    const getTimestamp = () => `${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;
    
    setLogItems([
      { id: "log-0", type: "INFO", text: "Secure shell connection initialized.", time: getTimestamp() },
      { id: "log-1", type: "INFO", text: "Target domain environment synced: ERP_Software_Development", time: getTimestamp() },
      { id: "log-2", type: "SUCCESS", text: "API routing successfully resolved client pipelines.", time: getTimestamp() },
      { id: "log-3", type: "DEBUG", text: "Memory allocator cache loaded standard widgets.", time: getTimestamp() }
    ]);
  }, []);

  // Log generation generator
  useEffect(() => {
    const dynamicMessages = [
      { type: "SUCCESS", text: "Static page bundle pre-rendering complete in 282ms." },
      { type: "INFO", text: "Client connection check received nominal ping // Latency: 112ms." },
      { type: "DEBUG", text: "Memory diagnostic: Garbage collector cleared 8.42 MB cache items." },
      { type: "WARN", text: "Traffic spike threshold: server requests increased to 480 req/sec." },
      { type: "SUCCESS", text: "REST API telemetry synced with database container." },
      { type: "INFO", text: "Secure auth session token verified by Clerk gateway." }
    ] as const;

    const interval = setInterval(() => {
      const target = dynamicMessages[Math.floor(Math.random() * dynamicMessages.length)];
      const now = new Date();
      const pad = (v: number) => v.toString().padStart(2, "0");
      const timestamp = `${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;

      setLogItems((prev) => {
        const next = [...prev, { id: `log-${Date.now()}`, type: target.type, text: target.text, time: timestamp }];
        if (next.length > 25) next.shift(); // keep history bounded
        return next;
      });
    }, 3500);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    logEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [logItems, activeTab]);

  const filteredLogs = useMemo(() => {
    if (logFilter === "ALL") return logItems;
    return logItems.filter((log) => log.type === logFilter);
  }, [logItems, logFilter]);

  // Network Nodes position mapping for drag interactions
  const nodesContainerRef = useRef<HTMLDivElement>(null);
  const [nodePositions, setNodePositions] = useState<{ [key: string]: { x: number; y: number } }>({});

  useEffect(() => {
    if (activeTab !== "stack" || !nodesContainerRef.current) return;
    const rect = nodesContainerRef.current.getBoundingClientRect();
    const w = rect.width || 600;
    const h = rect.height || 400;

    const initial: { [key: string]: { x: number; y: number } } = {};
    technologyNodes.forEach((n) => {
      initial[n.id] = {
        x: (n.x / 100) * w,
        y: (n.y / 100) * h
      };
    });
    setNodePositions(initial);
  }, [activeTab]);

  const handleNodeDrag = (id: string, info: { delta: { x: number; y: number } }) => {
    if (!nodesContainerRef.current) return;
    const rect = nodesContainerRef.current.getBoundingClientRect();
    setNodePositions((prev) => {
      const current = prev[id] || { x: 0, y: 0 };
      return {
        ...prev,
        [id]: {
          x: Math.max(20, Math.min(rect.width - 20, current.x + info.delta.x)),
          y: Math.max(20, Math.min(rect.height - 20, current.y + info.delta.y))
        }
      };
    });
  };

  return (
    <section
      id="experience"
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="py-24 border-t border-border/40 relative overflow-hidden text-foreground select-none"
    >
      {/* Blueprint Grid schematic effects */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(99,102,241,0.015)_1px,transparent_1px),linear-gradient(to_bottom,rgba(99,102,241,0.015)_1px,transparent_1px)] bg-[size:45px_45px] pointer-events-none -z-10" />
      
      {/* Hover lighting backdrop */}
      <div 
        className="absolute inset-0 pointer-events-none transition-opacity duration-300 opacity-30 -z-10"
        style={{
          background: `radial-gradient(550px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(99, 102, 241, 0.07), transparent 85%)`
        }}
      />
      <div className="absolute top-1/3 left-1/3 w-[500px] h-[500px] rounded-full bg-primary/3 blur-[120px] pointer-events-none -z-10" />

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes dashflow {
          to {
            stroke-dashoffset: -30;
          }
        }
        .network-dashline {
          stroke-dasharray: 6, 8;
          animation: dashflow 1.8s linear infinite;
        }
        .glass-panel {
          background: rgba(255, 255, 255, 0.03);
          backdrop-filter: blur(20px);
          border: 1px solid rgba(255, 255, 255, 0.08);
          box-shadow: inset 0 1px 1px rgba(255, 255, 255, 0.02), 0 20px 50px rgba(0, 0, 0, 0.15);
        }
      `}} />

      <div 
        className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10 w-full"
        style={{
          "--mouse-x": `${mouseX}px`,
          "--mouse-y": `${mouseY}px`
        } as React.CSSProperties}
      >
        
        {/* SECTION HEADER */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="inline-flex items-center gap-1.5 bg-primary/10 text-primary border border-primary/25 rounded-full px-3.5 py-1 text-xs font-mono font-bold uppercase tracking-wider">
            <Activity className="h-3.5 w-3.5 animate-pulse" />
            <span>OPERATIONS CONTROL</span>
          </span>
          <h2 className="font-display text-3xl sm:text-5xl font-black tracking-tight text-foreground uppercase">
            Work Experience
          </h2>
          <p className="font-mono text-xs text-zinc-500 uppercase tracking-wider">
            Operator Console // Live Development Analytics & Modular Architecture Trace
          </p>
        </div>

        {/* CORE CONSOLE TERMINAL CONTAINER */}
        <div className="max-w-6xl mx-auto rounded-3xl overflow-hidden glass-panel relative">
          
          {/* Top Header Bar */}
          <div className="flex items-center justify-between border-b border-border/25 bg-black/8 px-6 py-4.5 select-none relative z-10">
            <div className="flex items-center gap-3">
              {/* macOS style buttons */}
              <div className="flex gap-1.5 mr-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f56]/85 border border-[#ff5f56] shrink-0" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]/85 border border-[#ffbd2e] shrink-0" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#27c93f]/85 border border-[#27c93f] shrink-0" />
              </div>
              
              <div className="flex items-center gap-2">
                <span className="inline-block px-1.5 py-0.5 bg-primary/15 text-primary border border-primary/25 rounded font-mono font-bold uppercase tracking-wider text-[9px]">
                  SECURE_CONSOLE_v9.12
                </span>
                <span className="text-zinc-300 font-bold uppercase tracking-wider text-[10px] font-mono hidden sm:inline">
                  ERP COMMAND CENTER
                </span>
              </div>
            </div>

            <div className="flex items-center gap-4 text-[10px] font-mono text-zinc-400">
              <span className="flex items-center gap-1.5">
                <BreathingLED colorClass="bg-emerald-500" />
                SLA: <span className="text-zinc-200 font-semibold">NOMINAL</span>
              </span>
              <span className="text-zinc-700">|</span>
              <div className="flex items-center gap-2 bg-black/10 border border-border/20 px-2.5 py-1 rounded-xl">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                <span className="text-emerald-400 font-mono text-[9px]">{timeStr || "2026-06-14 16:35:00"}</span>
              </div>
            </div>
          </div>

          {/* MAIN GRID */}
          <div className="grid grid-cols-1 lg:grid-cols-12 relative z-10 divide-y lg:divide-y-0 lg:divide-x divide-border/20">
            
            {/* 1. LEFT NAVIGATION PANEL (col-span-3) */}
            <div className="lg:col-span-3 flex flex-col justify-between bg-black/6 divide-y divide-border/15 min-h-[500px]">
              
              {/* Tab Navigation buttons */}
              <div className="p-4.5 space-y-2 select-none">
                <div className="text-[9px] font-mono text-zinc-500 uppercase tracking-widest font-bold pb-2 text-left">
                  SYSTEM MONITOR CHANNELS
                </div>
                
                {tabsList.map((tab) => {
                  const isSelected = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`w-full flex items-center justify-between p-3 rounded-xl border transition-all duration-300 text-left group/btn cursor-pointer ${
                        isSelected 
                          ? "border-primary bg-primary/10 text-primary shadow-[0_0_15px_rgba(99,102,241,0.15)]"
                          : "border-border/10 bg-black/8 text-zinc-400 hover:border-border/30 hover:text-zinc-200"
                      }`}
                    >
                      <div className="space-y-0.5 truncate pr-2">
                        <div className="text-[7.5px] font-mono opacity-60 font-semibold">{tab.code}</div>
                        <div className="text-[11px] font-bold font-mono truncate tracking-tight">{tab.label}</div>
                      </div>
                      <ArrowUpRight className={`h-3.5 w-3.5 shrink-0 opacity-40 group-hover/btn:opacity-100 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-all duration-300 ${isSelected ? "text-primary opacity-100" : ""}`} />
                    </button>
                  );
                })}
              </div>

              {/* AI Operations Assistant: Portfolio Intelligence */}
              <div className="p-4.5 bg-black/8 border-t border-border/15">
                <div className="flex items-center justify-between text-[9px] font-mono text-zinc-500 uppercase tracking-widest font-bold pb-2.5 border-b border-border/10 mb-3 select-none">
                  <span>Portfolio Intelligence</span>
                  <span className="inline-flex items-center gap-1 text-primary text-[8px] font-semibold">
                    <Wifi className="h-2.5 w-2.5 animate-pulse" />
                    ONLINE
                  </span>
                </div>
                
                {/* AI text dynamic window */}
                <div className="bg-black/10 border border-border/15 p-3 rounded-xl min-h-[95px] relative overflow-hidden shadow-inner">
                  <div className="absolute top-0 right-0 w-8 h-8 pointer-events-none opacity-20">
                    <Cpu className="h-full w-full text-primary animate-pulse" />
                  </div>
                  <TypewriterAI text={aiOperationsMessages[aiMsgIdx]} />
                </div>
              </div>

            </div>

            {/* 2. MAIN DASHBOARD CONTENT AREA (col-span-6) */}
            <div className="lg:col-span-6 flex flex-col justify-between divide-y divide-border/20 min-h-[500px]">
              
              <div className="p-6 flex-grow flex flex-col">
                <AnimatePresence mode="wait">
                  
                  {/* TAB 1: EXPERIENCE OVERVIEW */}
                  {activeTab === "overview" && (
                    <motion.div
                      key="overview"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.25 }}
                      className="space-y-6 flex-grow flex flex-col justify-between text-left"
                    >
                      <div className="space-y-4">
                        {/* Company & Role Header banner */}
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-border/15 pb-4">
                          <div className="space-y-1">
                            <span className="text-[9px] font-mono text-primary font-bold uppercase tracking-wider block">ACTIVE_OPERATOR_LOG</span>
                            <h3 className="text-xl font-bold uppercase tracking-tight text-foreground">
                              {companyOverview.name}
                            </h3>
                            <div className="flex flex-wrap gap-2 text-zinc-400 font-mono text-[10px]">
                              <span className="text-zinc-200 font-semibold">{companyOverview.role}</span>
                              <span>•</span>
                              <span>{companyOverview.duration}</span>
                            </div>
                          </div>
                          
                          <div className="inline-flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/25 px-2.5 py-1 rounded-xl font-mono text-[9px] text-emerald-400 font-bold select-none h-fit w-fit self-start sm:self-auto shadow-[0_0_12px_rgba(16,185,129,0.1)]">
                            <BreathingLED colorClass="bg-emerald-400" />
                            <span>STATUS: {companyOverview.status.toUpperCase()}</span>
                          </div>
                        </div>

                        {/* Responsibilities Jira/Linear style task checklist */}
                        <div className="space-y-3">
                          <span className="text-[9.5px] font-mono text-zinc-500 uppercase tracking-widest font-bold block select-none">
                            ENGINEERING OPERATIONS LOGBOOK
                          </span>
                          <div className="grid gap-2.5">
                            {companyOverview.responsibilities.map((resp, idx) => (
                              <div key={idx} className="p-3 bg-black/8 border border-border/10 rounded-xl flex items-start gap-3 hover:border-primary/20 hover:bg-zinc-900/10 transition-colors duration-200">
                                <div className="mt-0.5 shrink-0 select-none">
                                  <CheckSquare className="h-4 w-4 text-primary" />
                                </div>
                                <div className="space-y-1 font-mono">
                                  <span className="text-xs text-zinc-300 leading-normal block select-text">
                                    {resp}
                                  </span>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Business Impact block */}
                      <div className="border-t border-border/15 pt-5 mt-6">
                        <span className="text-[9.5px] font-mono text-zinc-500 uppercase tracking-widest font-bold block select-none mb-3">
                          OPERATIONAL & BUSINESS IMPACTS
                        </span>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                          {companyOverview.metrics.map((m, idx) => (
                            <div key={idx} className="p-3.5 rounded-xl border border-border/10 bg-black/10 space-y-1">
                              <div className="flex items-center gap-2">
                                <span className="h-2 w-2 rounded-full bg-primary animate-pulse shrink-0" />
                                <span className="text-xs text-zinc-200 font-mono font-bold select-none">{m.label}: {m.value}</span>
                              </div>
                              <p className="text-[11px] text-zinc-400 font-mono leading-tight pl-4 select-text">
                                {m.description}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {/* TAB 2: ERP PROJECTS & MODULES */}
                  {activeTab === "projects" && (
                    <motion.div
                      key="projects"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.25 }}
                      className="space-y-6 flex-grow flex flex-col justify-between text-left"
                    >
                      <div className="space-y-4">
                        <div className="border-b border-border/15 pb-4">
                          <span className="text-[9px] font-mono text-primary font-bold uppercase tracking-wider block">TELEMETRY_INDEX</span>
                          <h3 className="text-lg font-bold uppercase tracking-tight text-foreground font-mono">
                            ERP System Subsystem Blades
                          </h3>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          {erpModules.map((mod) => (
                            <div
                              key={mod.id}
                              className="p-4 bg-black/10 border border-border/15 rounded-2xl flex flex-col justify-between gap-4 transition-all duration-300 hover:border-primary/30 hover:shadow-[0_0_20px_rgba(99,102,241,0.08)] hover:-translate-y-0.5 group relative overflow-hidden"
                            >
                              {/* Top blade stripe */}
                              <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-primary/20 via-primary/40 to-transparent" />
                              
                              <div className="space-y-2">
                                <div className="flex items-center justify-between">
                                  <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest font-bold">
                                    {mod.id.replace("-", "_").toUpperCase()}
                                  </span>
                                  <span className={`px-2 py-0.5 rounded font-mono font-bold text-[8.5px] border ${
                                    mod.status === "Active" 
                                      ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20" 
                                      : mod.status === "In Production"
                                      ? "bg-blue-500/10 text-blue-400 border-blue-500/20"
                                      : "bg-purple-500/10 text-purple-400 border-purple-500/20"
                                  }`}>
                                    {mod.status.toUpperCase()}
                                  </span>
                                </div>
                                <h4 className="font-bold text-sm text-zinc-200 group-hover:text-primary transition-colors duration-200 font-mono">
                                  {mod.name}
                                </h4>
                                <p className="text-xs text-zinc-400 font-light leading-normal select-text font-mono">
                                  {mod.description}
                                </p>
                              </div>

                              <div className="space-y-2.5 pt-3.5 border-t border-border/10 mt-2">
                                <div className="flex flex-wrap gap-1">
                                  {mod.technologies.map((t, idx) => (
                                    <span key={idx} className="px-1.5 py-0.5 bg-zinc-900 border border-border/10 rounded font-mono text-[8.5px] text-zinc-400">
                                      {t}
                                    </span>
                                  ))}
                                </div>
                                <div className="flex items-center justify-between bg-black/8 border border-border/10 px-2.5 py-1.5 rounded-lg">
                                  <span className="text-[8.5px] font-mono text-primary font-extrabold uppercase">IMPACT:</span>
                                  <span className="text-[9.5px] font-mono font-bold text-emerald-400">{mod.impact}</span>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {/* TAB 3: PERFORMANCE METRICS */}
                  {activeTab === "metrics" && (
                    <motion.div
                      key="metrics"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.25 }}
                      className="space-y-6 flex-grow flex flex-col justify-between text-left"
                    >
                      <div className="space-y-5">
                        <div className="border-b border-border/15 pb-4">
                          <span className="text-[9px] font-mono text-primary font-bold uppercase tracking-wider block">ANALYTICAL_SUMMARY</span>
                          <h3 className="text-lg font-bold uppercase tracking-tight text-foreground font-mono">
                            Engineering Performance Diagnostics
                          </h3>
                        </div>

                        {/* Top: Sparklines and circular gauge */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          
                          {/* Sub-card 1: Performance curve line graph */}
                          <div className="p-4 bg-black/10 border border-border/15 rounded-2xl space-y-3 relative overflow-hidden">
                            <span className="text-[8.5px] font-mono text-zinc-500 uppercase tracking-widest font-bold block">
                              VELOCITY ACCELERATION CURVE
                            </span>
                            <div className="relative h-24 w-full flex items-center justify-center">
                              {/* SVG Curve path */}
                              <svg className="w-full h-full overflow-visible" viewBox="0 0 100 40">
                                <defs>
                                  <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="0%" stopColor="var(--primary)" stopOpacity="0.4" />
                                    <stop offset="100%" stopColor="var(--primary)" stopOpacity="0" />
                                  </linearGradient>
                                </defs>
                                <motion.path
                                  d="M 5,35 Q 25,25 45,30 T 85,5"
                                  fill="none"
                                  stroke="var(--primary)"
                                  strokeWidth="2.5"
                                  initial={{ pathLength: 0 }}
                                  animate={{ pathLength: 1 }}
                                  transition={{ duration: 1.4, ease: "easeOut" }}
                                />
                                <path
                                  d="M 5,35 Q 25,25 45,30 T 85,5 L 85,40 L 5,40 Z"
                                  fill="url(#chartGrad)"
                                />
                                <circle cx="85" cy="5" r="3.5" fill="var(--primary)" className="animate-pulse" />
                              </svg>
                              <div className="absolute top-2 right-2 px-1.5 py-0.5 bg-primary/10 border border-primary/20 rounded font-mono text-[8.5px] text-primary font-bold">
                                PEAK VALUE: 98%
                              </div>
                            </div>
                            <div className="flex justify-between font-mono text-[8px] text-zinc-500">
                              <span>JAN (INIT)</span>
                              <span>MAR</span>
                              <span>JUN (PRESENT)</span>
                            </div>
                          </div>

                          {/* Sub-card 2: Delivery Success Rate Radial Gauge */}
                          <div className="p-4 bg-black/10 border border-border/15 rounded-2xl flex items-center justify-between gap-4">
                            <div className="space-y-1.5">
                              <span className="text-[8.5px] font-mono text-zinc-500 uppercase tracking-widest font-bold block">
                                DELIVERY SLA RATE
                              </span>
                              <div className="text-2xl font-extrabold text-zinc-100 tracking-tight font-mono">
                                98.42%
                              </div>
                              <span className="text-[9px] font-mono text-emerald-400 block leading-tight">
                                +1.8% vs last quarter
                              </span>
                              <p className="text-[9.5px] font-mono text-zinc-500 leading-normal">
                                Nominal status tracking active on CI pipelines.
                              </p>
                            </div>
                            
                            <div className="relative w-20 h-20 shrink-0">
                              <svg className="w-full h-full transform -rotate-90">
                                <circle cx="40" cy="40" r="32" stroke="rgba(255,255,255,0.04)" strokeWidth="6" fill="transparent" />
                                <motion.circle 
                                  cx="40" 
                                  cy="40" 
                                  r="32" 
                                  stroke="var(--primary)" 
                                  strokeWidth="6" 
                                  fill="transparent" 
                                  strokeDasharray="201.06"
                                  initial={{ strokeDashoffset: 201.06 }}
                                  animate={{ strokeDashoffset: 201.06 * (1 - 0.9842) }}
                                  transition={{ duration: 1.3, ease: "easeOut" }}
                                />
                              </svg>
                              <div className="absolute inset-0 flex items-center justify-center font-mono text-[10px] font-bold text-primary">
                                SLA
                              </div>
                            </div>
                          </div>

                        </div>

                        {/* Middle: Horizontal Productivity Bars */}
                        <div className="p-4.5 bg-black/10 border border-border/15 rounded-2xl space-y-4">
                          <span className="text-[8.5px] font-mono text-zinc-500 uppercase tracking-widest font-bold block">
                            PRODUCTIVITY & QUALITY VECTORS
                          </span>
                          <div className="space-y-3 font-mono">
                            {[
                              { label: "Component Modular Reusability", val: 85, color: "bg-primary" },
                              { label: "REST API Integration Completeness", val: 90, color: "bg-primary" },
                              { label: "Uptime Stability Uptime Log", val: 95, color: "bg-primary" },
                              { label: "Code Maintainability Metric", val: 92, color: "bg-primary" }
                            ].map((bar, idx) => (
                              <div key={idx} className="space-y-1">
                                <div className="flex justify-between text-[9px]">
                                  <span className="text-zinc-400 font-light">{bar.label}</span>
                                  <span className="text-primary font-bold">{bar.val}%</span>
                                </div>
                                <div className="w-full h-1.5 bg-black/10 border border-border/10 rounded-full overflow-hidden">
                                  <motion.div 
                                    className={`h-full ${bar.color}`}
                                    initial={{ width: 0 }}
                                    animate={{ width: `${bar.val}%` }}
                                    transition={{ duration: 1, delay: idx * 0.1 }}
                                  />
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Bottom: Server Operations Grid (Deployment contributions mimic) */}
                        <div className="p-4 bg-black/10 border border-border/15 rounded-2xl space-y-2.5">
                          <span className="text-[8.5px] font-mono text-zinc-500 uppercase tracking-widest font-bold block">
                            DEVELOPER DEPLOYMENT FREQUENCY MATRIX
                          </span>
                          <div className="flex flex-wrap gap-1 select-none">
                            {Array.from({ length: 75 }).map((_, idx) => {
                              // Pseudo-random shade generator based on index
                              const randomVal = Math.sin(idx * 0.45) * 0.5 + 0.5;
                              let opacity = "opacity-[0.08]";
                              if (randomVal > 0.85) opacity = "opacity-[0.9] bg-primary";
                              else if (randomVal > 0.6) opacity = "opacity-[0.6] bg-primary";
                              else if (randomVal > 0.35) opacity = "opacity-[0.35] bg-primary";
                              else if (randomVal > 0.15) opacity = "opacity-[0.18] bg-primary";
                              
                              return (
                                <div
                                  key={idx}
                                  className={`w-3.5 h-3.5 rounded-sm transition-all duration-200 hover:scale-125 hover:z-10 hover:shadow-[0_0_8px_var(--primary)] border border-white/[0.02] cursor-crosshair ${opacity}`}
                                />
                              );
                            })}
                          </div>
                          <div className="flex justify-between text-[8px] font-mono text-zinc-500">
                            <span>LESS ACTIVE</span>
                            <span>SLA NOMINAL PEAK FREQUENCY</span>
                            <span>MORE ACTIVE</span>
                          </div>
                        </div>

                      </div>
                    </motion.div>
                  )}

                  {/* TAB 4: TECHNOLOGY STACK NETWORK */}
                  {activeTab === "stack" && (
                    <motion.div
                      key="stack"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.25 }}
                      className="space-y-4 flex-grow flex flex-col justify-between text-left"
                    >
                      <div className="border-b border-border/15 pb-4 select-none">
                        <span className="text-[9px] font-mono text-primary font-bold uppercase tracking-wider block">NETWORK_TOPOLOGY</span>
                        <h3 className="text-lg font-bold uppercase tracking-tight text-foreground font-mono">
                          Interactive Ecosystem Map
                        </h3>
                        <p className="text-[10px] font-mono text-zinc-500">
                          Floating network nodes. Click and drag nodes around to dynamically reroute signal connections.
                        </p>
                      </div>

                      {/* Interactive Canvas */}
                      <div 
                        ref={nodesContainerRef}
                        className="relative w-full h-[320px] bg-black/10 border border-border/15 rounded-2xl overflow-hidden cursor-grab active:cursor-grabbing shadow-inner"
                      >
                        {/* SVG Connections line drawing */}
                        <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-45">
                          <defs>
                            <linearGradient id="neonConnection" x1="0%" y1="0%" x2="100%" y2="100%">
                              <stop offset="0%" stopColor="var(--primary)" stopOpacity="0.8" />
                              <stop offset="100%" stopColor="var(--primary)" stopOpacity="0.25" />
                            </linearGradient>
                          </defs>
                          {nodeConnections.map((conn, idx) => {
                            const fromCoords = nodePositions[conn.from];
                            const toCoords = nodePositions[conn.to];
                            if (!fromCoords || !toCoords) return null;

                            return (
                              <g key={idx}>
                                <line
                                  x1={fromCoords.x}
                                  y1={fromCoords.y}
                                  x2={toCoords.x}
                                  y2={toCoords.y}
                                  stroke="url(#neonConnection)"
                                  strokeWidth="1.5"
                                  className="network-dashline"
                                />
                                <motion.circle
                                  r="2"
                                  fill="var(--primary)"
                                  animate={{
                                    cx: [fromCoords.x, toCoords.x],
                                    cy: [fromCoords.y, toCoords.y]
                                  }}
                                  transition={{
                                    duration: 2.5 + (idx % 3) * 0.5,
                                    repeat: Infinity,
                                    ease: "linear"
                                  }}
                                />
                              </g>
                            );
                          })}
                        </svg>

                        {/* Interactive floating elements */}
                        {technologyNodes.map((node) => {
                          const currentPos = nodePositions[node.id];
                          if (!currentPos) return null;

                          return (
                            <motion.div
                              key={node.id}
                              drag
                              dragMomentum={false}
                              onDrag={(e, info) => handleNodeDrag(node.id, info)}
                              style={{
                                left: currentPos.x,
                                top: currentPos.y,
                                x: "-50%",
                                y: "-50%"
                              }}
                              className={`absolute z-10 px-2.5 py-1 rounded-xl bg-black/12 border border-primary/25 shadow-[0_0_12px_rgba(99,102,241,0.08)] flex items-center gap-1.5 select-none font-mono text-[9.5px] font-bold text-zinc-200 transition-colors duration-200 hover:border-primary hover:text-white`}
                            >
                              <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse shrink-0" />
                              {node.label}
                            </motion.div>
                          );
                        })}
                      </div>
                    </motion.div>
                  )}

                  {/* TAB 5: DEPLOYMENT LOGS */}
                  {activeTab === "logs" && (
                    <motion.div
                      key="logs"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.25 }}
                      className="space-y-4 flex-grow flex flex-col justify-between text-left"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-border/15 pb-4 select-none">
                        <div>
                          <span className="text-[9px] font-mono text-primary font-bold uppercase tracking-wider block">DIAGNOSTIC_COMPILER</span>
                          <h3 className="text-lg font-bold uppercase tracking-tight text-foreground font-mono">
                            Telemetry Stream Feed
                          </h3>
                        </div>

                        {/* Log Filters and clear button */}
                        <div className="flex flex-wrap items-center gap-1.5">
                          {(["ALL", "INFO", "SUCCESS", "WARN"] as const).map((filter) => (
                            <button
                              key={filter}
                              onClick={() => setLogFilter(filter)}
                              className={`px-2 py-0.5 rounded text-[8.5px] font-mono font-bold border cursor-pointer transition-colors duration-200 ${
                                logFilter === filter
                                  ? "bg-primary/15 border-primary text-primary"
                                  : "bg-black/8 border-border/10 text-zinc-500 hover:text-zinc-300"
                              }`}
                            >
                              {filter}
                            </button>
                          ))}
                          <button
                            onClick={() => setLogItems([])}
                            className="px-2 py-0.5 rounded text-[8.5px] font-mono font-bold bg-[#140b0b] border border-red-500/20 text-red-400 hover:bg-red-500/10 cursor-pointer ml-1"
                          >
                            CLEAR
                          </button>
                        </div>
                      </div>

                      {/* Log Screen Window */}
                      <div className="bg-black/10 border border-border/20 rounded-2xl p-4.5 font-mono text-[10px] text-zinc-400 space-y-2 h-[260px] overflow-y-auto scrollbar select-text shadow-inner">
                        {filteredLogs.length === 0 ? (
                          <div className="h-full flex items-center justify-center text-zinc-600 italic">
                            [Telemetry log feed idle. Waiting for logs...]
                          </div>
                        ) : (
                          filteredLogs.map((log) => {
                            let typeColor = "text-zinc-500";
                            if (log.type === "SUCCESS") typeColor = "text-emerald-400";
                            if (log.type === "WARN") typeColor = "text-amber-400";
                            if (log.type === "DEBUG") typeColor = "text-blue-400";

                            return (
                              <div key={log.id} className="flex gap-2.5 items-start pl-2.5 border-l border-border/20 py-0.5 leading-relaxed">
                                <span className="text-zinc-600 shrink-0 select-none text-[9px]">{log.time}</span>
                                <span className={`${typeColor} font-bold shrink-0 text-[9px]`}>[{log.type}]</span>
                                <span className="text-zinc-200 tracking-tight text-[9.5px]">{log.text}</span>
                              </div>
                            );
                          })
                        )}
                        <div ref={logEndRef} />
                      </div>
                    </motion.div>
                  )}

                </AnimatePresence>
              </div>

              {/* Console input command bar decoration */}
              <div className="p-4.5 bg-black/6 flex items-center gap-3 select-none">
                <span className="font-mono text-[10px] text-primary font-black">&gt;_</span>
                <div className="flex-grow font-mono text-[10px] text-zinc-500 text-left">
                  {activeTab === "overview" && "cat /var/log/operator_experience.md"}
                  {activeTab === "projects" && "sysctl --list-blades --status"}
                  {activeTab === "metrics" && "perf --analyze --metrics-charts"}
                  {activeTab === "stack" && "netstat -an --protocol=technology_network"}
                  {activeTab === "logs" && "tail -f /var/log/development_build.stream"}
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-1.5 h-3 bg-primary animate-pulse" />
                  <span className="text-[8.5px] font-mono text-zinc-600 uppercase">SYS_RDY</span>
                </div>
              </div>

            </div>

            {/* 3. RIGHT SIDEBAR (KPI Cards & Diagnostics) (col-span-3) */}
            <div className="lg:col-span-3 p-5 bg-black/6 flex flex-col gap-6 select-none justify-between min-h-[500px]">
              
              {/* Operations Telemetry Cards */}
              <div className="space-y-4">
                <div className="text-[9px] font-mono text-zinc-500 uppercase tracking-widest font-bold pb-2 border-b border-border/15 text-left">
                  KPI operations metrics
                </div>
                
                <div className="grid grid-cols-1 gap-2.5">
                  {kpiCards.map((kpi, idx) => (
                    <div key={idx} className="p-3 rounded-xl border border-border/10 bg-black/10 space-y-1 text-left relative overflow-hidden group/kpicard hover:border-primary/20 transition-all duration-300">
                      <div className="absolute top-0 right-0 p-1.5 opacity-10 group-hover/kpicard:opacity-25 transition-opacity duration-200">
                        {idx === 0 && <BarChart3 className="h-5 w-5 text-primary" />}
                        {idx === 1 && <Cpu className="h-5 w-5 text-primary" />}
                        {idx === 2 && <Layers className="h-5 w-5 text-primary" />}
                        {idx === 3 && <Database className="h-5 w-5 text-primary" />}
                        {idx === 4 && <Server className="h-5 w-5 text-primary" />}
                      </div>
                      
                      <span className="text-[8px] text-zinc-500 uppercase tracking-wider block font-mono leading-none font-bold">
                        {kpi.label}
                      </span>
                      
                      <div className="flex items-baseline gap-1.5">
                        <span className="text-xl font-extrabold tracking-tight text-foreground font-mono">
                          {kpi.label === "Project Status" ? (
                            <span className="text-primary">{kpi.value}</span>
                          ) : (
                            <AnimatedMetricCounter value={kpi.value} />
                          )}
                        </span>
                        {kpi.trend === "up" && (
                          <span className="text-[8.5px] font-mono font-bold text-emerald-400">▲</span>
                        )}
                      </div>
                      <span className="text-[8.5px] font-mono text-zinc-500 block leading-tight font-light truncate">
                        {kpi.description}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Diagnostics meters */}
              <div className="space-y-4 pt-3 border-t border-border/15">
                <div className="text-[9px] font-mono text-zinc-500 uppercase tracking-widest font-bold pb-2 border-b border-border/15 text-left">
                  CORE SYSTEMS STATUS
                </div>

                <div className="space-y-4.5">
                  {/* Gauge 1: Oscillating CPU wave */}
                  <div className="space-y-1.5 text-left">
                    <div className="flex justify-between font-mono text-[9px] text-zinc-500">
                      <span>CPU_LOAD_BALANCER</span>
                      <span className="text-primary font-bold">NOMINAL</span>
                    </div>
                    <CPUOscillatingWave />
                  </div>
                  
                  {/* Gauge 2: RAM Gauge */}
                  <RAMTelemetryGauge />

                  {/* Gauge 3: API Connection Details */}
                  <div className="flex items-center gap-2 border border-border/10 bg-black/10 p-2.5 rounded-xl text-[9px] font-mono text-zinc-500 text-left">
                    <Lock className="h-4 w-4 text-primary shrink-0" />
                    <span>SSL_PORT: 443 SECURED CONSOLE RUNNING</span>
                  </div>
                </div>
              </div>

            </div>

          </div>
          
        </div>

      </div>
    </section>
  );
}

