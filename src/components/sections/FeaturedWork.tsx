"use client";

import React from "react";
import { motion } from "framer-motion";
import { Sparkles, ExternalLink, Github } from "lucide-react";
import SpotlightCard from "@/components/ui/SpotlightCard";
import SectionHeading from "@/components/ui/SectionHeading";
import TechBadge from "@/components/ui/TechBadge";
import { projectsData } from "@/data/projects";
import { InteractiveDashboardPanel, AnimatedMetric, CaseStudyModal } from "./PremiumMockInterviewShowcase";
import { InteractiveWorkspacePanel, AnimatedContentMetric, ContentCaseStudyModal } from "./PremiumContentGeneratorShowcase";
import { InteractivePrepPilotPanel, AnimatedPrepPilotMetric, PrepPilotCaseStudyModal } from "./PremiumPrepPilotShowcase";
import MagneticButton from "@/components/ui/MagneticButton";

export default function FeaturedWork() {
  const [isCaseStudyOpen, setIsCaseStudyOpen] = React.useState(false);
  const [isContentCaseStudyOpen, setIsContentCaseStudyOpen] = React.useState(false);
  const [isPrepPilotCaseStudyOpen, setIsPrepPilotCaseStudyOpen] = React.useState(false);

  // Spotlight tracker for Content Case Study button
  const caseStudyBtnRef = React.useRef<HTMLButtonElement>(null);
  const [spotlightX, setSpotlightX] = React.useState(0);
  const [spotlightY, setSpotlightY] = React.useState(0);

  const handleSpotlightMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!caseStudyBtnRef.current) return;
    const rect = caseStudyBtnRef.current.getBoundingClientRect();
    setSpotlightX(e.clientX - rect.left);
    setSpotlightY(e.clientY - rect.top);
  };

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
              <InteractiveDashboardPanel />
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
                  <AnimatedMetric
                    key={idx}
                    value={metric.value}
                    label={metric.label}
                    index={idx}
                  />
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
                <MagneticButton>
                  <motion.a
                    href="https://mockmate-ai-ten.vercel.app/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="relative inline-flex items-center gap-2 bg-primary text-primary-foreground px-5 py-2.5 rounded-xl text-sm font-semibold transition-all shadow-md shadow-primary/20 hover:shadow-[0_0_20px_rgba(99,102,241,0.5)] cursor-pointer group"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <span>Live Demo</span>
                    <ExternalLink className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </motion.a>
                </MagneticButton>

                <motion.a
                  href="https://github.com/Uzaif7767/mockmate-ai"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative inline-flex items-center gap-2 bg-muted/60 text-muted-foreground border border-border px-5 py-2.5 rounded-xl text-sm font-semibold hover:text-foreground cursor-pointer group overflow-hidden"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <span className="absolute inset-0 border border-transparent group-hover:border-primary/40 rounded-xl transition-all duration-300 pointer-events-none" />
                  <span className="absolute inset-0 bg-gradient-to-r from-primary/5 to-secondary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                  
                  <Github className="h-4 w-4 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-12" />
                  <span>Source Code</span>
                </motion.a>

                <button
                  onClick={() => setIsCaseStudyOpen(true)}
                  className="relative overflow-hidden text-sm font-semibold text-zinc-400 hover:text-foreground transition-all duration-300 py-2.5 px-4 rounded-xl border border-transparent hover:border-border/30 hover:bg-muted/30 cursor-pointer group"
                >
                  <span className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-[radial-gradient(circle_at_center,rgba(99,102,241,0.06)_0%,transparent_100%)] pointer-events-none" />
                  <span>Case Study</span>
                </button>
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
                  <AnimatedContentMetric
                    key={idx}
                    value={metric.value}
                    label={metric.label}
                    index={idx}
                  />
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
                <MagneticButton>
                  <motion.a
                    href={projectsData[1].demoLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="relative inline-flex items-center gap-2 bg-secondary text-secondary-foreground px-5 py-2.5 rounded-xl text-sm font-semibold transition-all shadow-md shadow-secondary/20 hover:shadow-[0_0_25px_rgba(6,182,212,0.65)] hover:bg-secondary/90 cursor-pointer group"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <span>Live Demo</span>
                    <ExternalLink className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                  </motion.a>
                </MagneticButton>

                <motion.a
                  href={projectsData[1].githubLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative inline-flex items-center gap-2 bg-muted/60 text-muted-foreground border border-border/80 px-5 py-2.5 rounded-xl text-sm font-semibold hover:text-foreground cursor-pointer group overflow-hidden transition-all duration-300 hover:shadow-[0_0_15px_rgba(6,182,212,0.2)]"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <span className="absolute inset-0 border border-transparent group-hover:border-secondary/60 rounded-xl transition-all duration-300 pointer-events-none" />
                  <span className="absolute inset-0 bg-gradient-to-r from-secondary/5 to-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                  
                  <Github className="h-4 w-4 transition-all duration-300 group-hover:scale-120 group-hover:rotate-12 group-hover:-translate-y-0.5 group-hover:text-secondary" />
                  <span>Source Code</span>
                </motion.a>

                <button
                  ref={caseStudyBtnRef}
                  onMouseMove={handleSpotlightMouseMove}
                  onClick={() => setIsContentCaseStudyOpen(true)}
                  className="relative overflow-hidden text-sm font-semibold text-zinc-400 hover:text-foreground transition-all duration-300 py-2.5 px-4 rounded-xl border border-border/20 hover:border-secondary/30 bg-muted/20 hover:bg-muted/40 cursor-pointer group"
                >
                  <span 
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" 
                    style={{
                      background: `radial-gradient(40px circle at ${spotlightX}px ${spotlightY}px, rgba(6, 182, 212, 0.15), transparent 100%)`
                    }}
                  />
                  <span>Case Study</span>
                </button>
              </div>
            </div>

            {/* Visual Mockup Right */}
            <div className="lg:col-span-6 flex items-center justify-center w-full order-1 lg:order-2">
              <InteractiveWorkspacePanel />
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
                      <AnimatedPrepPilotMetric
                        key={idx}
                        value={metric.value}
                        label={metric.label}
                        index={idx}
                      />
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
                    <button
                      onClick={() => setIsPrepPilotCaseStudyOpen(true)}
                      className="text-sm font-semibold text-muted-foreground hover:text-foreground transition-colors py-2 px-1 cursor-pointer"
                    >
                      Case Study
                    </button>
                  </div>
                </div>

                {/* Visual Dashboard Column */}
                <div className="lg:col-span-7 flex flex-col gap-4 w-full">
                  <InteractivePrepPilotPanel />
                </div>

              </div>
            </SpotlightCard>
          </motion.div>

        </div>

      </div>
      <CaseStudyModal isOpen={isCaseStudyOpen} onClose={() => setIsCaseStudyOpen(false)} />
      <ContentCaseStudyModal isOpen={isContentCaseStudyOpen} onClose={() => setIsContentCaseStudyOpen(false)} />
      <PrepPilotCaseStudyModal isOpen={isPrepPilotCaseStudyOpen} onClose={() => setIsPrepPilotCaseStudyOpen(false)} />
    </section>
  );
}
