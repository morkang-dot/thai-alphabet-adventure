import { beforeEach, describe, expect, it } from "vitest";
import { useGameStore } from "@/store/gameStore";

describe("avatar reward progress", () => {
  beforeEach(() => {
    localStorage.clear();
    useGameStore.setState({ completedStages: [], rewardInventory: [], equippedRewards: {}, screen: "review" });
  });

  it("unlocks every shoe choice after stage one is complete", () => {
    useGameStore.getState().completeStage(1);
    const state = useGameStore.getState();
    expect(state.completedStages).toContain(1);
    expect(state.rewardInventory).toHaveLength(4);
    expect(state.screen).toBe("summary");
  });

  it("equips only a reward that has been unlocked", () => {
    useGameStore.getState().equipReward("shoes", "shoes-sneaker-gold");
    expect(useGameStore.getState().equippedRewards.shoes).toBeUndefined();

    useGameStore.getState().completeStage(1);
    useGameStore.getState().equipReward("shoes", "shoes-sneaker-gold");
    expect(useGameStore.getState().equippedRewards.shoes).toBe("shoes-sneaker-gold");
  });
});
