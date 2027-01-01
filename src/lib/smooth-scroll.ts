import type Lenis from "lenis";

// The one Lenis instance, so dialogs and links can control scrolling.
let instance: Lenis | null = null;

export function setLenis(next: Lenis | null) {
  instance = next;
}

export function getLenis() {
  return instance;
}
