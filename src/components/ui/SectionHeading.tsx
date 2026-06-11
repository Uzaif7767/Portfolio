import React from "react";

interface SectionHeadingProps {
  tag?: string;
  tagIcon?: React.ReactNode;
  title: string;
  subtitle?: string;
  className?: string;
}

export default function SectionHeading({
  tag,
  tagIcon,
  title,
  subtitle,
  className
}: SectionHeadingProps) {
  return (
    <div className={`text-center max-w-3xl mx-auto mb-20 space-y-4 ${className || ""}`}>
      {tag && (
        <span className="inline-flex items-center gap-1 bg-primary/10 text-primary border border-primary/25 rounded-full px-3 py-1.5 text-xs font-mono font-bold uppercase tracking-wider">
          {tagIcon}
          <span>{tag}</span>
        </span>
      )}
      <h2 className="font-display text-3xl sm:text-5xl font-black tracking-tight text-foreground uppercase animate-fade-in">
        {title}
      </h2>
      {subtitle && (
        <p className="font-sans text-base sm:text-lg text-muted-foreground leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
}
