"use client";

import React from "react";
import { motion, useMotionTemplate } from "framer-motion";
import { useSpotlight } from "@/hooks/useSpotlight";

interface SpotlightCardProps {
  children: React.ReactNode;
  className?: string;
}

export default function SpotlightCard({ children, className }: SpotlightCardProps) {
  const { mouseX, mouseY, handleMouseMove } = useSpotlight();

  return (
    <div
      onMouseMove={handleMouseMove}
      className={`relative group rounded-3xl border border-border/30 bg-card/25 backdrop-blur-md p-8 transition-all duration-300 hover:border-primary/25 overflow-hidden ${className || ""}`}
    >
      <motion.div
        className="pointer-events-none absolute -inset-px rounded-3xl opacity-0 transition duration-300 group-hover:opacity-100"
        style={{
          background: useMotionTemplate`
            radial-gradient(
              650px circle at ${mouseX}px ${mouseY}px,
              rgba(99, 102, 241, 0.08),
              transparent 80%
            )
          `,
        }}
      />
      {children}
    </div>
  );
}
