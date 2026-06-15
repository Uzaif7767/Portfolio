"use client";

import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence, useMotionValue, useMotionTemplate } from "framer-motion";
import { Mail, Github, Linkedin, MapPin, FileText, Send, Check, Loader2, ShieldAlert } from "lucide-react";
import SpotlightCard from "@/components/ui/SpotlightCard";
import SectionHeading from "@/components/ui/SectionHeading";
import MagneticButton from "@/components/ui/MagneticButton";
import { contactChannels } from "@/data/contact";

// SocialCard helper component with premium spotlight & lift hover effects
interface SocialCardProps {
  href: string;
  icon: React.ReactNode;
  title: string;
  value: string;
  isExternal?: boolean;
}

function SocialCard({ href, icon, title, value, isExternal = true }: SocialCardProps) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const handleMouseMove = (event: React.MouseEvent<HTMLAnchorElement>) => {
    const { left, top } = event.currentTarget.getBoundingClientRect();
    mouseX.set(event.clientX - left);
    mouseY.set(event.clientY - top);
  };

  return (
    <a
      href={href}
      target={isExternal ? "_blank" : undefined}
      rel={isExternal ? "noopener noreferrer" : undefined}
      onMouseMove={handleMouseMove}
      className="relative group block rounded-2xl border border-border/30 bg-card/10 backdrop-blur-md p-5 transition-all duration-300 hover:border-primary/45 hover:scale-[1.02] hover:-translate-y-1 overflow-hidden select-none active:scale-[0.98] shadow-lg shadow-black/20"
    >
      {/* Premium Spotlight Overlay */}
      <motion.div
        className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 transition duration-300 group-hover:opacity-100"
        style={{
          background: useMotionTemplate`
            radial-gradient(
              180px circle at ${mouseX}px ${mouseY}px,
              rgba(99, 102, 241, 0.12),
              transparent 80%
            )
          `,
        }}
      />
      <div className="flex items-center gap-3.5 relative z-10">
        <div className="bg-primary/10 text-primary p-2.5 rounded-xl border border-primary/20 group-hover:bg-primary/25 group-hover:scale-105 transition-all duration-300 shadow-[0_0_10px_rgba(99,102,241,0.05)]">
          {icon}
        </div>
        <div className="space-y-0.5 text-left min-w-0">
          <span className="text-[9px] font-mono text-zinc-500 uppercase block tracking-widest">{title}</span>
          <span className="text-xs font-bold text-zinc-200 group-hover:text-primary transition-colors duration-300 block truncate">{value}</span>
        </div>
      </div>
    </a>
  );
}

// Stagger variant animations
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 15 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }
  }
};

