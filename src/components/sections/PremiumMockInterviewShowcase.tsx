"use client";

import React, { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform, useMotionTemplate } from "framer-motion";
import { Video, Mic, CheckCircle2, X, Github, ExternalLink, Activity, Trophy, AlertTriangle, Zap, Server } from "lucide-react";

// ==========================================
// 1. ANIMATED METRIC COUNTER COMPONENT
// ==========================================
interface AnimatedMetricProps {
  value: string;
  label: string;
  index: number;
}

export function AnimatedMetric({ value, label, index }: AnimatedMetricProps) {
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
    }

    const target = parseFloat(numericString);
    if (isNaN(target)) {
      setDisplayValue(value);
      return;
    }

    const start = 0;
    const duration = 2000; // 2 seconds
    const startTime = performance.now();
    const isDecimal = numericString.includes(".");

    function updateNumber(now: number) {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      // Ease out quad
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
    <div ref={ref} className="text-left select-none relative group/metric">
      <span className={`text-2xl sm:text-3xl font-extrabold tracking-tight block transition-colors duration-300 ${
        index === 0 ? "text-foreground group-hover/metric:text-emerald-400" : index === 1 ? "text-primary group-hover/metric:text-primary/80" : "text-secondary group-hover/metric:text-secondary/80"
      }`}>
        {displayValue}
      </span>
      <span className="text-[10px] text-muted-foreground uppercase tracking-wider font-semibold block mt-1">
        {label}
      </span>
      {/* Animated progress indicators */}
      <div className="h-[2px] w-12 bg-border/30 rounded-full mt-2 overflow-hidden">
        <motion.div 
          className={`h-full ${index === 0 ? "bg-emerald-400" : index === 1 ? "bg-primary" : "bg-secondary"}`}
          initial={{ width: "0%" }}
          animate={hasAnimated ? { width: "100%" } : { width: "0%" }}
          transition={{ duration: 1.5, ease: "easeOut", delay: index * 0.2 }}
        />
      </div>
    </div>
  );
}

// ==========================================
// 2. LIVE TYPING AI ANALYSIS FEEDBACK PANEL
// ==========================================
const FEEDBACK_LINES = [
  "Analyzing Response...",
  "✓ Confidence Detected",
  "✓ Strong Communication",
  "✓ Structured Answer",
  "✓ Clear Delivery"
];

