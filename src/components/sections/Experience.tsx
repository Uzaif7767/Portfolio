"use client";

import React from "react";
import { motion } from "framer-motion";
import { Code2 } from "lucide-react";
import SpotlightCard from "@/components/ui/SpotlightCard";
import SectionHeading from "@/components/ui/SectionHeading";
import { experienceCards } from "@/data/experience";

export default function Experience() {
  return (
    <section 
      id="experience" 
      className="py-24 border-t border-border/40 relative overflow-hidden bg-background/30"
    >
      {/* Subtle Grid Layer */}
      <div className="absolute inset-0 grid-bg pointer-events-none -z-10 opacity-70" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        
        {/* Section Header */}
        <SectionHeading
          tag="Career Roadmap"
          tagIcon={<Code2 className="h-3.5 w-3.5" />}
          title="Professional Experience"
          subtitle="Building technical expertise through real-world support, troubleshooting, and development workflows."
        />

        {/* Centralized Alternating Timeline */}
        <div className="relative max-w-4xl mx-auto">
          
          {/* Center Line for Desktop, Left-aligned Line for Mobile */}
          <div className="absolute left-4 md:left-1/2 top-4 bottom-4 w-px bg-border/40 -translate-x-1/2 pointer-events-none" />

          {/* Glowing progress line mapping */}
          <div className="absolute left-4 md:left-1/2 top-4 bottom-24 w-px bg-gradient-to-b from-primary via-secondary to-transparent -translate-x-1/2 pointer-events-none filter blur-[0.5px]" />

          {/* Core Position Title Header (Spans the middle of timeline) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative z-10 flex flex-col items-center mb-16 text-center"
          >
            <div className="px-5 py-2 rounded-2xl bg-muted border border-border shadow-lg font-mono text-xs text-primary font-bold">
              IT HELPDESK // L1 SUPPORT
            </div>
            <div className="h-4 w-px bg-primary" />
            <div className="h-3.5 w-3.5 rounded-full bg-primary border-4 border-background animate-pulse shadow-md shadow-primary/30" />
          </motion.div>

          {/* Alternating Cards Grid */}
          <div className="space-y-16">
            {experienceCards.map((card, idx) => {
              const isLeft = idx % 2 === 0;

              return (
                <div 
                  key={card.title}
                  className={`flex flex-col md:flex-row items-stretch ${isLeft ? "md:justify-start" : "md:justify-end"} w-full relative`}
                >
                  {/* Timeline dot */}
                  <div className={`absolute left-4 md:left-1/2 top-8 h-3.5 w-3.5 rounded-full border-4 border-background -translate-x-1/2 z-20 shadow-md pointer-events-none ${isLeft ? "bg-secondary shadow-secondary/35" : "bg-primary shadow-primary/35"}`} />

                  <motion.div
                    initial={{ opacity: 0, x: isLeft ? -30 : 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-80px" }}
                    transition={{ duration: 0.6 }}
                    className="w-full md:w-[calc(50%-2rem)] ml-10 md:ml-0 text-left"
                  >
                    <SpotlightCard className="shadow-lg border border-border/20 relative p-6">
                      <div className="flex items-start justify-between gap-4 mb-3">
                        <h4 className="font-display text-lg font-bold text-foreground">{card.title}</h4>
                        <span className={`shrink-0 px-2 py-0.5 rounded font-mono text-[9px] font-bold border ${card.metricColor}`}>
                          {card.metric}
                        </span>
                      </div>
                      <p className="text-xs text-muted-foreground leading-relaxed">
                        {card.desc}
                      </p>
                    </SpotlightCard>
                  </motion.div>
                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}
