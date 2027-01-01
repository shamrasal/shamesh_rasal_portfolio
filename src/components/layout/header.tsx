"use client";

import { motion, useScroll } from "framer-motion";
import { portfolio } from "@/data/portfolio";

export function Header() {
  const { scrollYProgress } = useScroll();
  return (
    <header className="top">
      <a href="#hero" className="logo" aria-label={`${portfolio.personal.name}, back to top`}>
        SR
      </a>
      <nav aria-label="Main">
        {portfolio.navSections
          .filter((s) => s.id !== "hero")
          .map((s) => (
            <a key={s.id} href={`#${s.id}`}>
              {s.label}
            </a>
          ))}
      </nav>
      <a className="btn small" href={portfolio.personal.resumePath} target="_blank" rel="noopener noreferrer">
        Resume
      </a>
      <motion.i className="progress" style={{ scaleX: scrollYProgress }} />
    </header>
  );
}
