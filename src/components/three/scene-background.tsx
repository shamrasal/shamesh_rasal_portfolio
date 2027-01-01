"use client";

import dynamic from "next/dynamic";
import { Component, useEffect } from "react";
import { motion } from "framer-motion";
import { useMedia } from "@/hooks/use-media";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { pointer, readStage, sceneColor } from "@/lib/scene-store";

const Scene = dynamic(() => import("@/components/three/scene"), { ssr: false });

// If 3D is not available the page still works on its flat colours.
class SceneBoundary extends Component<{ children: React.ReactNode }, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    return this.state.failed ? null : this.props.children;
  }
}

export function SceneBackground() {
  const still = useReducedMotion();
  const small = useMedia("(max-width: 899px)");

  useEffect(() => {
    const track = (e: PointerEvent) => {
      pointer.active = e.pointerType === "mouse" || e.type === "pointerdown";
      pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.y = 1 - (e.clientY / window.innerHeight) * 2;
    };
    readStage();
    window.addEventListener("resize", readStage);
    window.addEventListener("scroll", readStage, { passive: true });
    window.addEventListener("pointermove", track);
    window.addEventListener("pointerdown", track);
    return () => {
      window.removeEventListener("resize", readStage);
      window.removeEventListener("scroll", readStage);
      window.removeEventListener("pointermove", track);
      window.removeEventListener("pointerdown", track);
    };
  }, []);

  return (
    <motion.div className="sky" style={{ backgroundColor: sceneColor }} aria-hidden="true">
      <SceneBoundary>
        <Scene small={small} still={still} />
      </SceneBoundary>
    </motion.div>
  );
}
