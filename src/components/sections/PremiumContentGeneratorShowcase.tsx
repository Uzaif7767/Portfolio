"use client";

import React, { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform, useMotionTemplate } from "framer-motion";
import { 
  Sparkles, Check, X, Github, ExternalLink, Settings, Zap, Award, AlertCircle,
  BookOpen, Instagram, Linkedin, Tag, Mail, Megaphone, FileText, Send, Loader2
} from "lucide-react";
import { projectsData } from "@/data/projects";

// ==========================================
// 1. TEMPLATES DATA & CONFIGURATION
// ==========================================
interface ContentTemplate {
  name: string;
  icon: string;
  prompt: string;
  output: string;
}

const TEMPLATES: ContentTemplate[] = [
  {
    name: "Blog Writer",
    icon: "BookOpen",
    prompt: "Write a blog introduction about AI agents in software engineering...",
    output: `# The Rise of Agentic Coding\n\nAI agents are shifting from simple auto-completion tools to active, autonomous pair programmers. By orchestrating complex logic and reasoning loops, these systems are rewriting the rules of software development. Developers are transitioning from writers of syntax to orchestrators of intent.`
  },
  {
    name: "Instagram Caption",
    icon: "Instagram",
    prompt: "Generate a catchy Instagram caption for a tech launch...",
    output: `Code meets creativity. ✨ We just launched the ultimate AI-driven design assistant. Transform your ideas into production-ready assets with a single click. Link in bio! 🚀\n\n#TechLaunch #AIDesign #Innovation #DevLife`
  },
  {
    name: "LinkedIn Post",
    icon: "Linkedin",
    prompt: "Create a professional post about engineering productivity...",
    output: `How much time does your team lose to repetitive styling and layout tweaks? ⏳\n\nBy leveraging template-driven AI workspaces, we've reduced drafting latency to under 1.5 seconds—saving developers hours of manual effort. Let the machines handle the boilerplate so we can focus on architecture. 💡`
  },
  {
    name: "Product Description",
    icon: "Tag",
    prompt: "Draft a premium description for a SaaS scheduling API...",
    output: `## PrepPilot Scheduler API\n\nEnterprise-grade video scheduling infrastructure. Features automatic timezone sync, WebRTC visual routing, active latency monitoring, and multi-tenant webhook integration. Built for scale, designed for simplicity.`
  },
  {
    name: "Email Generator",
    icon: "Mail",
    prompt: "Write a cold outreach email for a DevOps optimization tool...",
    output: `Subject: Streamlining your build pipeline 🚀\n\nHi Sarah,\n\nI noticed your team at TechCorp is expanding its developer experience division. We build automated testing systems that reduce CI/CD test duration by 40% using pre-cached environments. Would you be open to a brief chat next Tuesday?`
  },
  {
    name: "Marketing Copy",
    icon: "Megaphone",
    prompt: "Generate a high-converting headline and subheadline...",
    output: `# Supercharge Your Content Workflow\n\nGenerate blogs, ad copies, and design templates in seconds. Empower your marketing team with structured AI workflows that scale traffic and double conversions.`
  }
];

const THINKING_STEPS = [
  "Analyzing Prompt...",
  "Building Structure...",
  "Generating Output...",
  "Optimizing Content..."
];

const getTemplateIcon = (iconName: string, className = "h-3.5 w-3.5") => {
  switch (iconName) {
    case "BookOpen": return <BookOpen className={className} />;
    case "Instagram": return <Instagram className={className} />;
    case "Linkedin": return <Linkedin className={className} />;
    case "Tag": return <Tag className={className} />;
    case "Mail": return <Mail className={className} />;
    case "Megaphone": return <Megaphone className={className} />;
    case "FileText": return <FileText className={className} />;
    case "Send": return <Send className={className} />;
    default: return <Sparkles className={className} />;
  }
};

// ==========================================
// 2. ANIMATED CONTENT METRIC COMPONENT
// ==========================================
interface AnimatedContentMetricProps {
  value: string;
  label: string;
  index: number;
}

