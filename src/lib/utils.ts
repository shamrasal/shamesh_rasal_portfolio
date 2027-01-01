import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { getLenis } from "@/lib/smooth-scroll";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function scrollToSection(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  const lenis = getLenis();
  if (lenis) lenis.scrollTo(el, { offset: -64 });
  else el.scrollIntoView({ block: "start" });
}