export function AIFeedbackPanel() {
  const [displayedLines, setDisplayedLines] = useState<string[]>([]);
  const [currentLineIndex, setCurrentLineIndex] = useState(0);
  const [currentCharIndex, setCurrentCharIndex] = useState(0);

  useEffect(() => {
    if (currentLineIndex >= FEEDBACK_LINES.length) {
      // All lines typed. Wait 4 seconds and reset the typewriter sequence loop
      const resetTimeout = setTimeout(() => {
        setDisplayedLines([]);
        setCurrentLineIndex(0);
        setCurrentCharIndex(0);
      }, 4500);
      return () => clearTimeout(resetTimeout);
    }

    const currentTargetText = FEEDBACK_LINES[currentLineIndex];
    
    if (currentCharIndex < currentTargetText.length) {
      const typeTimeout = setTimeout(() => {
        setDisplayedLines(prev => {
          const updated = [...prev];
          if (updated[currentLineIndex] !== undefined) {
            updated[currentLineIndex] = currentTargetText.slice(0, currentCharIndex + 1);
          } else {
            updated.push(currentTargetText.slice(0, currentCharIndex + 1));
          }
          return updated;
        });
        setCurrentCharIndex(prev => prev + 1);
      }, currentLineIndex === 0 ? 55 : 30);
      return () => clearTimeout(typeTimeout);
    } else {
      // Finished typing current line. Pause briefly before typing the next one.
      const delayBetweenLines = setTimeout(() => {
        setCurrentLineIndex(prev => prev + 1);
        setCurrentCharIndex(0);
      }, currentLineIndex === 0 ? 1000 : 700);
      return () => clearTimeout(delayBetweenLines);
    }
  }, [currentLineIndex, currentCharIndex]);

  return (
    <div className="flex flex-col justify-between p-4 rounded-2xl bg-[#090916]/80 border border-border/20 font-mono text-[10px] space-y-3 relative overflow-hidden backdrop-blur-md shadow-inner">
      <div className="flex items-center justify-between text-zinc-400 border-b border-border/10 pb-2 mb-1 select-none">
        <div className="flex items-center gap-1.5">
          <Mic className="h-3 w-3 text-secondary animate-pulse" />
          <span>AI FEEDBACK TRACKER</span>
        </div>
        <span className="text-[8px] bg-primary/15 text-primary border border-primary/20 px-2 py-0.5 rounded uppercase font-semibold tracking-wider">
          LIVE TELEMETRY
        </span>
      </div>

      {/* Typing Lines Container */}
      <div className="space-y-2.5 min-h-[110px] flex flex-col justify-start text-left">
        {displayedLines.map((line, idx) => {
          const isAnalyzingLine = idx === 0;
          const isCurrentTypingLine = idx === currentLineIndex;
          
          return (
            <div 
              key={idx} 
              className={`flex items-center gap-1.5 transition-all duration-300 ${
                isAnalyzingLine 
                  ? "text-primary font-semibold" 
                  : "text-emerald-400 font-medium"
              }`}
            >
              <span>{line}</span>
              {isCurrentTypingLine && (
                <span className="inline-block w-1.5 h-3 bg-primary animate-pulse ml-0.5" />
              )}
            </div>
          );
        })}
        {displayedLines.length === 0 && (
          <div className="flex items-center gap-1.5 text-zinc-500">
            <span>Connecting stream...</span>
            <span className="inline-block w-1.5 h-3 bg-zinc-500 animate-pulse" />
          </div>
        )}
      </div>

      {/* Embedded Pacing / Clarity progress meters */}
      <div className="space-y-2 pt-2 border-t border-border/10">
        <div className="space-y-1">
          <div className="flex justify-between text-[9px] text-zinc-400">
            <span>Clarity Index</span>
            <span className="text-emerald-400 font-bold">94%</span>
          </div>
          <div className="h-1 bg-border/20 rounded-full overflow-hidden">
            <motion.div 
              className="h-full bg-emerald-400 rounded-full" 
              initial={{ width: "0%" }}
              animate={{ width: "94%" }}
              transition={{ duration: 1.5, ease: "easeOut" }}
            />
          </div>
        </div>

        <div className="space-y-1">
          <div className="flex justify-between text-[9px] text-zinc-400">
            <span>Vocal Cadence</span>
            <span className="text-secondary font-bold">Optimal</span>
          </div>
          <div className="h-1 bg-border/20 rounded-full overflow-hidden">
            <motion.div 
              className="h-full bg-secondary rounded-full" 
              initial={{ width: "0%" }}
              animate={{ width: "85%" }}
              transition={{ duration: 1.5, ease: "easeOut", delay: 0.2 }}
            />
          </div>
        </div>
      </div>

      {/* Actionable Suggestions */}
      <div className="bg-black/30 border border-border/15 p-2 rounded-lg text-zinc-400 text-[9px] leading-relaxed text-left relative overflow-hidden">
        <span className="text-primary font-bold">Coach Tip:</span>{" "}
        {"Keep pacing under 140 WPM. Excellent confidence indicators."}
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full animate-[shimmer_2.5s_infinite]" />
      </div>
    </div>
  );
}

