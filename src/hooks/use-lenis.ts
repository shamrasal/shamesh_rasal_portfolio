"use client";

import Lenis from "lenis";
import { useEffect } from "react";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { scrollSpeed } from "@/lib/scene-store";
import { setLenis } from "@/lib/smooth-scroll";

export function useLenis() {
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion) return;
    const lenis = new Lenis({ lerp: 0.1, autoRaf: true, anchors: { offset: -64 } });
    lenis.on("scroll", (l: Lenis) => scrollSpeed.set(l.velocity));
    setLenis(lenis);
    return () => {
      setLenis(null);
      lenis.destroy();
    };
  }, [reducedMotion]);
}