interface Toast {
  id: string;
  message: string;
  type: "success" | "error";
}

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    projectType: "",
    message: ""
  });
  
  // Honeypot spam trap
  const [honeypot, setHoneypot] = useState("");
  
  const [focusedField, setFocusedField] = useState<string | null>(null);
  const [touchedFields, setTouchedFields] = useState({
    name: false,
    email: false,
    projectType: false,
    message: false
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [toasts, setToasts] = useState<Toast[]>([]);

  const nameInputRef = useRef<HTMLInputElement>(null);

  const handleStartConversation = () => {
    nameInputRef.current?.focus({ preventScroll: true });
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

  const addToast = (message: string, type: "success" | "error") => {
    const id = Math.random().toString(36).substring(2, 9);
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 5000);
  };

  const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
  const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
  const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

  const isEnvConfigured = !!(serviceId && templateId && publicKey);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Mark all fields as touched to trigger validation states in UI
    setTouchedFields({ name: true, email: true, projectType: true, message: true });

    // Honeypot bot detection
    if (honeypot.trim() !== "") {
      console.warn("[SPAM TRIGGERED] Honeypot field filled.");
      setIsSubmitting(true);
      
      // Log fake inputs for tracking
      console.log("Form Data:", formData);
      const fakeResponse = { status: 200, text: "OK (Spam Trapped)" };
      console.log("EmailJS Response:", fakeResponse);

      await new Promise((resolve) => setTimeout(resolve, 1500));
      setIsSubmitting(false);
      setIsSubmitted(true);
      addToast("Signal transmitted successfully (honeypot).", "success");
      setFormData({ name: "", email: "", projectType: "", message: "" });
      setTouchedFields({ name: false, email: false, projectType: false, message: false });
      return;
    }

    // Front-end Form Validations
    const isNameValid = !!formData.name.trim();
    const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email);
    const isProjectTypeValid = !!formData.projectType;
    const isMessageValid = formData.message.trim().length >= 10;

    if (!isNameValid || !isEmailValid || !isProjectTypeValid || !isMessageValid) {
      addToast("Form validation failed. Please check required fields.", "error");
      return;
    }

    // Rate Limiting (60 seconds cooldown)
    const lastSubmit = localStorage.getItem("portfolio_contact_last_submit");
    if (lastSubmit) {
      const timePassed = Date.now() - parseInt(lastSubmit, 10);
      const cooldown = 60000;
      if (timePassed < cooldown) {
        const secondsRemaining = Math.ceil((cooldown - timePassed) / 1000);
        const limitError = `Rate limit active. Please wait ${secondsRemaining}s before sending another signal.`;
        addToast(limitError, "error");
        return;
      }
    }

    setIsSubmitting(true);

    // Print Form Data as required
    console.log("Form Data:", formData);

    // Verify all environment variables are available
    if (!isEnvConfigured) {
      const missingVars = [];
      if (!serviceId) missingVars.push("NEXT_PUBLIC_EMAILJS_SERVICE_ID");
      if (!templateId) missingVars.push("NEXT_PUBLIC_EMAILJS_TEMPLATE_ID");
      if (!publicKey) missingVars.push("NEXT_PUBLIC_EMAILJS_PUBLIC_KEY");
      
      console.warn("EmailJS configuration check: Environment variables missing:", missingVars.join(", "));
      addToast("Failed to transmit message. Please try again later.", "error");
      setIsSubmitting(false);
      return;
    }

    try {
      // Functional API call to EmailJS REST API
      const response = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          service_id: serviceId,
          template_id: templateId,
          user_id: publicKey,
          template_params: {
            from_name: formData.name,
            from_email: formData.email,
            project_type: formData.projectType,
            message: formData.message,
            to_email: "uzaifsid83@gmail.com"
          }
        })
      });

      // Print EmailJS Response
      console.log("EmailJS Response:", response);

      if (!response.ok) {
        const errText = await response.text();
        throw new Error(errText || `Gateway response status: ${response.status}`);
      }

      setIsSubmitted(true);
      addToast("Signal transmitted successfully. Email sent!", "success");
      setFormData({ name: "", email: "", projectType: "", message: "" });
      setTouchedFields({ name: false, email: false, projectType: false, message: false });
      localStorage.setItem("portfolio_contact_last_submit", Date.now().toString());
      
      // Auto close success overlay after 5 seconds
      setTimeout(() => {
        setIsSubmitted(false);
      }, 5000);

    } catch (err) {
      const error = err instanceof Error ? err : new Error(String(err));
      console.error("EmailJS Error:", error);
      addToast("Failed to transmit message. Please try again later.", "error");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Generate 15 floating particles
  const [backgroundParticles, setBackgroundParticles] = useState<{
    id: number;
    x: number;
    y: number;
    size: number;
    duration: number;
    delay: number;
  }[]>([]);

  useEffect(() => {
    setBackgroundParticles(
      Array.from({ length: 15 }).map((_, i) => ({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: Math.random() * 2 + 1,
        duration: Math.random() * 8 + 8,
        delay: Math.random() * 2
      }))
    );
  }, []);

  return (
    <section 
      id="contact" 
      className="py-24 border-t border-border/40 relative overflow-hidden"
    >
      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes shine {
          100% {
            left: 125%;
          }
        }
        .animate-shine {
          position: absolute;
          top: 0;
          left: -75%;
          width: 50%;
          height: 100%;
          background: linear-gradient(
            to right,
            rgba(255, 255, 255, 0) 0%,
            rgba(255, 255, 255, 0.25) 50%,
            rgba(255, 255, 255, 0) 100%
          );
          transform: skewX(-25deg);
          transition: none;
        }
        .group-hover-shine:hover .animate-shine {
          animation: shine 0.85s ease-in-out;
        }
      `}} />

      {/* Background blueprint grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(99,102,241,0.012)_1px,transparent_1px),linear-gradient(to_bottom,rgba(99,102,241,0.012)_1px,transparent_1px)] bg-[size:45px_45px] pointer-events-none -z-10" />

      {/* Floating Background Particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none -z-10 select-none">
        {backgroundParticles.map((p) => (
          <motion.div
            key={p.id}
            className="absolute rounded-full bg-primary/15"
            style={{
              left: `${p.x}%`,
              top: `${p.y}%`,
              width: p.size,
              height: p.size,
            }}
            animate={{
              y: [-15, 15],
              x: [-10, 10],
              opacity: [0.1, 0.35, 0.1]
            }}
            transition={{
              duration: p.duration,
              delay: p.delay,
              repeat: Infinity,
              repeatType: "reverse",
              ease: "easeInOut"
            }}
          />
        ))}
      </div>

      {/* Background Motion Layer: Drifting radial glow spheres (Connected to Hero atmosphere) */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none -z-20">
        {/* Purple Orb (#7C3AED) */}
        <motion.div
          animate={{
            x: ["-10%", "10%", "-5%", "-10%"],
            y: ["-15%", "5%", "15%", "-15%"],
            scale: [1, 1.18, 0.9, 1],
          }}
          transition={{
            duration: 22,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -top-32 -left-32 w-[450px] h-[450px] rounded-full bg-[#7C3AED]/12 blur-[120px]"
        />

        {/* Indigo Orb (#4F46E5) */}
        <motion.div
          animate={{
            x: ["10%", "-10%", "5%", "10%"],
            y: ["15%", "-5%", "-15%", "15%"],
            scale: [1, 0.92, 1.15, 1],
          }}
          transition={{
            duration: 26,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -bottom-32 -right-32 w-[450px] h-[450px] rounded-full bg-[#4F46E5]/14 blur-[120px]"
        />

        {/* Blue Orb (#2563EB) */}
        <motion.div
          animate={{
            x: ["5%", "-5%", "10%", "5%"],
            y: ["-10%", "10%", "-5%", "-10%"],
            scale: [0.95, 1.1, 0.95, 0.95],
          }}
          transition={{
            duration: 24,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2,
          }}
          className="absolute top-1/3 left-[15%] w-[400px] h-[400px] rounded-full bg-[#2563EB]/10 blur-[110px]"
        />
      </div>

      {/* Heading Spotlight Overlay (Radial spotlight behind "LET'S BUILD SOMETHING AMAZING") */}
      <div className="absolute top-12 left-1/2 -translate-x-1/2 w-[600px] h-[250px] bg-gradient-to-b from-[#4f46e5]/12 to-transparent blur-[80px] pointer-events-none -z-10" />

      {/* Ambient Section Glow / Light Bloom */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(99,102,241,0.06),transparent_70%)] pointer-events-none -z-15" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        
        {/* Section Header */}
        <SectionHeading
          tag="Get In Touch"
          tagIcon={<Mail className="h-3.5 w-3.5 animate-pulse" />}
          title="Let's Build Something Amazing"
          subtitle="Open to frontend engineering opportunities, collaborations, and ambitious product ideas."
        />

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start max-w-6xl mx-auto"
        >
          
          {/* LEFT COLUMN (5/12 width) */}
          <motion.div variants={itemVariants} className="lg:col-span-5 space-y-8">
            
            {/* Copywriting & Status */}
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-mono font-bold select-none shadow-[0_0_12px_rgba(16,185,129,0.08)]">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                {"Seeking Frontend Developer Roles"}
              </div>
              
              <h3 className="font-display text-2xl font-bold text-foreground leading-tight text-left">
                {"Have an idea or a position? Let's make it a reality."}
              </h3>
              
              <p className="font-sans text-sm text-zinc-400 leading-relaxed text-left font-light select-text">
                {"I focus on crafting modern, high-performance web applications with clean architecture and pixel-perfect responsiveness. I'm always open to discussing new opportunities, consulting, or general frontend engineering roles."}
              </p>

              <div className="text-left">
                <MagneticButton>
                  <a 
                    href="/resume.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={handleResumeClick}
                    className="inline-flex items-center gap-2.5 px-5.5 py-3 rounded-xl bg-muted text-foreground hover:bg-primary/20 hover:text-primary border border-border/45 hover:border-primary/25 transition-all duration-300 font-mono text-xs font-bold shadow-md cursor-pointer select-none active:scale-[0.97] hover:shadow-[0_0_15px_rgba(99,102,241,0.08)]"
                  >
                    <FileText className="h-4 w-4" />
                    {"Download Resume"}
                  </a>
                </MagneticButton>
              </div>
            </div>

            {/* Direct Communication Channels */}
            <div className="space-y-4">
              <h4 className="text-[9.5px] font-mono font-bold text-zinc-500 uppercase tracking-widest text-left select-none">{"Direct Channels"}</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {contactChannels.map((channel) => {
                  let icon = <Mail className="h-4.5 w-4.5" />;
                  if (channel.label === "GitHub") icon = <Github className="h-4.5 w-4.5" />;
                  if (channel.label === "LinkedIn") icon = <Linkedin className="h-4.5 w-4.5" />;
                  if (channel.label === "Location") icon = <MapPin className="h-4.5 w-4.5" />;

                  return (
                    <SocialCard 
                      key={channel.label}
                      href={channel.href}
                      icon={icon}
                      title={channel.label}
                      value={channel.value}
                      isExternal={channel.isExternal}
                    />
                  );
                })}
              </div>
            </div>

          </motion.div>

          {/* RIGHT COLUMN (7/12 width) - Contact Form */}
          <motion.div variants={itemVariants} className="lg:col-span-7">
            <SpotlightCard className="shadow-2xl border border-border/25 relative p-6 sm:p-8 bg-[#070710]/50 backdrop-blur-xl rounded-3xl overflow-hidden min-h-[460px]">
              
              <div className="absolute top-0 right-0 p-4 font-mono text-[9px] text-zinc-500 select-none">
                {"contact_form // main"}
              </div>

              {/* Checkbox animated success overlays */}
              <AnimatePresence>
                {isSubmitted && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 bg-[#04040a]/95 backdrop-blur-md z-30 flex flex-col items-center justify-center p-6 space-y-4 select-none"
                  >
                    <motion.div
                      initial={{ scale: 0, rotate: -45 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{ type: "spring", stiffness: 200, damping: 15 }}
                      className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shadow-[0_0_25px_rgba(16,185,129,0.2)]"
                    >
                      <Check className="w-8 h-8 stroke-[3]" />
                    </motion.div>
                    <div className="space-y-1.5 text-center max-w-sm">
                      <h4 className="font-display text-lg font-bold text-zinc-100 uppercase tracking-tight">SIGNAL RECEIVED</h4>
                      <p className="font-mono text-[11px] text-zinc-400 leading-relaxed pl-1.5 select-text">
                        Your message has been securely routed directly to <span className="text-primary font-bold">uzaifsid83@gmail.com</span>. I will review telemetry logs and get back to you shortly.
                      </p>
                    </div>
                    
                    <button
                      onClick={() => setIsSubmitted(false)}
                      className="px-4 py-2 bg-zinc-900 border border-border/20 hover:border-primary/30 rounded-xl font-mono text-[10px] text-zinc-400 hover:text-primary transition-all duration-300 cursor-pointer"
                    >
                      SEND ANOTHER SIGNAL
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>

              <form onSubmit={handleSubmit} className="space-y-6">
                

                {/* Honeypot Spam Trap (Visually hidden) */}
                <input
                  type="text"
                  name="bot_field"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                  className="hidden"
                  tabIndex={-1}
                  autoComplete="off"
                />

                {/* Name field */}
                <div className="space-y-1.5 text-left">
                  <div className={`relative rounded-xl border focus-within:ring-1 transition-all duration-300 ${
                    touchedFields.name && !formData.name.trim()
                      ? "border-rose-500/50 focus-within:border-rose-500 focus-within:ring-rose-500/15"
                      : focusedField === "name"
                      ? "border-primary/50 ring-primary/15 shadow-[0_0_12px_rgba(99,102,241,0.08)] bg-white/[0.03] backdrop-blur-md"
                      : "border-white/10 ring-transparent bg-white/[0.01] backdrop-blur-sm hover:border-white/25"
                  }`}>
                    <input
                      ref={nameInputRef}
                      type="text"
                      value={formData.name}
                      onFocus={() => setFocusedField("name")}
                      onBlur={() => {
                        setFocusedField(null);
                        setTouchedFields(prev => ({ ...prev, name: true }));
                      }}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-transparent pt-6 pb-2 px-4 text-sm text-foreground outline-none border-none focus:ring-0 transition-colors duration-300"
                      placeholder=""
                      disabled={isSubmitting || isSubmitted}
                    />
                    <label className={`absolute left-4 transition-all duration-200 pointer-events-none select-none ${
                      focusedField === "name" || formData.name !== ""
                        ? "top-1.5 text-[9.5px] text-primary font-mono font-bold tracking-wider"
                        : "top-1/2 -translate-y-1/2 text-sm text-muted-foreground"
                    }`}>
                      {"Your Name"}
                    </label>
                  </div>
                  {touchedFields.name && !formData.name.trim() && (
                    <p className="text-[10px] font-mono text-rose-400 pl-1">
                      {"* Name is required to initialize connection."}
                    </p>
                  )}
                </div>

                {/* Email field */}
                <div className="space-y-1.5 text-left">
                  <div className={`relative rounded-xl border focus-within:ring-1 transition-all duration-300 ${
                    touchedFields.email && (formData.email.trim() === "" || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email))
                      ? "border-rose-500/50 focus-within:border-rose-500 focus-within:ring-rose-500/15"
                      : focusedField === "email"
                      ? "border-primary/50 focus-within:border-primary focus-within:ring-primary/15 shadow-[0_0_12px_rgba(99,102,241,0.08)] bg-white/[0.03] backdrop-blur-md"
                      : "border-white/10 focus-within:border-primary/50 focus-within:ring-primary/15 bg-white/[0.01] backdrop-blur-sm hover:border-white/25"
                  }`}>
                    <input
                      type="email"
                      value={formData.email}
                      onFocus={() => setFocusedField("email")}
                      onBlur={() => {
                        setFocusedField(null);
                        setTouchedFields(prev => ({ ...prev, email: true }));
                      }}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-transparent pt-6 pb-2 px-4 text-sm text-foreground outline-none border-none focus:ring-0 transition-colors duration-300"
                      placeholder=""
                      disabled={isSubmitting || isSubmitted}
                    />
                    <label className={`absolute left-4 transition-all duration-200 pointer-events-none select-none ${
                      focusedField === "email" || formData.email !== ""
                        ? "top-1.5 text-[9.5px] text-primary font-mono font-bold tracking-wider"
                        : "top-1/2 -translate-y-1/2 text-sm text-muted-foreground"
                    }`}>
                      {"Your Email Address"}
                    </label>
                  </div>
                  {touchedFields.email && !formData.email.trim() && (
                    <p className="text-[10px] font-mono text-rose-400 pl-1">
                      {"* Email is required for routing signals."}
                    </p>
                  )}
                  {touchedFields.email && formData.email.trim() !== "" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email) && (
                    <p className="text-[10px] font-mono text-rose-400 pl-1">
                      {"* Please provide a valid email structure."}
                    </p>
                  )}
                </div>

                {/* Project Type selection */}
                <div className="space-y-2.5 text-left select-none">
                  <div className="flex justify-between items-center">
                    <label className="text-[9.5px] font-mono font-bold text-zinc-500 uppercase tracking-widest block">
                      {"Project Type"}
                    </label>
                    {touchedFields.projectType && !formData.projectType && (
                      <p className="text-[10px] font-mono text-rose-400 pr-1">
                        {"* Project type is required."}
                      </p>
                    )}
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    {["Website", "Web App", "UI Design", "Other"].map((type) => (
                      <button
                        key={type}
                        type="button"
                        onClick={() => {
                          setFormData({ ...formData, projectType: type });
                          setTouchedFields(prev => ({ ...prev, projectType: true }));
                        }}
                        className={`px-4 py-2.5 rounded-xl text-xs font-mono border transition-all duration-200 cursor-pointer select-none text-center ${
                          formData.projectType === type
                            ? "bg-primary/15 border-primary text-primary font-bold shadow-md shadow-primary/5"
                            : touchedFields.projectType && !formData.projectType
                            ? "bg-rose-950/10 border-rose-500/20 text-rose-400 hover:bg-rose-950/20"
                            : "bg-black/20 border-border/30 text-muted-foreground hover:bg-muted/40 hover:text-foreground"
                        }`}
                        disabled={isSubmitting || isSubmitted}
                      >
                        {type}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Message field */}
                <div className="space-y-1.5 text-left">
                  <div className={`relative rounded-xl border focus-within:ring-1 transition-all duration-300 ${
                    touchedFields.message && (formData.message.trim() === "" || formData.message.trim().length < 10)
                      ? "border-rose-500/50 focus-within:border-rose-500 focus-within:ring-rose-500/15"
                      : focusedField === "message"
                      ? "border-primary/50 ring-primary/15 shadow-[0_0_12px_rgba(99,102,241,0.08)] bg-white/[0.03] backdrop-blur-md"
                      : "border-white/10 ring-transparent bg-white/[0.01] backdrop-blur-sm hover:border-white/25"
                  }`}>
                    <textarea
                      value={formData.message}
                      onFocus={() => setFocusedField("message")}
                      onBlur={() => {
                        setFocusedField(null);
                        setTouchedFields(prev => ({ ...prev, message: true }));
                      }}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full bg-transparent pt-6 pb-2 px-4 text-sm text-foreground outline-none border-none focus:ring-0 h-32 resize-none transition-colors duration-300"
                      placeholder=""
                      disabled={isSubmitting || isSubmitted}
                    />
                    <label className={`absolute left-4 transition-all duration-200 pointer-events-none select-none ${
                      focusedField === "message" || formData.message !== ""
                        ? "top-1.5 text-[9.5px] text-primary font-mono font-bold tracking-wider"
                        : "top-4 text-sm text-muted-foreground"
                    }`}>
                      {"Tell me about your project..."}
                    </label>
                  </div>
                  {touchedFields.message && !formData.message.trim() && (
                    <p className="text-[10px] font-mono text-rose-400 pl-1">
                      {"* Message details are required."}
                    </p>
                  )}
                  {touchedFields.message && formData.message.trim() !== "" && formData.message.trim().length < 10 && (
                    <p className="text-[10px] font-mono text-rose-400 pl-1">
                      {"* Message must be at least 10 characters."}
                    </p>
                  )}
                </div>

                {/* Submit Button */}
                <MagneticButton className="w-full">
                  <button
                    type="submit"
                    disabled={isSubmitting || isSubmitted}
                    className={`w-full py-3.5 rounded-xl text-xs font-mono font-bold uppercase tracking-wider flex items-center justify-center gap-2 select-none cursor-pointer transition-all duration-300 relative overflow-hidden group/submitbtn group-hover-shine ${
                      isSubmitted 
                        ? "bg-emerald-500 text-white shadow-md shadow-emerald-500/20 hover:bg-emerald-500" 
                        : "bg-primary text-primary-foreground shadow-md shadow-primary/10 hover:bg-primary/95 disabled:opacity-50 disabled:cursor-not-allowed"
                    }`}
                  >
                    <div className="animate-shine" />
                    {isSubmitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin text-current relative z-10" />
                        <span className="relative z-10">Transmitting Signal...</span>
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4 text-current relative z-10" />
                        <span className="relative z-10">Send Message</span>
                      </>
                    )}
                  </button>
                </MagneticButton>
              </form>
            </SpotlightCard>
          </motion.div>
          
        </motion.div>

        {/* BOTTOM BANNER CTA */}
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-28 border-t border-border/30 pt-16 max-w-4xl mx-auto text-center space-y-6"
        >
          <h3 className="font-display text-2xl sm:text-4xl font-extrabold text-foreground tracking-tight uppercase">
            {"Ready to build something exceptional?"}
          </h3>
          <p className="font-sans text-sm text-zinc-400 max-w-lg mx-auto font-light leading-relaxed">
            {"Let's architect high-performance frontends, establish clean user layouts, and write reliable code."}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <MagneticButton>
              <button
                onClick={handleStartConversation}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-primary text-primary-foreground hover:bg-primary/95 font-mono text-xs font-bold uppercase tracking-wider transition-all shadow-lg shadow-primary/10 select-none cursor-pointer active:scale-95 hover:shadow-[0_0_15px_rgba(99,102,241,0.1)]"
              >
                <Send className="h-4 w-4" />
                {"Start a Conversation"}
              </button>
            </MagneticButton>
            <MagneticButton>
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleResumeClick}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-muted text-foreground hover:bg-accent border border-border/45 hover:border-primary/25 font-mono text-xs font-bold uppercase tracking-wider transition-all select-none cursor-pointer active:scale-95 hover:shadow-[0_0_15px_rgba(255,255,255,0.03)]"
              >
                <FileText className="h-4 w-4" />
                {"Download Resume"}
              </a>
            </MagneticButton>
          </div>
        </motion.div>

      </div>

      {/* Floating Toast Notification Container */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3 max-w-sm w-full pointer-events-none">
        <AnimatePresence>
          {toasts.map((toast) => (
            <motion.div
              key={toast.id}
              layout
              initial={{ opacity: 0, y: 50, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.85, transition: { duration: 0.2 } }}
              className={`pointer-events-auto flex items-start gap-3 p-4 rounded-xl border shadow-xl backdrop-blur-md ${
                toast.type === "success"
                  ? "bg-emerald-950/90 border-emerald-500/30 text-emerald-200"
                  : "bg-rose-950/90 border-rose-500/30 text-rose-200"
              }`}
            >
              {toast.type === "success" ? (
                <Check className="h-5 w-5 text-emerald-400 shrink-0 mt-0.5" />
              ) : (
                <ShieldAlert className="h-5 w-5 text-rose-400 shrink-0 mt-0.5" />
              )}
              <div className="flex-1 space-y-1 text-left">
                <p className="text-xs font-mono font-bold uppercase tracking-wider">
                  {toast.type === "success" ? "TRANSMIT_SUCCESS" : "TRANSMIT_ERROR"}
                </p>
                <p className="text-[11px] font-sans leading-relaxed select-text">
                  {toast.message}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setToasts((prev) => prev.filter((t) => t.id !== toast.id))}
                className="text-zinc-500 hover:text-zinc-300 font-mono text-[10px] self-start cursor-pointer hover:scale-110 transition-all ml-1"
              >
                ✕
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

    </section>
  );
}
