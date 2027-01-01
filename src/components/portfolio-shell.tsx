"use client";

import { MotionConfig } from "framer-motion";
import { CommandPalette } from "@/components/command-palette/command-palette";
import { ContactForm } from "@/components/contact/contact-form";
import { Header } from "@/components/layout/header";
import { Achievements } from "@/components/sections/achievements";
import { Experience } from "@/components/sections/experience";
import { Hero } from "@/components/sections/hero";
import { Projects } from "@/components/sections/projects";
import { Skills } from "@/components/sections/skills";
import { SceneBackground } from "@/components/three/scene-background";
import { useLenis } from "@/hooks/use-lenis";

export function PortfolioShell() {
  useLenis();

  return (
    <MotionConfig reducedMotion="user">
      <a href="#main-content" className="skip-link">Skip to content</a>
      <SceneBackground />
      <Header />
      <CommandPalette />
      <main id="main-content">
        <Hero />
        <Experience />
        <Projects />
        <Skills />
        <Achievements />
        <ContactForm />
      </main>
    </MotionConfig>
  );
}
