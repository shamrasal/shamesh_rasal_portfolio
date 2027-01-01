"use client";

import { motion, useSpring } from "framer-motion";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

const pull = { stiffness: 220, damping: 16, mass: 0.4 };

/** Pulls its child a little towards the mouse. */
export function Magnetic({ children }: { children: React.ReactNode }) {
  const reducedMotion = useReducedMotion();
  const x = useSpring(0, pull);
  const y = useSpring(0, pull);

  return (
    <motion.span
      className="magnet"
      style={{ x, y }}
      onPointerMove={(e) => {
        if (reducedMotion || e.pointerType !== "mouse") return;
        const r = e.currentTarget.getBoundingClientRect();
        x.set((e.clientX - r.left - r.width / 2) * 0.3);
        y.set((e.clientY - r.top - r.height / 2) * 0.3);
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      {children}
    </motion.span>
  );
}
