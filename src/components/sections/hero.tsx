"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { portfolio } from "@/data/portfolio";
import { Magnetic } from "@/components/motion/magnetic";
import { StretchName } from "@/components/motion/stretch-name";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { sendEvent } from "@/lib/scene-store";

export function Hero() {
  const reducedMotion = useReducedMotion();
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 700], [0, reducedMotion ? 0 : -130]);

  return (
    <section
      id="hero"
      className="hero band"
      data-scene
      onClick={(e) => {
        if (!(e.target as HTMLElement).closest("a,button")) sendEvent(true);
      }}
    >
      <motion.div style={{ y }}>
        <StretchName text={portfolio.personal.name} />
        <div className="intro">
          <p className="lead">{portfolio.personal.intro}</p>
          <p className="row">
            <Magnetic>
              <a className="btn solid" href="#projects">See my work</a>
            </Magnetic>
            {reducedMotion ? null : (
              <Magnetic>
                <button type="button" className="btn" onClick={() => sendEvent()}>Send a live event</button>
              </Magnetic>
            )}
          </p>
        </div>
      </motion.div>
      {reducedMotion ? null : (
        <p className="hint">Move over the surface to lift it. Click anywhere to send a wave.</p>
      )}
    </section>
  );
}
