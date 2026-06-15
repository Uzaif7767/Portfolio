"use client";

import React, { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform, useMotionTemplate } from "framer-motion";
import { 
  Calendar, Play, Award, Clock, Activity, 
  Settings, User, Compass, Check, 
  Database, Layers, X, Github, ExternalLink,
  Wifi, BarChart2
} from "lucide-react";

// ==========================================
// 1. ANIMATED METRIC WIDGET
// ==========================================
interface AnimatedPrepPilotMetricProps {
  value: string;
  label: string;
  index: number;
}

export function AnimatedPrepPilotMetric({ value, label, index }: AnimatedPrepPilotMetricProps) {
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
    } else if (numericString.endsWith("★")) {
      suffix = "★";
      numericString = numericString.replace("★", "");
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
    <div ref={ref} className="text-left select-none relative group/metric">
      <span className={`text-2xl sm:text-3xl font-extrabold tracking-tight block transition-colors duration-300 ${
        index === 0 ? "text-foreground group-hover/metric:text-primary" : index === 1 ? "text-primary group-hover/metric:text-primary/80" : "text-secondary group-hover/metric:text-secondary/80"
      }`}>
        {displayValue}
      </span>
      <span className="text-[10px] text-muted-foreground uppercase tracking-wider font-semibold block mt-1">
        {label}
      </span>
      <div className="h-[2px] w-12 bg-border/30 rounded-full mt-2 overflow-hidden">
        <motion.div 
          className={`h-full ${index === 0 ? "bg-primary" : index === 1 ? "bg-primary" : "bg-secondary"}`}
          initial={{ width: "0%" }}
          animate={hasAnimated ? { width: "100%" } : { width: "0%" }}
          transition={{ duration: 1.5, ease: "easeOut", delay: index * 0.2 }}
        />
      </div>
    </div>
  );
}

// ==========================================
// 2. LIVE COUNTDOWN COMPONENT
// ==========================================
function LiveCountdownTimer() {
  const [secondsLeft, setSecondsLeft] = useState(5072); // 01h 24m 32s

  useEffect(() => {
    const timer = setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 5072));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (totalSeconds: number) => {
    const h = Math.floor(totalSeconds / 3600);
    const m = Math.floor((totalSeconds % 3600) / 60);
    const s = totalSeconds % 60;
    const pad = (num: number) => String(num).padStart(2, "0");
    return {
      hours: pad(h),
      minutes: pad(m),
      seconds: pad(s)
    };
  };

  const time = formatTime(secondsLeft);

  return (
    <div className="flex flex-col text-left font-mono bg-black/40 border border-border/10 rounded-xl px-3 py-1.5 min-w-[140px] relative overflow-hidden select-none">
      <span className="text-[7.5px] text-zinc-500 uppercase tracking-widest block mb-0.5">Next Interview</span>
      <div className="flex items-center gap-1 text-[11px] font-bold text-primary">
        <motion.span 
          key={`hours-${time.hours}`}
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-foreground"
        >
          {time.hours}
        </motion.span>
        <span className="text-zinc-500 animate-pulse">:</span>
        <motion.span 
          key={`minutes-${time.minutes}`}
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-foreground"
        >
          {time.minutes}
        </motion.span>
        <span className="text-zinc-500 animate-pulse">:</span>
        <motion.span 
          key={`seconds-${time.seconds}`}
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-secondary"
        >
          {time.seconds}
        </motion.span>
      </div>
    </div>
  );
}

// ==========================================
// 3. LIVE INTERACTIVE DASHBOARD PANEL
// ==========================================
// Dynamic Activity Feed circular queue sequence
const INITIAL_ACTIVITIES = [
  { id: 1, text: "Interview Scheduled: David C. (Senior Frontend)", time: "Just now", type: "scheduled" },
  { id: 2, text: "Feedback Generated: Coherence index 92%", time: "2m ago", type: "feedback" },
  { id: 3, text: "Profile Verified: Skillset DB update", time: "12m ago", type: "update" },
  { id: 4, text: "Session Completed: WebRTC Audio latency", time: "18m ago", type: "complete" },
];