export function AnimatedContentMetric({ value, label, index }: AnimatedContentMetricProps) {
  const [displayValue, setDisplayValue] = useState("0");
  const ref = useRef<HTMLDivElement>(null);
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    const currentRef = ref.current;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true);
        }
      },
      { threshold: 0.1, rootMargin: "-50px" }
    );

    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) observer.unobserve(currentRef);
    };
  }, [hasAnimated]);

  useEffect(() => {
    if (!hasAnimated) return;

    let prefix = "";
    let suffix = "";
    let numericString = "";

    if (value.startsWith("<")) {
      prefix = "< ";
      numericString = value.replace("<", "").trim();
    } else {
      numericString = value;
    }

    if (numericString.endsWith("%")) {
      suffix = "%";
      numericString = numericString.replace("%", "");
    } else if (numericString.endsWith("k+")) {
      suffix = "k+";
      numericString = numericString.replace("k+", "");
    } else if (numericString.endsWith("s")) {
      suffix = "s";
      numericString = numericString.replace("s", "");
    } else if (numericString.endsWith("x")) {
      suffix = "x";
      numericString = numericString.replace("x", "");
    }

    const target = parseFloat(numericString);
    if (isNaN(target)) {
      setDisplayValue(value);
      return;
    }

    const start = 0;
    const duration = 2000;
    const startTime = performance.now();
    const isDecimal = numericString.includes(".");

    function updateNumber(now: number) {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      const easeProgress = progress * (2 - progress);
      const current = start + easeProgress * (target - start);

      if (isDecimal) {
        setDisplayValue(`${prefix}${current.toFixed(1)}${suffix}`);
      } else {
        setDisplayValue(`${prefix}${Math.floor(current).toLocaleString()}${suffix}`);
      }

      if (progress < 1) {
        requestAnimationFrame(updateNumber);
      }
    }

    requestAnimationFrame(updateNumber);
  }, [value, hasAnimated]);

  return (
    <div ref={ref} className="text-left select-none relative group/metric p-3 rounded-xl bg-white/[0.02] border border-white/[0.05] hover:border-secondary/20 hover:bg-white/[0.04] transition-all duration-300">
      <div className="flex items-center justify-between mb-1">
        <span className={`text-2xl sm:text-3xl font-extrabold tracking-tight block transition-colors duration-300 ${
          index === 0 ? "text-foreground group-hover/metric:text-secondary" : index === 1 ? "text-secondary group-hover/metric:text-secondary/80" : "text-primary group-hover/metric:text-primary/80"
        }`}>
          {displayValue}
        </span>
        {index === 0 ? (
          <Award className="h-4.5 w-4.5 text-zinc-500 group-hover/metric:text-secondary transition-colors" />
        ) : index === 1 ? (
          <Settings className="h-4.5 w-4.5 text-secondary animate-spin-slow" />
        ) : (
          <Zap className="h-4.5 w-4.5 text-primary" />
        )}
      </div>
      <span className="text-[10px] text-muted-foreground uppercase tracking-wider font-semibold block">
        {label}
      </span>
      {/* Metric Underline progress animation */}
      <div className="h-[2px] w-full bg-border/20 rounded-full mt-2.5 overflow-hidden">
        <motion.div 
          className={`h-full ${index === 0 ? "bg-secondary" : index === 1 ? "bg-secondary" : "bg-primary"}`}
          initial={{ width: "0%" }}
          animate={hasAnimated ? { width: "100%" } : { width: "0%" }}
          transition={{ duration: 1.5, ease: "easeOut", delay: index * 0.2 }}
        />
      </div>
    </div>
  );
}

