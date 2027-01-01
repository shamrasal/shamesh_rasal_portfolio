"use client";

import { motion } from "framer-motion";

/** Section heading. The words slide up when it comes into view. */
export function Title({ children }: { children: string }) {
  return (
    <h2>
      {children.split(" ").map((word, i) => (
        <span className="clip" key={i}>
          <motion.span
            style={{ display: "inline-block" }}
            initial={{ y: "105%" }}
            whileInView={{ y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.06, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            {word}&nbsp;
          </motion.span>
        </span>
      ))}
    </h2>
  );
}