const ACTIVITY_POOL = [
  { text: "System Architecture session booked", type: "scheduled" },
  { text: "Feedback ready for Design Patterns Prep", type: "feedback" },
  { text: "Interviewer Match found: Netflix Eng", type: "update" },
  { text: "Live Video Interview started", type: "complete" },
  { text: "Supabase DB configurations verified", type: "update" },
  { text: "Interview Scheduled: Sarah Jenkins (Lead Dev)", type: "scheduled" },
];

export function InteractivePrepPilotPanel() {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  // Mouse Tracking for Spotlight and Specular highlight
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // 3D Tilt spring variables
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springConfig = { damping: 25, stiffness: 200, mass: 0.5 };
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [8, -8]), springConfig);
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-8, 8]), springConfig);

  // Parallax elements translations
  const parallaxX = useTransform(x, [-0.5, 0.5], [-10, 10]);
  const parallaxY = useTransform(y, [-0.5, 0.5], [-10, 10]);

  const deepParallaxX = useTransform(x, [-0.5, 0.5], [-20, 20]);
  const deepParallaxY = useTransform(y, [-0.5, 0.5], [-20, 20]);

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

  // State-driven waveforms for Video feed preview
  const [waveHeights, setWaveHeights] = useState<number[]>(new Array(12).fill(20));
  useEffect(() => {
    const waveTicker = setInterval(() => {
      setWaveHeights(prev =>
        prev.map(() => Math.floor(Math.random() * 60) + 10)
      );
    }, 120);
    return () => clearInterval(waveTicker);
  }, []);

  // Calendar configuration (interactive slots)
  const [selectedDay, setSelectedDay] = useState<number | null>(14);
  const CALENDAR_SLOTS = [
    { day: 1, active: false, label: "" },
    { day: 2, active: false, label: "" },
    { day: 3, active: false, label: "" },
    { day: 4, active: false, label: "" },
    { day: 5, active: false, label: "" },
    { day: 6, active: false, label: "" },
    { day: 7, active: false, label: "" },
    { day: 8, active: false, label: "" },
    { day: 9, active: false, label: "" },
    { day: 10, active: true, label: "Netflix mock prep" },
    { day: 11, active: false, label: "" },
    { day: 12, active: false, label: "" },
    { day: 13, active: false, label: "" },
    { day: 14, active: true, label: "Meta Interview Live" },
    { day: 15, active: false, label: "" },
    { day: 16, active: false, label: "" },
    { day: 17, active: false, label: "" },
    { day: 18, active: true, label: "Stripe Feedback Session" },
    { day: 19, active: false, label: "" },
    { day: 20, active: false, label: "" },
    { day: 21, active: false, label: "" },
    { day: 22, active: false, label: "" },
    { day: 23, active: false, label: "" },
    { day: 24, active: true, label: "Zoom Mock session" },
    { day: 25, active: false, label: "" },
    { day: 26, active: false, label: "" },
    { day: 27, active: false, label: "" },
    { day: 28, active: false, label: "" },
  ];



  const [activities, setActivities] = useState(INITIAL_ACTIVITIES);

  useEffect(() => {
    let idCounter = 5;
    const interval = setInterval(() => {
      const nextActivity = ACTIVITY_POOL[Math.floor(Math.random() * ACTIVITY_POOL.length)];
      setActivities((prev) => {
        const newItem = {
          id: idCounter++,
          text: nextActivity.text,
          time: "Just now",
          type: nextActivity.type,
        };
        // Keep only last 4 items
        return [newItem, ...prev.slice(0, 3)].map((item, idx) => {
          if (idx > 0) {
            return {
              ...item,
              time: idx === 1 ? "1m ago" : idx === 2 ? "6m ago" : "15m ago"
            };
          }
          return item;
        });
      });
    }, 6000);

    return () => clearInterval(interval);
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
        className={`w-full flex flex-col p-6 rounded-3xl border border-border/30 bg-[#06060f]/65 backdrop-blur-xl relative transition-all duration-300 select-none overflow-hidden ${
          isHovered ? "shadow-[0_25px_60px_-15px_rgba(99,102,241,0.25)] -translate-y-2 border-primary/35" : "shadow-2xl border-border/20"
        }`}
      >
        {/* Glow circles */}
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

        {/* Shine Sweep */}
        <motion.div
          className="absolute inset-y-0 w-36 bg-gradient-to-r from-transparent via-white/[0.05] to-transparent -skew-x-12 pointer-events-none z-10"
          initial={{ left: "-60%" }}
          animate={{ left: "160%" }}
          transition={{
            repeat: Infinity,
            repeatType: "loop",
            duration: 4.5,
            ease: "easeInOut",
            repeatDelay: 4.5
          }}
        />

        {/* Spotlights */}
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
          <div className="flex gap-1.5">
            <div className="h-2.5 w-2.5 rounded-full bg-[#ff5f56]" />
            <div className="h-2.5 w-2.5 rounded-full bg-[#ffbd2e]" />
            <div className="h-2.5 w-2.5 rounded-full bg-[#27c93f]" />
          </div>

          <div className="flex items-center gap-1.5 bg-primary/5 px-2.5 py-0.5 rounded-full border border-primary/15 text-[8.5px] font-mono text-primary uppercase tracking-widest font-bold">
            <span className="relative flex h-1.5 w-1.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500" />
            </span>
            <span>SYSTEM ACTIVE // LIVE ●</span>
          </div>

          <Settings className={`h-3.5 w-3.5 ${isHovered ? "text-primary animate-spin-slow" : "text-zinc-500"}`} />
        </div>

        {/* Main Interface Layout grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 relative z-10 text-left">
          
          {/* LEFT SIDE COLUMN (Interactive Camera feed + Candidate Progress) */}
          <div className="md:col-span-7 space-y-4">
            
            {/* Live Video Preview Widget */}
            <motion.div 
              style={{ x: parallaxX, y: parallaxY, transformStyle: "preserve-3d" }}
              className="rounded-2xl border border-border/20 bg-black/60 p-4 aspect-[4/3] flex flex-col justify-between relative overflow-hidden group/video bg-radial-gradient shadow-inner"
            >
              {/* Glass sweep layer inside camera */}
              <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/[0.02] to-transparent pointer-events-none" />
              
              {/* Header inside video feed */}
              <div className="flex justify-between items-center relative z-10 w-full">
                <div className="flex items-center gap-1.5 bg-black/50 backdrop-blur-md px-2 py-0.5 rounded-lg border border-border/10 text-[8.5px] font-mono select-none">
                  <Wifi className="h-3 w-3 text-emerald-400 animate-pulse" />
                  <span className="text-zinc-300 font-semibold uppercase tracking-wider">Stream Connection</span>
                  <span className="text-emerald-400 ml-1">99.8%</span>
                </div>
                
                {/* Live stream badge */}
                <div className="flex items-center gap-1 bg-red-500/15 border border-red-500/20 px-2 py-0.5 rounded-lg text-[8px] font-mono text-red-400 uppercase tracking-widest font-bold">
                  <span className="h-1.5 w-1.5 rounded-full bg-red-500 animate-ping" />
                  <span>VIDEO INTERVIEW LIVE</span>
                </div>
              </div>

              {/* Speaker center overlay (Avatar simulation with voice waves) */}
              <div className="flex flex-col items-center justify-center my-auto relative z-10">
                <div className="h-16 w-16 rounded-full border border-primary/30 bg-[#0e0c24]/80 flex items-center justify-center text-primary shadow-lg shadow-primary/20 relative group-hover/video:scale-105 transition-transform duration-300">
                  <User className="h-7 w-7 text-primary animate-pulse" />
                  
                  {/* Expanding voice ripple animation */}
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <motion.div
                      className="absolute h-16 w-16 rounded-full border border-primary/20 bg-primary/5"
                      animate={{ scale: [1, 1.35, 1.7], opacity: [0.6, 0.3, 0] }}
                      transition={{ repeat: Infinity, duration: 2.2, ease: "easeOut" }}
                    />
                    <motion.div
                      className="absolute h-16 w-16 rounded-full border border-primary/30 bg-primary/10"
                      animate={{ scale: [1, 1.2, 1.4], opacity: [0.7, 0.2, 0] }}
                      transition={{ repeat: Infinity, duration: 2.2, ease: "easeOut", delay: 0.7 }}
                    />
                  </div>
                </div>
                
                <span className="mt-2 text-[9.5px] font-mono text-zinc-300 font-semibold tracking-wider select-none bg-black/45 border border-border/10 px-2.5 py-0.5 rounded-full">
                  Candidate: Marcus Sterling
                </span>
              </div>

              {/* Bottom bar overlay with voice activity waveform */}
              <div className="flex items-center justify-between border-t border-border/10 pt-2 relative z-10 w-full">
                <div className="flex items-end gap-[2px] h-6 select-none max-w-[120px]">
                  {waveHeights.map((h, i) => (
                    <motion.div
                      key={i}
                      className="w-[2.5px] rounded-full"
                      animate={{ height: `${h}%` }}
                      transition={{ type: "spring", damping: 10, stiffness: 200 }}
                      style={{
                        backgroundColor: i % 2 === 0 ? "var(--color-primary)" : "var(--color-secondary)",
                        minHeight: "2px"
                      }}
                    />
                  ))}
                </div>
                
                <div className="text-[8px] font-mono text-zinc-500 uppercase tracking-widest flex items-center gap-1 select-none">
                  <Play className="h-2 w-2 text-primary" />
                  <span>VoIP Stream Adaptive // 60 FPS</span>
                </div>
              </div>

            </motion.div>

            {/* Candidate Progress Widget */}
            <motion.div 
              style={{ x: parallaxX, y: parallaxY }}
              className="rounded-2xl border border-border/20 bg-black/60 p-4 flex flex-col gap-3.5 relative overflow-hidden"
            >
              <div className="flex items-center justify-between border-b border-border/15 pb-2">
                <div className="flex items-center gap-1.5 font-mono text-[9px] text-zinc-400">
                  <BarChart2 className="h-3.5 w-3.5 text-primary" />
                  <span>PREPARATION READINESS INDEX</span>
                </div>
                <span className="text-[9.5px] font-bold font-mono text-primary bg-primary/15 px-2 py-0.5 rounded border border-primary/20">
                  88% SUCCESS RATE
                </span>
              </div>

              <div className="grid grid-cols-3 gap-3 text-left">
                <div className="p-2 rounded-xl bg-black/35 border border-border/10 font-mono text-[9px]">
                  <span className="text-zinc-500 block">Syllabus</span>
                  <span className="text-zinc-200 font-bold block text-xs mt-0.5">14 / 16 Done</span>
                </div>
                <div className="p-2 rounded-xl bg-black/35 border border-border/10 font-mono text-[9px]">
                  <span className="text-zinc-500 block">Mock Score</span>
                  <span className="text-emerald-400 font-bold block text-xs mt-0.5">A+ (Optimal)</span>
                </div>
                <div className="p-2 rounded-xl bg-black/35 border border-border/10 font-mono text-[9px]">
                  <span className="text-zinc-500 block">Avg Latency</span>
                  <span className="text-secondary font-bold block text-xs mt-0.5">1.2 seconds</span>
                </div>
              </div>

              {/* Progress visual bar */}
              <div className="space-y-1">
                <div className="flex justify-between text-[8px] font-mono text-zinc-500 uppercase">
                  <span>General Readiness Score</span>
                  <span>88% completed</span>
                </div>
                <div className="h-1.5 bg-border/25 rounded-full overflow-hidden relative">
                  <motion.div 
                    className="h-full bg-gradient-to-r from-primary to-secondary rounded-full" 
                    initial={{ width: "0%" }}
                    animate={{ width: "88%" }}
                    transition={{ duration: 1.8, ease: "easeOut" }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full animate-[shimmer_2s_infinite]" />
                </div>
              </div>

            </motion.div>
            
          </div>

          {/* RIGHT SIDE COLUMN (Upcoming CountDown + Interactive Calendar + Real-time Activity Feed) */}
          <div className="md:col-span-5 space-y-4">
            
            {/* Top row controls inside Showcase */}
            <div className="flex justify-between items-center gap-3">
              <LiveCountdownTimer />
              
              <div className="flex-1 rounded-xl bg-black/40 border border-border/10 p-2.5 text-left font-mono select-none">
                <div className="text-[7px] text-zinc-500 uppercase tracking-widest mb-0.5">Live Connection node</div>
                <div className="text-[9px] text-zinc-300 font-semibold flex items-center gap-1.5">
                  <Database className="h-3 w-3 text-secondary animate-pulse" />
                  <span>supabase-us-east-1</span>
                </div>
              </div>
            </div>

            {/* Interactive Calendar widget */}
            <motion.div 
              style={{ x: parallaxX, y: parallaxY }}
              className="rounded-2xl border border-border/20 bg-black/60 p-4 space-y-2 relative overflow-hidden"
            >
              <div className="flex items-center justify-between border-b border-border/15 pb-2">
                <div className="flex items-center gap-1.5 font-mono text-[9px] text-zinc-400">
                  <Calendar className="h-3.5 w-3.5 text-secondary" />
                  <span>INTERVIEW PREP CALENDAR</span>
                </div>
                
                <span className="text-[8px] font-mono text-zinc-500 uppercase tracking-widest font-semibold select-none">
                  June 2026
                </span>
              </div>

              {/* Interactive slot details display */}
              <div className="min-h-[22px] bg-black/40 border border-border/10 rounded-lg p-1.5 text-[8.5px] font-mono flex items-center justify-between text-left">
                {selectedDay ? (
                  <>
                    <span className="text-zinc-400 truncate">
                      Day {selectedDay}: {CALENDAR_SLOTS.find(s => s.day === selectedDay)?.label || "No active bookings"}
                    </span>
                    {CALENDAR_SLOTS.find(s => s.day === selectedDay)?.active && (
                      <span className="h-1.5 w-1.5 rounded-full bg-secondary animate-ping" />
                    )}
                  </>
                ) : (
                  <span className="text-zinc-600 italic">Select an highlighted slot to view events...</span>
                )}
              </div>

              {/* Grid month map */}
              <div className="grid grid-cols-7 gap-1 font-mono text-[9px]">
                {["M", "T", "W", "T", "F", "S", "S"].map((d, i) => (
                  <div key={i} className="text-zinc-600 font-semibold text-center py-0.5 select-none">
                    {d}
                  </div>
                ))}
                
                {CALENDAR_SLOTS.map((slot, idx) => {
                  const isSelected = selectedDay === slot.day;
                  return (
                    <button
                      key={idx}
                      onClick={() => setSelectedDay(slot.day)}
                      className={`relative aspect-square rounded-md border flex items-center justify-center transition-all cursor-pointer select-none group/slot ${
                        slot.active
                          ? isSelected
                            ? "bg-secondary/20 border-secondary text-secondary font-bold shadow-md shadow-secondary/10"
                            : "bg-secondary/5 border-secondary/25 text-secondary hover:bg-secondary/10 hover:border-secondary/50"
                          : isSelected
                            ? "bg-primary/20 border-primary text-foreground font-bold"
                            : "bg-black/20 border-border/10 text-zinc-400 hover:text-zinc-200 hover:border-border/30"
                      }`}
                    >
                      {/* Interactive hover glow dot */}
                      {slot.active && !isSelected && (
                        <span className="absolute top-0.5 right-0.5 h-1 w-1 rounded-full bg-secondary animate-pulse" />
                      )}
                      <span>{slot.day}</span>
                    </button>
                  );
                })}
              </div>
            </motion.div>

            {/* Real-time Activity Feed Widget */}
            <motion.div 
              style={{ x: parallaxX, y: parallaxY }}
              className="rounded-2xl border border-border/20 bg-black/60 p-4 space-y-3 relative overflow-hidden"
            >
              <div className="flex items-center justify-between border-b border-border/15 pb-2">
                <div className="flex items-center gap-1.5 font-mono text-[9px] text-zinc-400">
                  <Activity className="h-3.5 w-3.5 text-primary animate-pulse" />
                  <span>LIVE SYSTEM LOGS // ACTIVELOG</span>
                </div>
                <span className="text-[7.5px] bg-emerald-500/10 text-emerald-400 border border-emerald-500/25 px-2 py-0.5 rounded uppercase tracking-widest font-bold font-mono">
                  streaming
                </span>
              </div>

              {/* Feed container */}
              <div className="flex flex-col gap-2 min-h-[120px] justify-start text-left select-text relative">
                <AnimatePresence initial={false}>
                  {activities.map((act) => {
                    let dotColor = "bg-primary";
                    if (act.type === "feedback") dotColor = "bg-secondary";
                    if (act.type === "complete") dotColor = "bg-emerald-400";
                    if (act.type === "update") dotColor = "bg-zinc-400";

                    return (
                      <motion.div
                        key={act.id}
                        initial={{ opacity: 0, x: -15, y: -5 }}
                        animate={{ opacity: 1, x: 0, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        transition={{ duration: 0.4 }}
                        className="flex items-center justify-between p-2 rounded-xl bg-black/35 border border-border/10 font-mono text-[9px] hover:border-border/20 transition-colors"
                      >
                        <div className="flex items-center gap-2 truncate">
                          <span className={`h-1.5 w-1.5 rounded-full shrink-0 ${dotColor}`} />
                          <span className="text-zinc-300 truncate font-medium">{act.text}</span>
                        </div>
                        <span className="text-zinc-500 text-[8px] shrink-0 ml-2">{act.time}</span>
                      </motion.div>
                    );
                  })}
                </AnimatePresence>
              </div>

            </motion.div>

          </div>

        </div>

        {/* Floating accent elements (For Micro interactions parallax depth) */}
        <motion.div
          style={{ x: deepParallaxX, y: deepParallaxY }}
          className="absolute -top-12 -left-12 h-24 w-24 rounded-full border border-primary/20 bg-primary/5 pointer-events-none select-none -z-20 animate-pulse-slow"
        />
        <motion.div
          style={{ x: deepParallaxX, y: deepParallaxY }}
          className="absolute -bottom-16 -right-16 h-32 w-32 rounded-full border border-secondary/15 bg-secondary/5 pointer-events-none select-none -z-20 animate-[pulse-slow_3.5s_infinite_ease-in-out]"
        />

      </motion.div>
    </div>
  );
}

// ==========================================
// 4. PREMIUM CASE STUDY OVERLAY MODAL
// ==========================================
interface PrepPilotCaseStudyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function PrepPilotCaseStudyModal({ isOpen, onClose }: PrepPilotCaseStudyModalProps) {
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
          {/* Backdrop blur overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/75 backdrop-blur-2xl transition-all duration-300"
          />

          {/* Modal layout container */}
          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: 30 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 30 }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="w-full max-w-4xl bg-[#090916]/95 border border-border/40 rounded-3xl overflow-hidden shadow-2xl relative z-10 text-left max-h-[85vh] flex flex-col"
          >
            {/* Light sweeps and highlights */}
            <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-primary/50 to-transparent pointer-events-none" />
            <div className="absolute -top-40 -left-40 w-96 h-96 bg-primary/10 rounded-full blur-[100px] pointer-events-none" />
            <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-secondary/10 rounded-full blur-[100px] pointer-events-none" />

            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-border/20 bg-black/40 relative z-10">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-xl bg-primary/15 border border-primary/30 flex items-center justify-center">
                  <Compass className="h-5 w-5 text-primary animate-spin-slow" />
                </div>
                <div>
                  <h2 className="text-xl sm:text-2xl font-display font-extrabold text-foreground leading-none">
                    PrepPilot AI
                  </h2>
                  <p className="text-xs text-muted-foreground mt-1 font-mono">Case Study: Intelligent Interview Ecosystem</p>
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
                    PrepPilot AI is a modern interview preparation ecosystem that combines scheduling, live video interviews, interviewer discovery, and interview management into a single intelligent platform. Using low-latency WebRTC streams and database synchronization, it enables fluid mock interview loops with specialized AI profiles.
                  </p>
                </div>
                <div className="p-4 rounded-2xl bg-black/45 border border-border/20 font-mono text-xs space-y-2">
                  <div className="text-[10px] text-zinc-500 uppercase tracking-widest font-bold">Project Telemetry</div>
                  <div className="flex justify-between border-b border-border/10 pb-1">
                    <span className="text-zinc-400">Connection Reliability</span>
                    <span className="text-primary font-bold">99.8%</span>
                  </div>
                  <div className="flex justify-between border-b border-border/10 pb-1">
                    <span className="text-zinc-400">Completed Sessions</span>
                    <span className="text-secondary font-bold">12,000+</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-zinc-400">User Rating</span>
                    <span className="text-emerald-400 font-bold">4.9 ★</span>
                  </div>
                </div>
              </div>

              {/* Problem & Solution Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Problem */}
                <div className="space-y-3 bg-red-500/5 border border-red-500/15 p-5 rounded-2xl">
                  <div className="flex items-center gap-2 text-red-400">
                    <Clock className="h-5 w-5" />
                    <h3 className="text-sm font-mono font-bold tracking-wider uppercase">The Problem</h3>
                  </div>
                  <p className="text-sm text-zinc-300 leading-relaxed">
                    Preparing for live interviews is fragmented: scheduling happens on Calendly, video calls happen on Zoom, feedback is kept in Google Docs, and matching with domain experts remains manual. This lack of integration leads to severe drop-offs and poor prep outcomes.
                  </p>
                </div>

                {/* Solution */}
                <div className="space-y-3 bg-emerald-500/5 border border-emerald-500/15 p-5 rounded-2xl">
                  <div className="flex items-center gap-2 text-emerald-400">
                    <Play className="h-5 w-5" />
                    <h3 className="text-sm font-mono font-bold tracking-wider uppercase">The Solution</h3>
                  </div>
                  <p className="text-sm text-zinc-300 leading-relaxed">
                    We engineered a unified preparation ecosystem. PrepPilot merges calendar booking slots, voice/video WebRTC streams, and candidate telemetry reports into a single, cohesive dashboard. With security rules enforced by Arcjet and low-latency data sync on Supabase, the mock process is entirely automated.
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
                    <Check className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-sm font-bold text-foreground">Integrated Video Rooms</h4>
                      <p className="text-xs text-muted-foreground mt-1 leading-relaxed">Runs low-latency Stream Video rooms with real-time waveform analysis directly inside web screens.</p>
                    </div>
                  </div>
                  <div className="p-4 rounded-xl bg-card/25 border border-border/20 flex gap-3">
                    <Check className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-sm font-bold text-foreground">Interactive Scheduling Calendars</h4>
                      <p className="text-xs text-muted-foreground mt-1 leading-relaxed">Allows recruiters and candidates to reserve slots with double-booking prevention metrics.</p>
                    </div>
                  </div>
                  <div className="p-4 rounded-xl bg-card/25 border border-border/20 flex gap-3">
                    <Check className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-sm font-bold text-foreground">Real-time Telemetry logs</h4>
                      <p className="text-xs text-muted-foreground mt-1 leading-relaxed">Streams background event telemetry tracking connection latency and audio quality packet streams.</p>
                    </div>
                  </div>
                  <div className="p-4 rounded-xl bg-card/25 border border-border/20 flex gap-3">
                    <Check className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-sm font-bold text-foreground">Arcjet Security Layer</h4>
                      <p className="text-xs text-muted-foreground mt-1 leading-relaxed">Defends public-facing endpoints from abuse, bot traffic, and automated room bookings.</p>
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
                  {["Next.js", "TypeScript", "Supabase DB & Auth", "Stream Video SDK", "Tailwind CSS", "ShadCN UI", "Arcjet Security", "Framer Motion"].map(tech => (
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
                    <Layers className="h-4.5 w-4.5 text-secondary animate-pulse" />
                    <h3 className="text-sm font-mono font-bold tracking-wider uppercase">Challenges</h3>
                  </div>
                  <div className="space-y-2 text-xs sm:text-sm text-zinc-300 leading-relaxed list-disc pl-4 flex flex-col gap-1.5">
                    <p>• **Video Sync Latency:** Synchronizing WebRTC video rooms and candidate audio stream packets dynamically over distributed server nodes.</p>
                    <p>• **Dynamic Booking Rules:** Preventing race conditions in scheduling slots without implementing expensive locking database architectures.</p>
                  </div>
                </div>

                {/* Measurable Results */}
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-zinc-200">
                    <Award className="h-4.5 w-4.5 text-yellow-500 animate-bounce" />
                    <h3 className="text-sm font-mono font-bold tracking-wider uppercase">Results & Impacts</h3>
                  </div>
                  <div className="space-y-2 text-xs sm:text-sm text-zinc-300 leading-relaxed list-disc pl-4 flex flex-col gap-1.5">
                    <p>• **Highly Reliable Connection:** Reached an outstanding 99.8% average WebRTC connection uptime with Stream Video integration.</p>
                    <p>• **12k+ Sessions Conducted:** Successfully scaled mock room endpoints to accommodate 12,000+ completed candidate prep runs.</p>
                  </div>
                </div>
              </div>

            </div>

            {/* Footer Buttons */}
            <div className="p-5 border-t border-border/20 bg-black/50 relative z-10 flex items-center justify-end gap-3.5">
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-border/20 hover:border-border/60 hover:bg-muted/30 px-4 py-2 rounded-xl text-xs font-mono text-zinc-400 hover:text-foreground transition-all duration-300"
              >
                <Github className="h-4 w-4" />
                <span>Repository</span>
              </a>
              <a
                href="https://github.com"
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
