import { describe, expect, it } from "vitest";
import { buildReviewQueue, emptyStats, getUnlockedStage, isStageUnlocked, reviewWeight, updateMastery } from "@/lib/gameLogic";

describe("stage unlocking", () => {
  it("opens only stage one at the beginning", () => {
    expect(isStageUnlocked(1, [])).toBe(true);
    expect(isStageUnlocked(2, [])).toBe(false);
  });

  it("opens the next door after the previous stage is complete", () => {
    expect(isStageUnlocked(2, [1])).toBe(true);
    expect(isStageUnlocked(3, [1])).toBe(false);
    expect(getUnlockedStage([1, 2, 3])).toBe(4);
  });
});

describe("mastery and smart review", () => {
  it("raises mastery after repeated correct answers", () => {
    const once = updateMastery(emptyStats(), true);
    const twice = updateMastery(once, true);
    const three = updateMastery(twice, true);
    expect(once.mastery).toBe(1);
    expect(twice.mastery).toBe(2);
    expect(three.mastery).toBe(3);
  });

  it("gives more review weight after a miss", () => {
    const strong = updateMastery(updateMastery(emptyStats(), true), true);
    const needsHelp = updateMastery(emptyStats(), false);
    expect(reviewWeight(needsHelp)).toBeGreaterThan(reviewWeight(strong));
  });

  it("puts the letter needing help near the front", () => {
    const stats = { "จ": { ...emptyStats(), seen: 3, misses: 3 } };
    expect(buildReviewQueue(1, stats, 5).some((letter) => letter.char === "จ")).toBe(true);
  });
});
