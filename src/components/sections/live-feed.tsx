"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useAnimationFrame, useInView, useMotionValue } from "framer-motion";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

const W = 600;
const H = 220;
const MAX = 90;
const toY = (value: number) => H - 14 - (value / 100) * (H - 28);

export function LiveFeed() {
  const box = useRef<HTMLDivElement>(null);
  const seen = useInView(box);
  const reducedMotion = useReducedMotion();
  const [rate, setRate] = useState(12);
  const [choice, setChoice] = useState<boolean | null>(null);
  const playing = choice ?? !reducedMotion;

  const line = useMotionValue("");
  const area = useMotionValue("");
  const dotY = useMotionValue(H / 2);
  const latest = useRef<HTMLElement>(null);
  const received = useRef<HTMLElement>(null);
  const feed = useRef<{ values: number[]; last: number; count: number; kick: number }>({
    values: [],
    last: 0,
    count: 0,
    kick: 0,
  });

  const draw = () => {
    const { values, count } = feed.current;
    const now = values[values.length - 1];
    const path = values
      .map((v, i) => `${i ? "L" : "M"}${((i / (MAX - 1)) * (W - 12)).toFixed(1)} ${toY(v).toFixed(1)}`)
      .join("");
    line.set(path);
    area.set(`${path}L${W - 12} ${H}L0 ${H}Z`);
    dotY.set(toY(now));
    if (latest.current) latest.current.textContent = now.toFixed(1);
    if (received.current) received.current.textContent = count.toLocaleString("en-IN");
  };

  useEffect(() => {
    feed.current.values = Array.from(
      { length: MAX },
      (_, i) => 50 + Math.sin(i / 7) * 13 + Math.sin(i / 2.3) * 4,
    );
    draw();
    // Only the first picture is drawn here. The frame loop draws the rest.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useAnimationFrame((time) => {
    const f = feed.current;
    if (!playing || !seen || !f.values.length || time - f.last < 1000 / rate) return;
    f.last = time;
    const prev = f.values[MAX - 1];
    const next = prev + (Math.random() - 0.5) * 9 + (50 - prev) * 0.05 + f.kick;
    f.kick *= 0.45;
    f.values = [...f.values.slice(1), Math.min(97, Math.max(4, next))];
    f.count += 1;
    draw();
  });

  return (
    <div className="feed" ref={box}>
      <div className="feedtop">
        <h3>Try a live feed</h3>
        <p>This is the kind of work I do with SSE and sockets. The data here is simulated in your browser.</p>
        <dl>
          <div><dt>Latest value</dt><dd ref={latest}>50.0</dd></div>
          <div><dt>Updates received</dt><dd ref={received}>0</dd></div>
        </dl>
        <label htmlFor="feed-rate">Updates per second: {rate}</label>
        <input id="feed-rate" type="range" min="1" max="60" value={rate} onChange={(e) => setRate(Number(e.target.value))} />
        <p className="row">
          <button
            type="button"
            className="btn solid"
            onClick={() => {
              feed.current.kick = 26;
              setChoice(true);
            }}
          >
            Send a spike
          </button>
          <button type="button" className="btn" onClick={() => setChoice(!playing)}>
            {playing ? "Pause" : "Play"}
          </button>
        </p>
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" role="img" aria-label="Simulated live line chart">
        {[1, 2, 3].map((k) => <path key={k} className="gridline" d={`M0 ${(H / 4) * k}H${W}`} />)}
        <motion.path className="area" d={area} />
        <motion.path className="line" d={line} />
        <motion.rect className="dot" x={W - 17} y={-5} width="10" height="10" style={{ y: dotY }} />
      </svg>
    </div>
  );
}
