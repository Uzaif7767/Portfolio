import React from "react";

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
}

export default function GlassCard({ children, className }: GlassCardProps) {
  return (
    <div className={`rounded-2xl border border-border/30 bg-card/15 backdrop-blur-md transition-all duration-300 ${className || ""}`}>
      {children}
    </div>
  );
}
