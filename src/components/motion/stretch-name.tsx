"use client";

import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform, type MotionValue } from "framer-motion";

/** One letter. It gets wider and bolder as the mouse comes near. */
function Letter({ char, mouse, index }: { char: string; mouse: MotionValue<number>; index: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const near = useTransform(mouse, (x) => {
    if (x < 0 || !ref.current) return 0;
    const r = ref.current.getBoundingClientRect();
    return Math.max(0, 1 - Math.abs(x - r.left - r.width / 2) / 190);
  });
  const soft = useSpring(near, { stiffness: 190, damping: 20 });
  const font = useTransform(soft, (v) => `"wdth" ${100 + v * 25}, "wght" ${640 + v * 260}`);

  return (
    <span className="clip">
      <motion.span
        ref={ref}
        className="letter"
        style={{ fontVariationSettings: font, animationDelay: `${0.05 + index * 0.035}s` }}
      >
        {char}
      </motion.span>
    </span>
  );
}

export function StretchName({ text }: { text: string }) {
  const mouse = useMotionValue(-1);
  return (
    <h1
      aria-label={text}
      onPointerMove={(e) => e.pointerType === "mouse" && mouse.set(e.clientX)}
      onPointerLeave={() => mouse.set(-1)}
    >
      {text.split(" ").map((word, w) => (
        <span className="word" aria-hidden="true" key={word}>
          {Array.from(word, (char, i) => (
            <Letter key={i} char={char} mouse={mouse} index={i + w * 4} />
          ))}
        </span>
      ))}
    </h1>
  );
}