// ==========================================
// 3. INTERACTIVE AI WORKSPACE PANEL
// ==========================================
export function InteractiveWorkspacePanel() {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  // Mouse Tracking for Spotlight and Specular highlight
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // 3D Tilt spring variables
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springConfig = { damping: 25, stiffness: 200, mass: 0.5 };
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [10, -10]), springConfig);
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-10, 10]), springConfig);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    
    const relativeX = (e.clientX - rect.left) / width - 0.5;
    const relativeY = (e.clientY - rect.top) / height - 0.5;
    
    x.set(relativeX);
    y.set(relativeY);

    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  const handleMouseEnter = () => setIsHovered(true);
  const handleMouseLeave = () => {
    setIsHovered(false);
    x.set(0);
    y.set(0);
  };

  // State Machine for Simulated AI Writing Loop
  const [templateIndex, setTemplateIndex] = useState(0);
  const [status, setStatus] = useState<"idle" | "typing_prompt" | "thinking" | "streaming" | "completed">("idle");
  const [thinkingIndex, setThinkingIndex] = useState(0);
  
  const [promptText, setPromptText] = useState("");
  const [outputText, setOutputText] = useState("");

  const activeTemplate = TEMPLATES[templateIndex];
  const loopRef = useRef<number>(0);

  // Run the loop sequence
  useEffect(() => {
    let active = true;
    const currentLoopId = ++loopRef.current;

    async function runLoop() {
      if (!active || currentLoopId !== loopRef.current) return;
      
      // Stage 1: Reset and start typing prompt
      setStatus("typing_prompt");
      setPromptText("");
      setOutputText("");
      setThinkingIndex(0);

      const targetPrompt = TEMPLATES[templateIndex].prompt;
      for (let i = 0; i <= targetPrompt.length; i++) {
        if (!active || currentLoopId !== loopRef.current) return;
        setPromptText(targetPrompt.slice(0, i));
        await new Promise(resolve => setTimeout(resolve, 35));
      }

      await new Promise(resolve => setTimeout(resolve, 800));

      // Stage 2: Thinking Phase
      setStatus("thinking");
      for (let i = 0; i < THINKING_STEPS.length; i++) {
        if (!active || currentLoopId !== loopRef.current) return;
        setThinkingIndex(i);
        await new Promise(resolve => setTimeout(resolve, i === 2 ? 900 : 600));
      }

      await new Promise(resolve => setTimeout(resolve, 400));

      // Stage 3: Streaming Output
      setStatus("streaming");
      const targetOutput = TEMPLATES[templateIndex].output;
      for (let i = 0; i <= targetOutput.length; i++) {
        if (!active || currentLoopId !== loopRef.current) return;
        setOutputText(targetOutput.slice(0, i));
        await new Promise(resolve => setTimeout(resolve, targetOutput[i] === "\n" ? 120 : 15));
      }

      // Stage 4: Completed
      setStatus("completed");
      
      // Wait for 5.5 seconds to let the user inspect the generated output, then change template index and loop again!
      await new Promise(resolve => setTimeout(resolve, 5500));
      
      if (active && currentLoopId === loopRef.current) {
        setTemplateIndex(prev => (prev + 1) % TEMPLATES.length);
      }
    }

    runLoop();

    return () => {
      active = false;
    };
  }, [templateIndex]);

  // Handle manual selection
  const handleSelectTemplate = (idx: number) => {
    if (idx === templateIndex) return;
    setTemplateIndex(idx);
  };

  return (
    <div className="perspective-1000 w-full flex items-center justify-center relative group">
      {/* Inline styles for blinking cursors and custom border effects */}
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes cursor-blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }
        .ai-cursor-blink {
          animation: cursor-blink 0.9s step-end infinite;
        }
      `}} />

      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX: rotateX,
          rotateY: rotateY,
          transformStyle: "preserve-3d"
        }}
        className={`w-full flex flex-col p-6 rounded-3xl border border-border/30 bg-[#06060f]/75 backdrop-blur-2xl relative transition-all duration-300 select-none overflow-hidden ${
          isHovered ? "shadow-[0_25px_60px_-15px_rgba(6,182,212,0.3)] -translate-y-2 border-secondary/40" : "shadow-2xl border-border/20"
        }`}
      >
        {/* Glass reflection layer */}
        <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/[0.02] to-white/0 pointer-events-none z-10" />

        {/* Ambient State-synced Glow Blobs */}
        <motion.div
          className={`absolute -top-24 -right-24 w-72 h-72 rounded-full blur-[80px] pointer-events-none -z-10 transition-colors duration-700 ${
            status === "thinking" ? "bg-primary/20" : status === "streaming" ? "bg-secondary/25" : status === "completed" ? "bg-emerald-500/15" : "bg-secondary/15"
          }`}
          animate={{
            scale: isHovered ? 1.35 : 1,
            opacity: isHovered ? 0.9 : 0.6,
          }}
          transition={{ duration: 0.5 }}
        />
        <motion.div
          className="absolute -bottom-24 -left-24 w-72 h-72 bg-primary/10 rounded-full blur-[80px] pointer-events-none -z-10"
          animate={{
            scale: isHovered ? 1.3 : 1,
            opacity: isHovered ? 0.7 : 0.4,
          }}
          transition={{ duration: 0.5, delay: 0.1 }}
        />

        {/* Shine Sweep Overlay */}
        <motion.div
          className="absolute inset-y-0 w-36 bg-gradient-to-r from-transparent via-white/[0.04] to-transparent -skew-x-12 pointer-events-none z-10"
          initial={{ left: "-60%" }}
          animate={{ left: "160%" }}
          transition={{
            repeat: Infinity,
            repeatType: "loop",
            duration: 4.5,
            ease: "easeInOut",
            repeatDelay: 5.5
          }}
        />

        {/* Moving Border Light Streak */}
        <div className="absolute inset-0 rounded-3xl pointer-events-none z-20 overflow-hidden">
          <motion.div 
            className="absolute inset-0 rounded-3xl"
            style={{
              border: "1px solid transparent",
              backgroundImage: "linear-gradient(115deg, transparent, rgba(6,182,212,0.3) 30%, transparent 45%, transparent, rgba(99,102,241,0.3) 75%, transparent)",
              backgroundSize: "200% 200%",
              maskImage: "linear-gradient(#fff, #fff) content-box, linear-gradient(#fff, #fff)",
              WebkitMaskImage: "linear-gradient(#fff, #fff) content-box, linear-gradient(#fff, #fff)",
              maskComposite: "exclude",
              WebkitMaskComposite: "destination-out"
            }}
            animate={{
              backgroundPosition: ["0% 0%", "200% 200%"]
            }}
            transition={{
              duration: 7,
              repeat: Infinity,
              ease: "linear"
            }}
          />
        </div>

        {/* Mouse Position Spotlight & Specular Highlight */}
        <motion.div
          className="pointer-events-none absolute -inset-px rounded-3xl opacity-0 group-hover:opacity-100 transition duration-300 z-10"
          style={{
            background: useMotionTemplate`
              radial-gradient(
                550px circle at ${mouseX}px ${mouseY}px,
                rgba(6, 182, 212, 0.08),
                transparent 80%
              )
            `
          }}
        />

        {/* Header bar */}
        <div className="flex items-center justify-between border-b border-border/20 pb-3 mb-4 select-none relative z-10">
          <div className="flex gap-2">
            <div className="h-2.5 w-2.5 rounded-full bg-[#ff5f56]" />
            <div className="h-2.5 w-2.5 rounded-full bg-[#ffbd2e]" />
            <div className="h-2.5 w-2.5 rounded-full bg-[#27c93f]" />
          </div>
          
          {/* Active Template Status Bar */}
          <div className="flex items-center gap-1.5 bg-secondary/10 px-3 py-1 rounded-full border border-secondary/20 text-[9px] font-mono text-secondary uppercase tracking-widest font-semibold">
            <Sparkles className="h-2.5 w-2.5 animate-spin-slow text-secondary" />
            <span>AI Template: {activeTemplate.name}</span>
          </div>

          <Settings className={`h-4 w-4 transition-colors ${isHovered ? "text-secondary animate-spin-slow" : "text-zinc-500"}`} />
        </div>

        {/* Main Interface Workspace Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 relative z-10 text-left" style={{ transform: "translateZ(30px)" }}>
          
          {/* Template Carousel Navigation (Left column in Workspace) */}
          <div className="flex flex-col gap-1.5 font-mono text-[9px] select-none text-zinc-500">
            <span className="text-[7.5px] font-bold uppercase tracking-wider text-zinc-500 px-1.5 mb-1 block">Template Carousel</span>
            <div className="flex flex-col gap-1 max-h-[170px] overflow-y-auto pr-1 scrollbar-thin">
              {TEMPLATES.map((t, idx) => {
                const isActive = idx === templateIndex;
                return (
                  <button
                    key={idx}
                    onClick={() => handleSelectTemplate(idx)}
                    className={`flex items-center justify-between p-2 rounded-lg border text-left transition-all duration-300 w-full cursor-pointer group/item ${
                      isActive 
                        ? "bg-secondary/15 border-secondary/40 text-secondary font-semibold shadow-[0_0_12px_rgba(6,182,212,0.15)]" 
                        : "bg-black/20 border-border/10 text-zinc-400 hover:text-zinc-200 hover:bg-black/35 hover:border-border/20"
                    }`}
                  >
                    <div className="flex items-center gap-2 truncate">
                      {getTemplateIcon(t.icon, `h-3 w-3 ${isActive ? "text-secondary" : "text-zinc-500 group-hover/item:text-zinc-300"}`)}
                      <span className="truncate">{t.name}</span>
                    </div>
                    {isActive && <span className="h-1.5 w-1.5 rounded-full bg-secondary animate-pulse" />}
                  </button>
                );
              })}
            </div>
            
            <div className="p-2.5 rounded-xl border border-border/10 bg-black/40 mt-2 flex flex-col gap-1 font-mono select-none">
              <span className="text-[7.5px] font-bold text-zinc-500 uppercase">Model Target</span>
              <span className="text-[8.5px] text-zinc-400 font-semibold truncate">gemini-1.5-pro</span>
              <span className="text-[7.5px] text-emerald-400 flex items-center gap-1">
                <span className="h-1 w-1 rounded-full bg-emerald-400 animate-pulse" />
                <span>ONLINE // SECURE</span>
              </span>
            </div>
          </div>

          {/* AI Editor Workspace Panel (Right columns in Workspace) */}
          <div className="sm:col-span-2 flex flex-col gap-3 rounded-2xl bg-black/60 border border-border/20 p-4 min-h-[240px] justify-between relative overflow-hidden shadow-inner">
            
            {/* Status bar */}
            <div className="flex items-center justify-between border-b border-border/10 pb-2">
              <div className="flex items-center gap-1.5 select-none">
                <div className="h-1.5 w-1.5 rounded-full bg-secondary" />
                <span className="text-[8px] font-mono text-zinc-500 uppercase tracking-widest">Workspace Console</span>
              </div>
              
              {/* Dynamic Status Indicator with Ripple Ring */}
              <div className="flex items-center font-mono text-[8.5px] select-none font-semibold uppercase tracking-widest px-2.5 py-0.5 rounded-md bg-white/[0.02]">
                {status === "typing_prompt" && (
                  <span className="text-zinc-400 flex items-center gap-2">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-zinc-400/50 opacity-75" />
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-zinc-400" />
                    </span>
                    <span>User Prompting</span>
                  </span>
                )}
                {status === "thinking" && (
                  <span className="text-primary flex items-center gap-2">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary/60 opacity-75" />
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
                    </span>
                    <span>AI Processing</span>
                  </span>
                )}
                {status === "streaming" && (
                  <span className="text-secondary flex items-center gap-2">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary/80 opacity-75" />
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-secondary" />
                    </span>
                    <span>Generating Content</span>
                  </span>
                )}
                {status === "completed" && (
                  <span className="text-emerald-400 flex items-center gap-2 font-bold">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400/50 opacity-75" />
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
                    </span>
                    <span>Completed</span>
                  </span>
                )}
              </div>
            </div>

            {/* Prompt input section */}
            <div className="space-y-1 text-[10px] font-mono">
              <div className="text-zinc-500 uppercase tracking-widest text-[7px] font-bold">Prompt Input</div>
              <div className="p-2.5 rounded-xl bg-black/40 border border-border/10 text-zinc-200 min-h-[34px] flex items-center relative select-text">
                <span>{promptText}</span>
                {status === "typing_prompt" && (
                  <span className="inline-block w-1.5 h-3.5 bg-secondary ai-cursor-blink ml-0.5" />
                )}
              </div>
            </div>

            {/* Content Output workspace */}
            <div className="flex-1 flex flex-col justify-start space-y-1.5 pt-2 border-t border-border/10 min-h-[110px] text-[10px] font-mono">
              <div className="text-zinc-500 uppercase tracking-widest text-[7px] font-bold flex justify-between select-none">
                <span>Workspace Editor Output</span>
                {status === "completed" && <span className="text-emerald-500 flex items-center gap-1">Output Ready ✓</span>}
              </div>

              {/* Show AI Thinking stages sequentially */}
              {status === "thinking" ? (
                <div className="flex flex-col gap-1.5 justify-center items-start py-3 select-none">
                  {THINKING_STEPS.map((step, idx) => {
                    const isVisible = idx <= thinkingIndex;
                    const isCurrent = idx === thinkingIndex;
                    if (!isVisible) return null;
                    return (
                      <div key={idx} className="flex items-center gap-2 animate-fade-in">
                        {isCurrent ? (
                          <Loader2 className="h-3.5 w-3.5 text-primary animate-spin" />
                        ) : (
                          <Check className="h-3.5 w-3.5 text-emerald-400" />
                        )}
                        <span className={`text-[9.5px] ${isCurrent ? "text-primary font-medium animate-pulse" : "text-zinc-400"}`}>
                          {step}
                        </span>
                      </div>
                    );
                  })}
                </div>
              ) : (
                /* Text output block streaming character by character */
                <div className="flex-1 p-2.5 rounded-xl bg-[#030010]/80 border border-border/5 text-zinc-300 select-text overflow-y-auto max-h-[105px] whitespace-pre-wrap leading-relaxed relative scrollbar-thin">
                  {outputText}
                  {(status === "streaming" || status === "completed") && (
                    <span className="inline-block w-1.5 h-3.5 bg-secondary ai-cursor-blink ml-0.5 align-middle" />
                  )}
                  {outputText.length === 0 && status === "idle" && (
                    <span className="text-zinc-600 italic">Awaiting trigger...</span>
                  )}
                </div>
              )}
            </div>

            {/* Content Streaming Effect Stepper timeline */}
            <div className="flex items-center justify-between border-t border-border/10 pt-3 mt-1.5 font-mono text-[8px] sm:text-[9px] select-none text-zinc-500">
              <div className={`flex items-center gap-1.5 transition-colors duration-300 ${status === "typing_prompt" ? "text-secondary font-bold" : status !== "idle" ? "text-zinc-400" : ""}`}>
                <span className={`h-1.5 w-1.5 rounded-full ${status === "typing_prompt" ? "bg-secondary animate-pulse shadow-[0_0_8px_rgba(6,182,212,0.6)]" : status !== "idle" ? "bg-secondary/60" : "bg-zinc-600"}`} />
                <span>Writing...</span>
              </div>
              <div className="h-[1px] flex-1 bg-border/10 mx-1.5" />
              <div className={`flex items-center gap-1.5 transition-colors duration-300 ${status === "thinking" ? "text-primary font-bold" : (status === "streaming" || status === "completed") ? "text-zinc-400" : ""}`}>
                <span className={`h-1.5 w-1.5 rounded-full ${status === "thinking" ? "bg-primary animate-pulse shadow-[0_0_8px_rgba(99,102,241,0.6)]" : (status === "streaming" || status === "completed") ? "bg-primary/60" : "bg-zinc-600"}`} />
                <span>Generating...</span>
              </div>
              <div className="h-[1px] flex-1 bg-border/10 mx-1.5" />
              <div className={`flex items-center gap-1.5 transition-colors duration-300 ${status === "streaming" ? "text-secondary font-bold" : status === "completed" ? "text-zinc-400" : ""}`}>
                <span className={`h-1.5 w-1.5 rounded-full ${status === "streaming" ? "bg-secondary animate-pulse shadow-[0_0_8px_rgba(6,182,212,0.6)]" : status === "completed" ? "bg-secondary/60" : "bg-zinc-600"}`} />
                <span>Optimizing...</span>
              </div>
              <div className="h-[1px] flex-1 bg-border/10 mx-1.5" />
              <div className={`flex items-center gap-1.5 transition-colors duration-300 ${status === "completed" ? "text-emerald-400 font-bold" : ""}`}>
                {status === "completed" ? (
                  <Check className="h-3 w-3 text-emerald-400 shrink-0" />
                ) : (
                  <span className="h-1.5 w-1.5 rounded-full bg-zinc-600" />
                )}
                <span>Completed ✓</span>
              </div>
            </div>

          </div>
        </div>
      </motion.div>
    </div>
  );
}

// ==========================================
// 4. PREMIUM CASE STUDY OVERLAY MODAL
// ==========================================
interface ContentCaseStudyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ContentCaseStudyModal({ isOpen, onClose }: ContentCaseStudyModalProps) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const modalRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!modalRef.current) return;
    const rect = modalRef.current.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 overflow-y-auto">
          {/* Backdrop blur overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-2xl transition-all duration-300"
          />

          {/* Modal layout container */}
          <motion.div
            ref={modalRef}
            onMouseMove={handleMouseMove}
            initial={{ scale: 0.95, opacity: 0, y: 35 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 35 }}
            transition={{ type: "spring", damping: 26, stiffness: 220 }}
            className="w-full max-w-4xl bg-[#080814]/95 border border-border/40 rounded-3xl overflow-hidden shadow-2xl relative z-10 text-left max-h-[85vh] flex flex-col group/modal"
          >
            {/* Dynamic visual light highlights */}
            <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-secondary/50 to-transparent pointer-events-none" />
            <div className="absolute -top-40 -left-40 w-96 h-96 bg-secondary/15 rounded-full blur-[100px] pointer-events-none" />
            <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-primary/10 rounded-full blur-[100px] pointer-events-none" />

            {/* Spotlight hover effect */}
            <motion.div
              className="pointer-events-none absolute -inset-px rounded-3xl opacity-0 group-hover/modal:opacity-100 transition duration-300"
              style={{
                background: useMotionTemplate`
                  radial-gradient(
                    650px circle at ${mouseX}px ${mouseY}px,
                    rgba(6, 182, 212, 0.07),
                    transparent 80%
                  )
                `
              }}
            />

            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-border/20 bg-black/50 relative z-10">
              <div className="flex items-center gap-3">
                <div className="h-11 w-11 rounded-xl bg-secondary/15 border border-secondary/30 flex items-center justify-center">
                  <Sparkles className="h-5 w-5 text-secondary animate-pulse" />
                </div>
                <div>
                  <h2 className="text-xl sm:text-2xl font-display font-extrabold text-foreground leading-none">
                    AI Content Generator
                  </h2>
                  <p className="text-xs text-muted-foreground mt-1.5 font-mono">Case Study // Content Ecosystem</p>
                </div>
              </div>
              
              <button
                onClick={onClose}
                className="h-9 w-9 rounded-xl border border-border/20 bg-card/40 hover:bg-muted/80 flex items-center justify-center text-muted-foreground hover:text-foreground transition-all duration-300 hover:rotate-90 group cursor-pointer"
              >
                <X className="h-4.5 w-4.5 group-hover:scale-110" />
              </button>
            </div>

            {/* Scrollable Content */}
            <div className="p-6 sm:p-8 overflow-y-auto space-y-8 font-sans relative z-10 flex-1 scrollbar scrollbar-thin">
              
              {/* Overview Section */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start pb-6 border-b border-border/10">
                <div className="md:col-span-2 space-y-3">
                  <h3 className="text-xs font-mono font-bold tracking-widest text-secondary uppercase">
                    I. PROJECT OVERVIEW
                  </h3>
                  <p className="text-base text-zinc-300 leading-relaxed font-light">
                    An AI-powered content creation platform that helps users generate blogs, marketing copy, social media content, email templates, and professional writing through prompt-driven workflows.
                  </p>
                </div>
                <div className="p-4 rounded-2xl bg-black/45 border border-border/20 font-mono text-xs space-y-2">
                  <div className="text-[10px] text-zinc-500 uppercase tracking-widest font-bold mb-1">Metrics Snapshot</div>
                  <div className="flex justify-between border-b border-border/10 pb-1.5">
                    <span className="text-zinc-400">Total Creations</span>
                    <span className="text-secondary font-bold">150k+</span>
                  </div>
                  <div className="flex justify-between border-b border-border/10 pb-1.5">
                    <span className="text-zinc-400">System Uptime</span>
                    <span className="text-secondary font-bold">99.9%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-zinc-400">Writing Speed</span>
                    <span className="text-emerald-400 font-bold">10x Speed</span>
                  </div>
                </div>
              </div>

              {/* Problem & Solution Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Problem */}
                <div className="space-y-3 bg-red-500/5 border border-red-500/15 p-5 rounded-2xl text-left">
                  <div className="flex items-center gap-2 text-red-400">
                    <AlertCircle className="h-5 w-5" />
                    <h3 className="text-xs font-mono font-bold tracking-wider uppercase">The Problem</h3>
                  </div>
                  <p className="text-sm text-zinc-300 leading-relaxed">
                    Content creation is often time-consuming and repetitive, requiring significant effort for ideation, drafting, and formatting.
                  </p>
                </div>

                {/* Solution */}
                <div className="space-y-3 bg-emerald-500/5 border border-emerald-500/15 p-5 rounded-2xl text-left">
                  <div className="flex items-center gap-2 text-emerald-400">
                    <Zap className="h-5 w-5" />
                    <h3 className="text-xs font-mono font-bold tracking-wider uppercase">The Solution</h3>
                  </div>
                  <p className="text-sm text-zinc-300 leading-relaxed">
                    Built an AI-driven platform that generates high-quality content within seconds using structured templates and prompt engineering.
                  </p>
                </div>
              </div>

              {/* Key Features */}
              <div className="space-y-4">
                <h3 className="text-xs font-mono font-bold tracking-widest text-secondary uppercase">
                  II. KEY FEATURES
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-4 rounded-xl bg-card/25 border border-border/20 flex gap-3 text-left">
                    <Check className="h-5 w-5 text-secondary shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-sm font-bold text-foreground">Multiple AI Content Templates</h4>
                      <p className="text-xs text-muted-foreground mt-1 leading-relaxed">Rotate through pre-configured layout presets optimizing context bounds.</p>
                    </div>
                  </div>
                  <div className="p-4 rounded-xl bg-card/25 border border-border/20 flex gap-3 text-left">
                    <Check className="h-5 w-5 text-secondary shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-sm font-bold text-foreground">Blog Generation</h4>
                      <p className="text-xs text-muted-foreground mt-1 leading-relaxed">Generate complete structure blocks, post introductions, outlines, and summaries.</p>
                    </div>
                  </div>
                  <div className="p-4 rounded-xl bg-card/25 border border-border/20 flex gap-3 text-left">
                    <Check className="h-5 w-5 text-secondary shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-sm font-bold text-foreground">Marketing Copy Creation</h4>
                      <p className="text-xs text-muted-foreground mt-1 leading-relaxed">Create professional headlines, ad copy versions, hooks, and call-to-actions.</p>
                    </div>
                  </div>
                  <div className="p-4 rounded-xl bg-card/25 border border-border/20 flex gap-3 text-left">
                    <Check className="h-5 w-5 text-secondary shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-sm font-bold text-foreground">Social Media Content Generation</h4>
                      <p className="text-xs text-muted-foreground mt-1 leading-relaxed">Tailor targeted outputs instantly for platforms like LinkedIn, Instagram, and Twitter.</p>
                    </div>
                  </div>
                  <div className="p-4 rounded-xl bg-card/25 border border-border/20 flex gap-3 text-left">
                    <Check className="h-5 w-5 text-secondary shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-sm font-bold text-foreground">Fast Content Workflows</h4>
                      <p className="text-xs text-muted-foreground mt-1 leading-relaxed">Streaming pipelines render generated sections immediately to bypass cold wait times.</p>
                    </div>
                  </div>
                  <div className="p-4 rounded-xl bg-card/25 border border-border/20 flex gap-3 text-left">
                    <Check className="h-5 w-5 text-secondary shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-sm font-bold text-foreground">Responsive Dashboard</h4>
                      <p className="text-xs text-muted-foreground mt-1 leading-relaxed">Fully responsive workspaces providing natural formatting structures dynamically.</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Tech Stack */}
              <div className="space-y-4">
                <h3 className="text-xs font-mono font-bold tracking-widest text-secondary uppercase">
                  III. TECHNOLOGY STACK
                </h3>
                <div className="flex flex-wrap gap-2.5">
                  {["React", "TypeScript", "Firebase", "Gemini API", "Tailwind CSS"].map(tech => (
                    <span key={tech} className="px-3.5 py-1.5 rounded-full bg-secondary/10 border border-secondary/20 text-xs font-mono font-semibold text-secondary select-none">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Challenges & Results */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4">
                {/* Technical Challenges */}
                <div className="space-y-3 text-left">
                  <div className="flex items-center gap-2 text-zinc-200">
                    <Settings className="h-4.5 w-4.5 text-primary animate-spin-slow" />
                    <h3 className="text-xs font-mono font-bold tracking-wider uppercase">Challenges</h3>
                  </div>
                  <p className="text-sm text-zinc-300 leading-relaxed font-light">
                    Managing AI response consistency, prompt optimization, and maintaining a smooth user experience during generation.
                  </p>
                </div>

                {/* Measurable Results */}
                <div className="space-y-3 text-left">
                  <div className="flex items-center gap-2 text-zinc-200">
                    <Award className="h-4.5 w-4.5 text-emerald-400" />
                    <h3 className="text-xs font-mono font-bold tracking-wider uppercase">Results & Impact</h3>
                  </div>
                  <div className="space-y-1.5 text-sm text-zinc-300 leading-relaxed font-light">
                    <p>• Faster content creation workflow</p>
                    <p>• Improved productivity</p>
                    <p>• Modern AI-powered writing experience</p>
                    <p className="mt-3 text-xs text-muted-foreground">
                      **Impact**: Demonstrates the practical use of AI for accelerating content production and improving creative workflows.
                    </p>
                  </div>
                </div>
              </div>

            </div>

            {/* Footer Buttons */}
            <div className="p-5 border-t border-border/20 bg-black/60 relative z-10 flex items-center justify-end gap-3.5">
              <a
                href={projectsData[1].githubLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-border/20 hover:border-border/60 hover:bg-muted/30 px-4 py-2 rounded-xl text-xs font-mono text-zinc-400 hover:text-foreground transition-all duration-300"
              >
                <Github className="h-4 w-4" />
                <span>Repository</span>
              </a>
              <a
                href={projectsData[1].demoLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-secondary text-secondary-foreground px-5 py-2.5 rounded-xl text-xs font-mono font-bold hover:shadow-[0_0_15px_rgba(6,182,212,0.4)] hover:scale-[1.02] transition-all duration-300"
              >
                <span>Launch Demo</span>
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
