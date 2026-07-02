import { describe, expect, it } from "vitest";
import { avatarRewards, getRewardImage, getRewardImageFilter, getRewardOptions, stageRewardMeta } from "@/data/avatarRewards";

describe("avatar stage rewards", () => {
  it("offers two shoe designs in two colors after stage one", () => {
    const shoes = getRewardOptions(1);
    expect(shoes).toHaveLength(4);
    expect(new Set(shoes.map((reward) => reward.name))).toEqual(new Set(["รองเท้าผ้าใบ", "รองเท้าบูต"]));
    expect(new Set(shoes.map((reward) => reward.detail))).toEqual(new Set(["สีทอง", "สีฟ้า"]));
  });

  it("offers cat, rabbit, and bear after stage six", () => {
    expect(getRewardOptions(6).map((reward) => reward.name)).toEqual(["แมวน้อย", "กระต่ายน้อย", "หมีน้อย"]);
  });

  it("has unique rewards and one category for every stage", () => {
    expect(new Set(avatarRewards.map((reward) => reward.id)).size).toBe(avatarRewards.length);
    for (let stage = 1; stage <= 6; stage += 1) {
      const options = getRewardOptions(stage);
      expect(options.length).toBeGreaterThan(0);
      expect(options.every((reward) => reward.category === stageRewardMeta[stage].category)).toBe(true);
    }
  });

  it("uses generated image assets for every wearable and pet", () => {
    for (const reward of avatarRewards) {
      expect(getRewardImage(reward)).toMatch(/^\/assets\/avatar-rewards\/.+\.png$/);
      expect(getRewardImage(reward)).not.toContain("undefined");
    }
  });

  it("keeps pet colors natural and recolors wearable variants", () => {
    expect(getRewardImageFilter(getRewardOptions(6)[0])).toBeUndefined();
    expect(getRewardImageFilter(getRewardOptions(1)[1])).toContain("hue-rotate");
  });
});
