import * as React from "react";
import { cn } from "@/lib/utils";

export function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      className={cn(
        "flex h-12 w-full border-2 border-white/40 bg-transparent px-4 py-2 text-base text-white placeholder:text-zinc-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white",
        className,
      )}
      {...props}
    />
  );
}
