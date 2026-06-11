"use client";

import React from "react";
import { motion } from "framer-motion";
import { Sparkles, Video, Mic, Code2, ExternalLink, Github, Compass } from "lucide-react";
import Link from "next/link";
import SpotlightCard from "@/components/ui/SpotlightCard";
import SectionHeading from "@/components/ui/SectionHeading";
import TechBadge from "@/components/ui/TechBadge";
import { projectsData } from "@/data/projects";

const waveHeights = [20, 45, 60, 35, 55, 75, 40, 25, 50, 65, 30, 45, 55, 20];

export default function FeaturedWork() {
  return (
    <section 
      id="projects" 
      className="py-24 border-t border-border/40 relative overflow-hidden bg-background/30"
    >
      <div className="absolute inset-0 grid-bg pointer-events-none -z-10 opacity-70" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        
        {/* Section Header */}
        <SectionHeading
          tag="Portfolio Highlights"
          tagIcon={<Sparkles className="h-3.5 w-3.5" />}
          title="Featured Work"
          subtitle="Building real-world products with modern technologies and exceptional user experiences."
        />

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
                      <span className="font-semibold text-lg text-primary">M</span>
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

                    <div className="bg-black/30 border border-border/20 p-2 rounded-lg text-zinc-400 text-[9px] leading-relaxed text-left">
                      <span className="text-primary font-bold">Coach:</span>{" "}
                      {"Try avoiding 'like' or 'basically'. Speak slowly."}
                    </div>
                  </div>
                </div>

                <div className="absolute -inset-px bg-gradient-to-r from-primary/5 to-secondary/5 opacity-0 group-hover:opacity-100 transition-opacity blur-xl rounded-3xl -z-10 pointer-events-none" />
              </SpotlightCard>
            </div>

            {/* Content Right */}
            <div className="lg:col-span-6 space-y-6 text-left">
              <div className="space-y-2">
                <span className="text-xs font-mono font-bold tracking-widest text-primary uppercase">
                  {projectsData[0].badge}
                </span>
                <h3 className="font-display text-2xl sm:text-4xl font-extrabold tracking-tight text-foreground leading-none">
                  {projectsData[0].title}
                </h3>
              </div>

              <p className="font-sans text-base text-muted-foreground leading-relaxed">
                {projectsData[0].description}
              </p>

              {/* Metrics */}
              <div className="grid grid-cols-3 gap-4 border-y border-border/30 py-4 font-mono">
                {projectsData[0].metrics.map((metric, idx) => (
                  <div key={idx}>
                    <span className={`text-xl font-bold block ${idx === 0 ? "text-foreground" : idx === 1 ? "text-primary" : "text-secondary"}`}>
                      {metric.value}
                    </span>
                    <span className="text-[10px] text-muted-foreground uppercase tracking-wider">{metric.label}</span>
                  </div>
                ))}
              </div>

              {/* Tech Stack */}
              <div className="flex flex-wrap gap-2">
                {projectsData[0].techStack.map((tech) => (
                  <TechBadge key={tech}>{tech}</TechBadge>
                ))}
              </div>

              {/* Links Buttons */}
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a
                  href={projectsData[0].demoLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-5 py-2.5 rounded-xl text-sm font-semibold transition-all hover:scale-[1.02] active:scale-[0.98] shadow-md shadow-primary/20 cursor-pointer"
                >
                  <span>Live Demo</span>
                  <ExternalLink className="h-4 w-4" />
                </a>
                <a
                  href={projectsData[0].githubLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-muted text-muted-foreground border border-border px-5 py-2.5 rounded-xl text-sm font-semibold transition-all hover:bg-accent hover:text-foreground cursor-pointer"
                >
                  <Github className="h-4 w-4" />
                  <span>Source Code</span>
                </a>
                <Link
                  href={projectsData[0].caseStudyLink}
                  className="text-sm font-semibold text-muted-foreground hover:text-foreground transition-colors py-2 px-1 cursor-pointer"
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
            <div className="lg:col-span-6 space-y-6 order-2 lg:order-1 text-left">
              <div className="space-y-2">
                <span className="text-xs font-mono font-bold tracking-widest text-secondary uppercase">
                  {projectsData[1].badge}
                </span>
                <h3 className="font-display text-2xl sm:text-4xl font-extrabold tracking-tight text-foreground leading-none">
                  {projectsData[1].title}
                </h3>
              </div>

              <p className="font-sans text-base text-muted-foreground leading-relaxed">
                {projectsData[1].description}
              </p>

              {/* Metrics */}
              <div className="grid grid-cols-3 gap-4 border-y border-border/30 py-4 font-mono">
                {projectsData[1].metrics.map((metric, idx) => (
                  <div key={idx}>
                    <span className={`text-xl font-bold block ${idx === 0 ? "text-foreground" : idx === 1 ? "text-secondary" : "text-primary"}`}>
                      {metric.value}
                    </span>
                    <span className="text-[10px] text-muted-foreground uppercase tracking-wider">{metric.label}</span>
                  </div>
                ))}
              </div>

              {/* Tech Stack */}
              <div className="flex flex-wrap gap-2">
                {projectsData[1].techStack.map((tech) => (
                  <TechBadge key={tech}>{tech}</TechBadge>
                ))}
              </div>

              {/* Links Buttons */}
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a
                  href={projectsData[1].demoLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-5 py-2.5 rounded-xl text-sm font-semibold transition-all hover:scale-[1.02] active:scale-[0.98] shadow-md shadow-primary/20 cursor-pointer"
                >
                  <span>Live Demo</span>
                  <ExternalLink className="h-4 w-4" />
                </a>
                <a
                  href={projectsData[1].githubLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-muted text-muted-foreground border border-border px-5 py-2.5 rounded-xl text-sm font-semibold transition-all hover:bg-accent hover:text-foreground cursor-pointer"
                >
                  <Github className="h-4 w-4" />
                  <span>Source Code</span>
                </a>
                <Link
                  href={projectsData[1].caseStudyLink}
                  className="text-sm font-semibold text-muted-foreground hover:text-foreground transition-colors py-2 px-1 cursor-pointer"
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

                <div className="space-y-4 font-mono text-[10px] sm:text-xs text-left">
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
                <div className="lg:col-span-5 space-y-6 text-left">
                  <div className="space-y-2">
                    <span className="text-xs font-mono font-bold tracking-widest text-primary uppercase">
                      {projectsData[2].badge}
                    </span>
                    <h3 className="font-display text-2xl sm:text-4xl font-extrabold tracking-tight text-foreground leading-none">
                      {projectsData[2].title}
                    </h3>
                  </div>

                  <p className="font-sans text-base text-muted-foreground leading-relaxed">
                    {projectsData[2].description}
                  </p>

                  {/* Metrics */}
                  <div className="grid grid-cols-3 gap-4 border-y border-border/30 py-4 font-mono">
                    {projectsData[2].metrics.map((metric, idx) => (
                      <div key={idx}>
                        <span className={`text-xl font-bold block ${idx === 0 ? "text-foreground" : idx === 1 ? "text-primary" : "text-secondary"}`}>
                          {metric.value}
                        </span>
                        <span className="text-[10px] text-muted-foreground uppercase tracking-wider">{metric.label}</span>
                      </div>
                    ))}
                  </div>

                  {/* Tech Stack */}
                  <div className="flex flex-wrap gap-2">
                    {projectsData[2].techStack.map((tech) => (
                      <TechBadge key={tech}>{tech}</TechBadge>
                    ))}
                  </div>

                  {/* Links Buttons */}
                  <div className="flex flex-wrap items-center gap-4 pt-2">
                    <a
                      href={projectsData[2].demoLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-5 py-2.5 rounded-xl text-sm font-semibold transition-all hover:scale-[1.02] active:scale-[0.98] shadow-md shadow-primary/20 cursor-pointer"
                    >
                      <span>Live Demo</span>
                      <ExternalLink className="h-4 w-4" />
                    </a>
                    <a
                      href={projectsData[2].githubLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 bg-muted text-muted-foreground border border-border px-5 py-2.5 rounded-xl text-sm font-semibold transition-all hover:bg-accent hover:text-foreground cursor-pointer"
                    >
                      <Github className="h-4 w-4" />
                      <span>Source Code</span>
                    </a>
                    <Link
                      href={projectsData[2].caseStudyLink}
                      className="text-sm font-semibold text-muted-foreground hover:text-foreground transition-colors py-2 px-1 cursor-pointer"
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
                      <div className="p-3 rounded-xl bg-black/60 border border-border/20 font-mono text-[9px] sm:text-[10px] space-y-1 text-left">
                        <span className="text-zinc-500 block uppercase tracking-wider">Sector Elevation</span>
                        <span className="text-zinc-200 font-bold block">4,200 meters</span>
                        <div className="h-1 bg-border rounded-full overflow-hidden mt-1.5">
                          <div className="h-full bg-primary" style={{ width: "70%" }} />
                        </div>
                      </div>

                      <div className="p-3 rounded-xl bg-black/60 border border-border/20 font-mono text-[9px] sm:text-[10px] space-y-1 text-left">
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
  );
}
