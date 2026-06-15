"use client";

import React, { useState, useEffect } from "react";
import { useTheme } from "next-themes";
import { motion, AnimatePresence } from "framer-motion";
import { Sun, Moon, Menu, X, Terminal } from "lucide-react";
import Link from "next/link";

export default function Navbar() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  // Avoid hydration mismatch by waiting for mount
  useEffect(() => {
    setMounted(true);
  }, []);

  const toggleMenu = () => setIsOpen(!isOpen);

  const handleResumeClick = () => {
    fetch("/resume.pdf", { method: "HEAD" }).then((res) => {
      if (!res.ok) {
        console.warn("Resume file (public/resume.pdf) is missing. Please ensure it is uploaded to the public directory.");
      }
    }).catch(() => {
      console.warn("Resume file (public/resume.pdf) check failed.");
    });
  };

  const navLinks = [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Projects", href: "#projects" },
    { label: "Contact", href: "#contact" }
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-3">
        <div className="glass flex items-center justify-between rounded-2xl px-5 py-3 shadow-lg transition-all">
          
          {/* Logo / Brand Name */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="bg-primary/10 text-primary p-2 rounded-xl border border-primary/20 group-hover:scale-105 transition-transform duration-300">
              <Terminal className="h-5 w-5" />
            </div>
            <span className="font-display font-bold text-lg tracking-tight bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Uzaif.dev
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1 font-sans text-sm font-medium">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="relative px-4 py-2 text-muted-foreground hover:text-foreground transition-colors rounded-xl hover:bg-accent"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Action Area (Theme toggle & socials) */}
          <div className="hidden md:flex items-center gap-3">
            {mounted ? (
              <button
                onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                className="p-2.5 rounded-xl bg-muted text-muted-foreground hover:bg-accent hover:text-foreground transition-all duration-300 border border-border hover:border-primary/30 cursor-pointer"
                aria-label="Toggle theme"
              >
                {theme === "dark" ? (
                  <Sun className="h-[18px] w-[18px] text-amber-400 animate-pulse-slow" />
                ) : (
                  <Moon className="h-[18px] w-[18px]" />
                )}
              </button>
            ) : (
              <div className="h-10 w-10 rounded-xl bg-muted border border-border/40 animate-pulse" />
            )}
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleResumeClick}
              className="px-4 py-2 text-sm font-medium text-primary-foreground bg-primary hover:bg-primary/90 rounded-xl transition-all hover:scale-[1.02] active:scale-[0.98] shadow-md shadow-primary/20"
            >
              Resume
            </a>
          </div>

          {/* Mobile Menu Toggles */}
          <div className="flex md:hidden items-center gap-2">
            {mounted && (
              <button
                onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                className="p-2 rounded-xl bg-muted text-muted-foreground hover:bg-accent hover:text-foreground transition-all border border-border"
                aria-label="Toggle theme"
              >
                {theme === "dark" ? (
                  <Sun className="h-4.5 w-4.5 text-amber-400" />
                ) : (
                  <Moon className="h-4.5 w-4.5" />
                )}
              </button>
            )}
            <button
              onClick={toggleMenu}
              className="p-2 rounded-xl bg-muted text-muted-foreground hover:bg-accent hover:text-foreground transition-all border border-border"
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="h-4.5 w-4.5" /> : <Menu className="h-4.5 w-4.5" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer menu with Framer Motion */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2, ease: "easeInOut" }}
            className="md:hidden border-b border-border bg-background/95 backdrop-blur-lg"
          >
            <div className="px-4 py-6 space-y-2 font-sans text-sm font-medium">
              {navLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="block px-4 py-3 rounded-xl hover:bg-accent hover:text-primary transition-all text-muted-foreground"
                >
                  {link.label}
                </Link>
              ))}
              <div className="h-px bg-border/40 my-3" />
              <div className="px-4 pt-1">
                <a
                  href="/resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={handleResumeClick}
                  className="block w-full text-center py-3 rounded-xl bg-primary text-primary-foreground font-semibold hover:bg-primary/95 transition-all shadow-md shadow-primary/25"
                >
                  Resume
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
