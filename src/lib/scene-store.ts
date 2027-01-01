// Values shared by the page (Framer Motion) and the 3D scene (Three.js).
// Motion values change without re-rendering React.
import { motionValue, transform } from "framer-motion";

export type Ripple = { t: number | null; x: number; z: number; aim: boolean };

/** 0 hero, 1 experience, 2 projects, 3 skills, 4 contact */
export const stage = motionValue(0);
export const scrollSpeed = motionValue(0);
export const sceneColor = motionValue("#1f3ae0");
export const pointer = { x: 0, y: 0, active: false };
export const ripples: Ripple[] = [];

const toColor = transform(
  [0, 1, 2, 3, 4],
  ["#1f3ae0", "#0c1445", "#0c1445", "#1a2fb8", "#c5321a"],
);
stage.on("change", (v) => sceneColor.set(toColor(v)));

/** Sends a wave across the hero surface. `aim` starts it at the pointer. */
export function sendEvent(aim = false) {
  if (ripples.length < 8) ripples.push({ t: null, x: 0, z: 0, aim });
}

/** Turns section positions (top edge, in px from the viewport top) into a stage number. */
export function stageFromTops(tops: number[], viewportHeight: number) {
  return tops
    .slice(1)
    .reduce(
      (sum, top) =>
        sum + Math.min(1, Math.max(0, (viewportHeight * 0.95 - top) / (viewportHeight * 0.75))),
      0,
    );
}

export function readStage() {
  const tops = Array.from(document.querySelectorAll("[data-scene]"), (el) =>
    el.getBoundingClientRect().top,
  );
  stage.set(stageFromTops(tops, window.innerHeight));
}