// ==========================================
// 3. PREMIUM 3D TILT INTERACTIVE PANEL (LEFT)
// ==========================================
export function InteractiveDashboardPanel() {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  // Mouse Tracking for Radial Spotlight & Specular Highlight
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Spring configured inputs for 3D rotation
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
    
    // Relative range: -0.5 to 0.5 for rotations
    const relativeX = (e.clientX - rect.left) / width - 0.5;
    const relativeY = (e.clientY - rect.top) / height - 0.5;
    
    x.set(relativeX);
    y.set(relativeY);

    // Absolute pixel coords for spotlight backgrounds
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    x.set(0);
    y.set(0);
  };

  // State-driven ticking timer: REC ● 00:02:14
  const [time, setTime] = useState({ h: 0, m: 2, s: 14 });
  useEffect(() => {
    const timer = setInterval(() => {
      setTime(prev => {
        let ns = prev.s + 1;
        let nm = prev.m;
        let nh = prev.h;
        if (ns >= 60) {
          ns = 0;
          nm += 1;
        }
        if (nm >= 60) {
          nm = 0;
          nh += 1;
        }
        return { h: nh, m: nm, s: ns };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTimer = (t: typeof time) => {
    const pad = (num: number) => String(num).padStart(2, "0");
    return `${pad(t.h)}:${pad(t.m)}:${pad(t.s)}`;
  };

  // State-driven audio waveform height animations for voice visualization
  const [waveHeights, setWaveHeights] = useState<number[]>(new Array(16).fill(30));
  useEffect(() => {
    const waveTicker = setInterval(() => {
      setWaveHeights(prev =>
        prev.map(() => Math.floor(Math.random() * 75) + 15) // randomized values between 15% and 90%
      );
    }, 110);
    return () => clearInterval(waveTicker);
  }, []);

  return (
    <div className="perspective-1000 w-full flex items-center justify-center">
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
        className={`w-full flex flex-col p-6 rounded-3xl border border-border/30 bg-[#06060f]/60 backdrop-blur-xl relative transition-all duration-300 select-none overflow-hidden ${
          isHovered ? "shadow-[0_25px_60px_-15px_rgba(99,102,241,0.25)] -translate-y-2 border-primary/30" : "shadow-2xl border-border/20"
        }`}
      >
        {/* Ambient Light Streaks */}
        <motion.div
          className="absolute -top-24 -right-24 w-72 h-72 bg-primary/10 rounded-full blur-[80px] pointer-events-none -z-10"
          animate={{
            scale: isHovered ? 1.25 : 1,
            opacity: isHovered ? 0.8 : 0.5,
          }}
          transition={{ duration: 0.5 }}
        />
        <motion.div
          className="absolute -bottom-24 -left-24 w-72 h-72 bg-secondary/10 rounded-full blur-[80px] pointer-events-none -z-10"
          animate={{
            scale: isHovered ? 1.3 : 1,
            opacity: isHovered ? 0.7 : 0.4,
          }}
          transition={{ duration: 0.5, delay: 0.1 }}
        />

        {/* Shine Sweep Animation */}
        <motion.div
          className="absolute inset-y-0 w-36 bg-gradient-to-r from-transparent via-white/[0.06] to-transparent -skew-x-12 pointer-events-none z-10"
          initial={{ left: "-60%" }}
          animate={{ left: "160%" }}
          transition={{
            repeat: Infinity,
            repeatType: "loop",
            duration: 4,
            ease: "easeInOut",
            repeatDelay: 5
          }}
        />

        {/* Dynamic Specular Highlights & Spotlights */}
        <motion.div
          className="pointer-events-none absolute -inset-px rounded-3xl opacity-0 group-hover:opacity-100 transition duration-300"
          style={{
            background: useMotionTemplate`
              radial-gradient(
                550px circle at ${mouseX}px ${mouseY}px,
                rgba(99, 102, 241, 0.1),
                transparent 80%
              )
            `
          }}
        />
        <motion.div
          className="pointer-events-none absolute -inset-px rounded-3xl opacity-0 group-hover:opacity-100 transition duration-300"
          style={{
            background: useMotionTemplate`
              radial-gradient(
                220px circle at ${mouseX}px ${mouseY}px,
                rgba(255, 255, 255, 0.04),
                transparent 70%
              )
            `
          }}
        />

        {/* Header bar */}
        <div className="flex items-center justify-between border-b border-border/20 pb-3 mb-4 select-none relative z-10">
          <div className="flex gap-2">
            <div className="h-2.5 w-2.5 rounded-full bg-[#ff5f56] hover:scale-110 transition-transform" />
            <div className="h-2.5 w-2.5 rounded-full bg-[#ffbd2e] hover:scale-110 transition-transform" />
            <div className="h-2.5 w-2.5 rounded-full bg-[#27c93f] hover:scale-110 transition-transform" />
          </div>
          <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest">mockmate_app_core</span>
          <Video className={`h-3.5 w-3.5 ${isHovered ? "text-primary animate-pulse" : "text-zinc-500"}`} />
        </div>

        {/* Main interactive visualization panels grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 relative z-10" style={{ transform: "translateZ(30px)" }}>
          
          {/* Micro Visual Panel (Left side of Card) */}
          <div className="rounded-2xl bg-black/60 border border-border/20 p-5 aspect-[4/3] flex flex-col items-center justify-between relative overflow-hidden shadow-inner group/video bg-radial-gradient">
            
            {/* Pulsing REC Indicator */}
            <div className="absolute top-3 left-3 flex items-center gap-1.5 bg-red-500/15 border border-red-500/25 text-red-400 text-[9px] px-2.5 py-0.5 rounded-md font-mono select-none shadow-sm shadow-red-500/10">
              <span className="relative flex h-1.5 w-1.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-500 opacity-75" />
                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-red-500" />
              </span>
              <span>REC ● {formatTimer(time)}</span>
            </div>

            {/* Speaking Session Icon */}
            <div className="mt-8 relative flex items-center justify-center h-16 w-16 rounded-full bg-primary/10 text-primary border border-primary/25 shadow-[0_0_15px_rgba(99,102,241,0.15)] group-hover/video:scale-105 transition-transform duration-300">
              <span className="font-extrabold text-lg tracking-wider text-primary">M</span>
              <span className="absolute inset-0 rounded-full border border-primary/30 animate-ping opacity-50" style={{ animationDuration: "2s" }} />
              <span className="absolute -inset-1.5 rounded-full border border-primary/10 animate-pulse-slow" />
            </div>

            {/* Audio Waveform visualization */}
            <div className="flex items-end justify-center gap-[3px] h-10 w-4/5 border-t border-border/10 pt-2 mb-2 select-none">
              {waveHeights.map((height, i) => (
                <motion.div
                  key={i}
                  className="w-[3px] bg-primary rounded-full"
                  animate={{ height: `${height}%` }}
                  transition={{ type: "spring", damping: 12, stiffness: 220 }}
                  style={{
                    backgroundColor: i % 2 === 0 ? "var(--color-primary)" : "var(--color-secondary)"
                  }}
                />
              ))}
            </div>

            {/* Micro active status */}
            <div className="absolute bottom-1.5 right-1.5 flex items-center gap-1 text-[7.5px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20 uppercase tracking-widest animate-pulse">
              <span className="h-1 w-1 rounded-full bg-emerald-400" />
              <span>Mic Active</span>
            </div>
          </div>

          {/* AI Feedback Typing Tracker Panel (Right side of Card) */}
          <AIFeedbackPanel />
        </div>
      </motion.div>
    </div>
  );
}

// ==========================================
// 4. PREMIUM CASE STUDY MODAL
// ==========================================
interface CaseStudyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function CaseStudyModal({ isOpen, onClose }: CaseStudyModalProps) {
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

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 overflow-y-auto">
          {/* Backdrop Blur overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/70 backdrop-blur-xl transition-all duration-300"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: 30 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 30 }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="w-full max-w-4xl bg-[#090916]/90 border border-border/40 rounded-3xl overflow-hidden shadow-2xl relative z-10 text-left max-h-[85vh] flex flex-col"
          >
            {/* Dynamic Glass Highlight inside modal */}
            <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-primary/50 to-transparent pointer-events-none" />
            <div className="absolute -top-40 -left-40 w-96 h-96 bg-primary/10 rounded-full blur-[100px] pointer-events-none" />
            <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-secondary/10 rounded-full blur-[100px] pointer-events-none" />

            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-border/20 bg-black/40 relative z-10">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-xl bg-primary/15 border border-primary/30 flex items-center justify-center">
                  <Activity className="h-5 w-5 text-primary animate-pulse" />
                </div>
                <div>
                  <h2 className="text-xl sm:text-2xl font-display font-extrabold text-foreground leading-none">
                    AI Mock Interview Coach
                  </h2>
                  <p className="text-xs text-muted-foreground mt-1 font-mono">Case Study: Flagship AI Product</p>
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
            <div className="p-6 sm:p-8 overflow-y-auto space-y-8 font-sans relative z-10 flex-1 scrollbar">
              
              {/* Overview Section */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start pb-6 border-b border-border/10">
                <div className="md:col-span-2 space-y-3">
                  <h3 className="text-sm font-mono font-bold tracking-widest text-primary uppercase">
                    I. PROJECT OVERVIEW
                  </h3>
                  <p className="text-base text-zinc-300 leading-relaxed font-light">
                    MockMate AI is an advanced, low-latency interview simulator designed to evaluate and improve verbal communication structure, clarity, and pacing. Integrated with customized domain contexts (Tech, Finance, HR), it mimics real-world interview loops in a stress-free environment.
                  </p>
                </div>
                <div className="p-4 rounded-2xl bg-black/45 border border-border/20 font-mono text-xs space-y-2">
                  <div className="text-[10px] text-zinc-500 uppercase tracking-widest font-bold">Key Project Stats</div>
                  <div className="flex justify-between border-b border-border/10 pb-1">
                    <span className="text-zinc-400">Response Latency</span>
                    <span className="text-primary font-bold">&lt; 1.5s</span>
                  </div>
                  <div className="flex justify-between border-b border-border/10 pb-1">
                    <span className="text-zinc-400">Total Interviews</span>
                    <span className="text-secondary font-bold">5,000+</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-zinc-400">Target Accuracy</span>
                    <span className="text-emerald-400 font-bold">94%</span>
                  </div>
                </div>
              </div>

              {/* Problem & Solution Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Problem */}
                <div className="space-y-3 bg-red-500/5 border border-red-500/15 p-5 rounded-2xl">
                  <div className="flex items-center gap-2 text-red-400">
                    <AlertTriangle className="h-5 w-5" />
                    <h3 className="text-sm font-mono font-bold tracking-wider uppercase">The Problem</h3>
                  </div>
                  <p className="text-sm text-zinc-300 leading-relaxed">
                    Standard interview preparation relies on human mock interviewers, which are expensive, highly variable, and logistically complex to schedule. Text-based AI coaches fail to replicate verbal pacing, voice tone, speech hesitation cues (filler words), and structural answers under pressure.
                  </p>
                </div>

                {/* Solution */}
                <div className="space-y-3 bg-emerald-500/5 border border-emerald-500/15 p-5 rounded-2xl">
                  <div className="flex items-center gap-2 text-emerald-400">
                    <Zap className="h-5 w-5" />
                    <h3 className="text-sm font-mono font-bold tracking-wider uppercase">The Solution</h3>
                  </div>
                  <p className="text-sm text-zinc-300 leading-relaxed">
                    We engineered a streaming audio processing pipeline coupled with a generative AI evaluator. Candidates speak answers aloud directly to the simulator. The system transcribes, processes hesitation/frequency tokens, evaluates communicative coherence, and generates structured feedback in real-time.
                  </p>
                </div>
              </div>

              {/* Key Features */}
              <div className="space-y-4">
                <h3 className="text-sm font-mono font-bold tracking-widest text-primary uppercase">
                  II. KEY FEATURES
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-4 rounded-xl bg-card/25 border border-border/20 flex gap-3">
                    <CheckCircle2 className="h-5 w-5 text-emerald-400 shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-sm font-bold text-foreground">Real-time Audio Processing</h4>
                      <p className="text-xs text-muted-foreground mt-1 leading-relaxed">Verbal response streams are chunks and analyzed live to detect vocal pacing irregularities.</p>
                    </div>
                  </div>
                  <div className="p-4 rounded-xl bg-card/25 border border-border/20 flex gap-3">
                    <CheckCircle2 className="h-5 w-5 text-emerald-400 shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-sm font-bold text-foreground">Filler Word Frequency Detection</h4>
                      <p className="text-xs text-muted-foreground mt-1 leading-relaxed">{"Highlights repetitive filler phrases ('like', 'basically', 'um') to train cleaner delivery habits."}</p>
                    </div>
                  </div>
                  <div className="p-4 rounded-xl bg-card/25 border border-border/20 flex gap-3">
                    <CheckCircle2 className="h-5 w-5 text-emerald-400 shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-sm font-bold text-foreground">Dynamic Role Adaptation</h4>
                      <p className="text-xs text-muted-foreground mt-1 leading-relaxed">Adapts prompt templates dynamically to suit target seniorities and industries.</p>
                    </div>
                  </div>
                  <div className="p-4 rounded-xl bg-card/25 border border-border/20 flex gap-3">
                    <CheckCircle2 className="h-5 w-5 text-emerald-400 shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-sm font-bold text-foreground">Coherence and Sentiment Analysis</h4>
                      <p className="text-xs text-muted-foreground mt-1 leading-relaxed">Deciphers behavioral confidence values and maps structuring flow (STAR framework).</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Tech Stack */}
              <div className="space-y-4">
                <h3 className="text-sm font-mono font-bold tracking-widest text-primary uppercase">
                  III. TECHNOLOGY STACK
                </h3>
                <div className="flex flex-wrap gap-2.5">
                  {["Next.js 15 (App Router)", "React 19", "Framer Motion", "Tailwind CSS v4", "OpenAI GPT-4o API", "OpenAI Whisper", "WebRTC Streaming", "Lucide React"].map(tech => (
                    <span key={tech} className="px-3.5 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-xs font-mono font-semibold text-primary select-none">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Challenges & Results */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4">
                {/* Technical Challenges */}
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-zinc-200">
                    <Server className="h-4.5 w-4.5 text-secondary" />
                    <h3 className="text-sm font-mono font-bold tracking-wider uppercase">Challenges</h3>
                  </div>
                  <div className="space-y-2 text-xs sm:text-sm text-zinc-300 leading-relaxed list-disc pl-4 flex flex-col gap-1.5">
                    <p>• **Latency Optimizations:** Streamlining the audio payload chunks from client microphone to backend transcription modules to stay below the critical &lt;1.5s threshold.</p>
                    <p>• **Audio Telemetry Visualizer:** Rendering high-fidelity, web-performance optimized waveform graphs (60 FPS) synchronized with live local input streams.</p>
                  </div>
                </div>

                {/* Measurable Results */}
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-zinc-200">
                    <Trophy className="h-4.5 w-4.5 text-yellow-500 animate-bounce" />
                    <h3 className="text-sm font-mono font-bold tracking-wider uppercase">Results & Impacts</h3>
                  </div>
                  <div className="space-y-2 text-xs sm:text-sm text-zinc-300 leading-relaxed list-disc pl-4 flex flex-col gap-1.5">
                    <p>• **Communication Boost:** Users practiced and reduced filler word frequency counts by 34% within three continuous simulator sessions.</p>
                    <p>• **Production Readiness:** Safely scaled serverless voice activity endpoints to handle 5k+ completed mock interviews without downtime.</p>
                  </div>
                </div>
              </div>

            </div>

            {/* Footer Buttons */}
            <div className="p-5 border-t border-border/20 bg-black/50 relative z-10 flex items-center justify-end gap-3.5">
              <a
                href="https://github.com/Uzaif7767/mockmate-ai"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-border/20 hover:border-border/60 hover:bg-muted/30 px-4 py-2 rounded-xl text-xs font-mono text-zinc-400 hover:text-foreground transition-all duration-300"
              >
                <Github className="h-4 w-4" />
                <span>Repository</span>
              </a>
              <a
                href="https://mockmate-ai-ten.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-4.5 py-2 rounded-xl text-xs font-mono font-bold hover:shadow-[0_0_15px_rgba(99,102,241,0.4)] transition-all duration-300"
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
