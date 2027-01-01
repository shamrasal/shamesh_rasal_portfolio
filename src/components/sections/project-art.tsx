"use client";

import { motion } from "framer-motion";
import type { ProjectCaseStudy } from "@/types/portfolio";

const spring = { type: "spring", stiffness: 260, damping: 28 } as const;
// x, y, width, wall colour
const houses: [number, number, number, string][] = [
  [0, 120, 96, "#ffb199"],
  [92, 88, 104, "#fff"],
  [192, 138, 84, "#ff5a36"],
  [272, 70, 118, "#ffd9cd"],
  [386, 112, 92, "#fff"],
  [474, 92, 130, "#ffb199"],
];
const sprite = [
  "00100000100",
  "00010001000",
  "00111111100",
  "01101110110",
  "11111111111",
  "10111111101",
  "10100000101",
  "00011011000",
];

/** Drawings for the project cards. They move when the card has the "hover" variant. */
export function ProjectArt({ kind }: { kind: ProjectCaseStudy["art"] }) {
  if (kind === "homes") {
    return (
      <svg viewBox="0 0 600 300" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
        <rect width="600" height="300" fill="#8fb0ff" />
        <circle cx="470" cy="76" r="38" fill="#fff" />
        <path d="M0 210Q140 120 300 190T600 160V300H0Z" fill="#5f86f5" />
        {houses.map(([x, y, w, fill], i) => (
          <motion.g key={x} variants={{ hover: { y: -12 } }} transition={{ ...spring, delay: i * 0.04 }}>
            <path d={`M${x} ${y + 40}L${x + w / 2} ${y}L${x + w} ${y + 40}V330H${x}Z`} fill={fill} />
            <path d={`M${x + w * 0.62} ${y + 12}L${x + w} ${y + 40}V330H${x + w * 0.62}Z`} fill="#0c1445" opacity=".12" />
            <path
              d={`M${x + w * 0.18} ${y + 62}h18v24h-18zM${x + w * 0.18} ${y + 106}h18v24h-18zM${x + w * 0.66} ${y + 62}h18v24h-18z`}
              fill="#0c1445"
              opacity=".8"
            />
          </motion.g>
        ))}
        <rect y="284" width="600" height="16" fill="#0c1445" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 600 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <rect width="600" height="300" fill="#ff5a36" />
      {sprite.flatMap((row, y) =>
        Array.from(row, (cell, x) =>
          cell === "1" ? (
            <motion.rect
              key={`${x}-${y}`}
              x={179 + x * 22}
              y={50 + y * 22}
              width="21"
              height="21"
              fill="#fff"
              variants={{ hover: { x: (x - 5) * 5, y: (y - 3.5) * 5 } }}
              transition={spring}
            />
          ) : null,
        ),
      )}
      <path d="M0 276H600V300H0Z" fill="#b8341a" />
    </svg>
  );
}
