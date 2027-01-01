"use client";

import { useState } from "react";
import { portfolio } from "@/data/portfolio";
import { runTerminalCommand, type TerminalLine } from "@/utils/terminal";
import { GlassCard } from "@/components/ui/glass-card";

export function DeveloperTerminal() {
  const [input, setInput] = useState("");
  const [lines, setLines] = useState<TerminalLine[]>([
    { type: "output", text: "Welcome. Type `help` to explore this portfolio." },
  ]);

  const submit = () => {
    const trimmed = input.trim();
    if (!trimmed) return;
    const next: TerminalLine[] = [
      ...lines,
      { type: "input", text: `> ${trimmed}` },
      ...runTerminalCommand(trimmed, portfolio),
    ];
    if (trimmed.toLowerCase() === "clear") {
      setLines([]);
    } else {
      setLines(next);
    }
    setInput("");
  };

  return (
    <GlassCard className="font-mono text-sm">
      <div className="mb-3 text-zinc-300">Developer terminal</div>
      <div className="h-48 overflow-y-auto space-y-1 whitespace-pre-wrap text-white" data-lenis-prevent aria-live="polite">
        {lines.map((line, i) => (
          <p
            key={`${line.type}-${i}`}
            className={
              line.type === "error"
                ? "text-red-400"
                : line.type === "input"
                  ? "text-[#8fb0ff]"
                  : "text-white"
            }
          >
            {line.text}
          </p>
        ))}
      </div>
      <div className="mt-3 flex gap-2">
        <span className="text-[#8fb0ff]">$</span>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") submit();
          }}
          className="min-w-0 flex-1 border-b-2 border-white/40 bg-transparent text-base text-white outline-none focus:border-white"
          aria-label="Terminal command input"
          placeholder="help"
        />
      </div>
    </GlassCard>
  );
}
