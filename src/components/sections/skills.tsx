"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { portfolio } from "@/data/portfolio";
import { Title } from "@/components/motion/title";

const spring = { type: "spring", stiffness: 260, damping: 28 } as const;

export function Skills() {
  const groups = portfolio.skills;
  const [picked, setPicked] = useState("realtime");
  const all = groups.flatMap((g) => g.items.map((name) => ({ name, group: g.id })));
  const sorted = [
    ...all.filter((s) => s.group === picked),
    ...all.filter((s) => s.group !== picked),
  ];

  return (
    <section id="skills" className="band" data-scene>
      <Title>Pick an area, see the tools</Title>
      <div className="tabs" role="group" aria-label="Skill area">
        {groups.map((g) => (
          <button key={g.id} type="button" aria-pressed={picked === g.id} onClick={() => setPicked(g.id)}>
            {picked === g.id ? <motion.i layoutId="skill-tab" transition={spring} /> : null}
            <span>{g.title}</span>
          </button>
        ))}
      </div>
      <ul className="chips">
        {sorted.map((s) => (
          <motion.li layout key={`${s.group}-${s.name}`} className={s.group === picked ? "on" : ""} transition={spring}>
            {s.name}
          </motion.li>
        ))}
      </ul>
    </section>
  );
}
