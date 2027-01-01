import { describe, expect, it } from "vitest";
import { stageFromTops } from "@/lib/scene-store";

describe("stageFromTops", () => {
  const h = 1000;

  it("is 0 at the top of the page", () => {
    expect(stageFromTops([0, 1000, 3000, 5000, 7000], h)).toBe(0);
  });

  it("moves between two sections while one scrolls in", () => {
    const value = stageFromTops([-500, 500, 2500, 4500, 6500], h);
    expect(value).toBeGreaterThan(0);
    expect(value).toBeLessThan(1);
  });

  it("reaches the last stage at the bottom", () => {
    expect(stageFromTops([-7000, -6000, -4000, -2000, 0], h)).toBe(4);
  });
});
