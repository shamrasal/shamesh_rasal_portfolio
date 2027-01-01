"use client";

import { useRef, useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { AnimatePresence, motion } from "framer-motion";
import { portfolio } from "@/data/portfolio";
import type { ProjectCaseStudy } from "@/types/portfolio";
import { Title } from "@/components/motion/title";
import { LiveFeed } from "@/components/sections/live-feed";
import { ProjectArt } from "@/components/sections/project-art";
import { getLenis } from "@/lib/smooth-scroll";

const spring = { type: "spring", stiffness: 260, damping: 28 } as const;

export function Projects() {
  const [open, setOpen] = useState<ProjectCaseStudy | null>(null);
  const lastCard = useRef<HTMLButtonElement | null>(null);

  const close = () => {
    setOpen(null);
    getLenis()?.start();
  };

  return (
    <section id="projects" className="band" data-scene>
      <Title>Work you can open and try</Title>
      <LiveFeed />
      <div className="cards">
        {portfolio.projects.map((p) => (
          <motion.button
            key={p.id}
            type="button"
            layoutId={`card-${p.id}`}
            className="card"
            whileHover="hover"
            whileFocus="hover"
            whileTap={{ scale: 0.98 }}
            transition={spring}
            onClick={(e) => {
              lastCard.current = e.currentTarget;
              setOpen(p);
              getLenis()?.stop();
            }}
          >
            <ProjectArt kind={p.art} />
            <span className="cap">
              <strong>{p.name}</strong>
              <span>{p.tagline}</span>
              <em>Open case study</em>
            </span>
          </motion.button>
        ))}
      </div>

      <Dialog.Root open={open !== null} onOpenChange={(next) => !next && close()}>
        <AnimatePresence>
          {open ? (
            <Dialog.Portal forceMount>
              <Dialog.Overlay asChild forceMount>
                <motion.div className="shade" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} />
              </Dialog.Overlay>
              <div className="stagebox">
                <Dialog.Content
                  asChild
                  forceMount
                  aria-describedby={undefined}
                  onCloseAutoFocus={(e) => {
                    e.preventDefault();
                    lastCard.current?.focus({ preventScroll: true });
                  }}
                >
                  <motion.div className="dialog" layoutId={`card-${open.id}`} transition={spring} data-lenis-prevent>
                    <ProjectArt kind={open.art} />
                    <motion.div
                      className="body"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1, transition: { delay: 0.15 } }}
                      exit={{ opacity: 0, transition: { duration: 0.1 } }}
                    >
                      <Dialog.Title>{open.name}</Dialog.Title>
                      <h4>Problem</h4>
                      <p>{open.problem}</p>
                      <h4>What I built</h4>
                      <p>{open.solution}</p>
                      <h4>How it works</h4>
                      <p>{open.architecture}</p>
                      <h4>Features</h4>
                      <p>{open.features.join(", ")}</p>
                      <h4>Tools</h4>
                      <p>{open.techStack.join(", ")}</p>
                      <p className="row">
                        {open.liveUrl ? (
                          <a className="btn solid" href={open.liveUrl} target="_blank" rel="noopener noreferrer">
                            Visit live site
                          </a>
                        ) : null}
                        {open.githubUrl ? (
                          <a className="btn dark" href={open.githubUrl} target="_blank" rel="noopener noreferrer">
                            GitHub
                          </a>
                        ) : null}
                        <Dialog.Close className="btn dark">Close</Dialog.Close>
                      </p>
                    </motion.div>
                  </motion.div>
                </Dialog.Content>
              </div>
            </Dialog.Portal>
          ) : null}
        </AnimatePresence>
      </Dialog.Root>
    </section>
  );
}
