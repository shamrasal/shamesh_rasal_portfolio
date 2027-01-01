"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { portfolio } from "@/data/portfolio";
import type { ExperienceItem } from "@/types/portfolio";
import { Count } from "@/components/motion/count";
import { Title } from "@/components/motion/title";
import { useMedia } from "@/hooks/use-media";

const jobs = portfolio.experience;
// Keep in step with the sticky rule in globals.css.
const STACK =
  "(min-width: 1000px) and (min-height: 820px) and (prefers-reduced-motion: no-preference)";

// Cards stick and stack. A card shrinks a little as the next one slides over it.
function JobCard({ job, index, progress }: { job: ExperienceItem; index: number; progress: MotionValue<number> }) {
  const stacked = useMedia(STACK);
  const end = stacked ? 1 - (jobs.length - 1 - index) * 0.045 : 1;
  const scale = useTransform(progress, [index / jobs.length, 1], [1, end]);

  return (
    <div className="slot" style={{ "--i": index } as React.CSSProperties}>
      <motion.article className={`job j${index % 3}`} style={{ scale }}>
        <div>
          <p className="when">{job.start} to {job.end === "Present" ? "present" : job.end}</p>
          <h3>{job.company}</h3>
          <p>{[job.role, job.location].filter(Boolean).join(", ")}</p>
          <p className="tags">{job.technologies.join(", ")}</p>
        </div>
        <ul>
          {job.highlights.map((point) => <li key={point}>{point}</li>)}
        </ul>
      </motion.article>
    </div>
  );
}

export function Experience() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  return (
    <section id="experience" className="band" data-scene>
      <Title>Three jobs, one direction: harder systems</Title>
      <ul className="stats">
        {portfolio.stats.map((s) => (
          <li key={s.id}>
            <Count to={s.value} suffix={s.suffix} />
            <span>{s.label}</span>
          </li>
        ))}
      </ul>
      <div ref={ref}>
        {jobs.map((job, i) => <JobCard key={job.id} job={job} index={i} progress={scrollYProgress} />)}
      </div>
    </section>
  );
}
