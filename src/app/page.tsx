"use client";

import React from "react";
import Hero from "@/components/sections/Hero";
import FeaturedWork from "@/components/sections/FeaturedWork";
import CommandCenter from "@/components/sections/CommandCenter";
import Experience from "@/components/sections/Experience";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <div className="flex flex-col w-full">
      <Hero />
      <FeaturedWork />
      <CommandCenter />
      <Experience />
      <Contact />
    </div>
  );
}
