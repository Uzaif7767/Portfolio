"use client";

import React, { useState, useRef } from "react";
import { motion, useMotionValue, useMotionTemplate } from "framer-motion";
import { Mail, Github, Linkedin, MapPin, FileText, Send, Check, Loader2 } from "lucide-react";
import SpotlightCard from "@/components/ui/SpotlightCard";
import SectionHeading from "@/components/ui/SectionHeading";
import { contactChannels } from "@/data/contact";

// Local SocialCard helper component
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
      className="relative group block rounded-2xl border border-border/30 bg-card/15 backdrop-blur-md p-5 transition-all duration-300 hover:border-primary/30 hover:scale-[1.03] overflow-hidden select-none active:scale-[0.98]"
    >
      <motion.div
        className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 transition duration-300 group-hover:opacity-100"
        style={{
          background: useMotionTemplate`
            radial-gradient(
              200px circle at ${mouseX}px ${mouseY}px,
              rgba(99, 102, 241, 0.12),
              transparent 80%
            )
          `,
        }}
      />
      <div className="flex items-center gap-3 relative z-10">
        <div className="bg-primary/10 text-primary p-2.5 rounded-xl border border-primary/20 group-hover:bg-primary/20 transition-all duration-300">
          {icon}
        </div>
        <div className="space-y-0.5 text-left min-w-0">
          <span className="text-[10px] font-mono text-zinc-500 uppercase block tracking-wider">{title}</span>
          <span className="text-xs font-semibold text-zinc-200 group-hover:text-primary transition-colors duration-300 block truncate">{value}</span>
        </div>
      </div>
    </a>
  );
}

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    projectType: "",
    message: ""
  });
  const [focusedField, setFocusedField] = useState<string | null>(null);
  const [touchedFields, setTouchedFields] = useState({
    name: false,
    email: false,
    message: false
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const nameInputRef = useRef<HTMLInputElement>(null);

  const handleStartConversation = () => {
    nameInputRef.current?.focus();
    nameInputRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setTouchedFields({ name: true, email: true, message: true });

    const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email);
    if (!formData.name.trim() || !isEmailValid || !formData.message.trim()) {
      return;
    }

    setIsSubmitting(true);
    try {
      // Simulate API submit call duration
      await new Promise(resolve => setTimeout(resolve, 1500));
      setIsSubmitted(true);
      setFormData({ name: "", email: "", projectType: "", message: "" });
      setTouchedFields({ name: false, email: false, message: false });
      setTimeout(() => {
        setIsSubmitted(false);
      }, 4000);
    } catch (err) {
      console.error("Transmit failed:", err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section 
      id="contact" 
      className="py-24 border-t border-border/40 relative overflow-hidden bg-background/40"
    >
      {/* Subtle Grid Layer */}
      <div className="absolute inset-0 grid-bg pointer-events-none -z-10 opacity-70" />
      {/* Glowing spotlight overlays */}
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-primary/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-secondary/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        
        {/* Section Header */}
        <SectionHeading
          tag="Get In Touch"
          tagIcon={<Mail className="h-3.5 w-3.5" />}
          title="Let's Build Something Amazing"
          subtitle="Open to frontend engineering opportunities, collaborations, and ambitious product ideas."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start max-w-6xl mx-auto">
          
          {/* LEFT COLUMN (5/12 width) */}
          <div className="lg:col-span-5 space-y-8">
            
            {/* Copywriting & Status */}
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-mono font-bold">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                {"Seeking Frontend Developer Roles"}
              </div>
              
              <h3 className="font-display text-2xl font-bold text-foreground leading-tight text-left">
                {"Have an idea or a position? Let's make it a reality."}
              </h3>
              
              <p className="font-sans text-sm text-muted-foreground leading-relaxed text-left">
                {"I focus on crafting modern, high-performance web applications with clean architecture and pixel-perfect responsiveness. I'm always open to discussing new opportunities, consulting, or general frontend engineering roles."}
              </p>

              <div className="text-left">
                <a 
                  href="/resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-muted text-foreground hover:bg-primary/20 hover:text-primary border border-border/40 hover:border-primary/20 transition-all font-mono text-xs font-bold shadow-md cursor-pointer select-none active:scale-[0.98]"
                >
                  <FileText className="h-4 w-4" />
                  {"Download Resume"}
                </a>
              </div>
            </div>

            {/* 2x2 Social Communication Cards */}
            <div className="space-y-4">
              <h4 className="text-[10px] font-mono font-bold text-zinc-500 uppercase tracking-wider text-left">{"Direct Channels"}</h4>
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

          </div>

          {/* RIGHT COLUMN (7/12 width) - Contact Form */}
          <div className="lg:col-span-7">
            <SpotlightCard className="shadow-2xl border border-border/20 relative p-6 sm:p-8 bg-black/30 backdrop-blur-xl rounded-3xl overflow-hidden">
              <div className="absolute top-0 right-0 p-4 font-mono text-[9px] text-zinc-500 select-none">
                {"contact_form // main"}
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Name field */}
                <div className="space-y-1.5 text-left">
                  <div className="relative rounded-xl border border-border/30 bg-black/20 focus-within:border-primary/50 focus-within:ring-1 focus-within:ring-primary/20 transition-all duration-300">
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
                      className="w-full bg-transparent pt-6 pb-2 px-4 text-sm text-foreground outline-none border-none focus:ring-0"
                      placeholder=""
                      disabled={isSubmitting || isSubmitted}
                    />
                    <label className={`absolute left-4 transition-all duration-200 pointer-events-none select-none ${
                      focusedField === "name" || formData.name !== ""
                        ? "top-1.5 text-[10px] text-primary font-mono font-bold"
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
                  <div className={`relative rounded-xl border bg-black/20 focus-within:ring-1 transition-all duration-300 ${
                    touchedFields.email && (formData.email.trim() === "" || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email))
                      ? "border-rose-500/50 focus-within:border-rose-500 focus-within:ring-rose-500/20"
                      : "border-border/30 focus-within:border-primary/50 focus-within:ring-primary/20"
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
                      className="w-full bg-transparent pt-6 pb-2 px-4 text-sm text-foreground outline-none border-none focus:ring-0"
                      placeholder=""
                      disabled={isSubmitting || isSubmitted}
                    />
                    <label className={`absolute left-4 transition-all duration-200 pointer-events-none select-none ${
                      focusedField === "email" || formData.email !== ""
                        ? "top-1.5 text-[10px] text-primary font-mono font-bold"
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
                <div className="space-y-2.5 text-left">
                  <label className="text-[10px] font-mono font-bold text-zinc-500 uppercase tracking-wider block">
                    {"Project Type"}
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {["Website", "Web App", "UI Design", "Other"].map((type) => (
                      <button
                        key={type}
                        type="button"
                        onClick={() => setFormData({ ...formData, projectType: type })}
                        className={`px-4 py-2.5 rounded-xl text-xs font-mono border transition-all duration-200 cursor-pointer select-none text-center ${
                          formData.projectType === type
                            ? "bg-primary/15 border-primary text-primary font-bold shadow-md shadow-primary/5"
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
                  <div className="relative rounded-xl border border-border/30 bg-black/20 focus-within:border-primary/50 focus-within:ring-1 focus-within:ring-primary/20 transition-all duration-300">
                    <textarea
                      value={formData.message}
                      onFocus={() => setFocusedField("message")}
                      onBlur={() => {
                        setFocusedField(null);
                        setTouchedFields(prev => ({ ...prev, message: true }));
                      }}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full bg-transparent pt-6 pb-2 px-4 text-sm text-foreground outline-none border-none focus:ring-0 h-32 resize-none"
                      placeholder=""
                      disabled={isSubmitting || isSubmitted}
                    />
                    <label className={`absolute left-4 transition-all duration-200 pointer-events-none select-none ${
                      focusedField === "message" || formData.message !== ""
                        ? "top-1.5 text-[10px] text-primary font-mono font-bold"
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
                </div>

                {/* Submit Button */}
                <motion.button
                  type="submit"
                  disabled={isSubmitting || isSubmitted}
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                  className={`w-full py-3.5 rounded-xl text-xs font-mono font-bold uppercase tracking-wider flex items-center justify-center gap-2 select-none cursor-pointer transition-all duration-300 ${
                    isSubmitted 
                      ? "bg-emerald-500 text-white shadow-md shadow-emerald-500/20 hover:bg-emerald-500" 
                      : "bg-primary text-primary-foreground shadow-md shadow-primary/10 hover:bg-primary/95"
                  }`}
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin text-current" />
                      {"Transmitting Signal..."}
                    </>
                  ) : isSubmitted ? (
                    <>
                      <Check className="h-4 w-4 text-current animate-bounce" />
                      {"Signal Transmitted!"}
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4 text-current" />
                      {"Send Message"}
                    </>
                  )}
                </motion.button>
              </form>
            </SpotlightCard>
          </div>

        </div>

        {/* BOTTOM BANNER CTA */}
        <div className="mt-28 border-t border-border/30 pt-16 max-w-4xl mx-auto text-center space-y-6">
          <h3 className="font-display text-2xl sm:text-4xl font-extrabold text-foreground tracking-tight uppercase">
            {"Ready to build something exceptional?"}
          </h3>
          <p className="font-sans text-sm text-muted-foreground max-w-lg mx-auto">
            {"Let's architect high-performance frontends, establish clean user layouts, and write reliable code."}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <button
              onClick={handleStartConversation}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-primary text-primary-foreground hover:bg-primary/95 font-mono text-xs font-bold uppercase tracking-wider transition-all shadow-lg shadow-primary/10 select-none cursor-pointer active:scale-95"
            >
              <Send className="h-4 w-4" />
              {"Start a Conversation"}
            </button>
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-muted text-foreground hover:bg-accent border border-border/40 hover:border-primary/20 font-mono text-xs font-bold uppercase tracking-wider transition-all select-none cursor-pointer active:scale-95"
            >
              <FileText className="h-4 w-4" />
              {"Download Resume"}
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}
