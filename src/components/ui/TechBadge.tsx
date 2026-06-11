import React from "react";

interface TechBadgeProps {
  children: React.ReactNode;
  className?: string;
}

export default function TechBadge({ children, className }: TechBadgeProps) {
  return (
    <span className={`px-3 py-1 text-xs font-mono rounded-lg bg-muted text-muted-foreground border border-border/50 transition-all duration-300 hover:border-primary/25 hover:text-primary ${className || ""}`}>
      {children}
    </span>
  );
}
