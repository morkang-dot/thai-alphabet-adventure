"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { getRewardById, getRewardOptions, type RewardCategory } from "@/data/avatarRewards";
import { emptyStats, updateMastery, type LetterStats } from "@/lib/gameLogic";

export type Avatar = "girl" | "boy";
export type Backpack = "sunshine" | "ocean" | "berry";
export type Screen = "splash" | "profile" | "map" | "intro" | "mission" | "review" | "summary" | "castle" | "parent";

type GameState = {
  hydrated: boolean;
  screen: Screen;
  childName: string;
  avatar: Avatar;
  backpack: Backpack;
  soundOn: boolean;
  activeStage: number;
  letterStats: Record<string, LetterStats>;
  stars: string[];
  completedStages: number[];
  rewardInventory: string[];
  equippedRewards: Partial<Record<RewardCategory, string>>;
  reviewScore: number;
  setHydrated: (value: boolean) => void;
  goTo: (screen: Screen) => void;
  setProfile: (name: string, avatar: Avatar, backpack: Backpack) => void;
  setAvatar: (avatar: Avatar) => void;
  toggleSound: () => void;
  startStage: (stage: number) => void;
  recordAnswer: (char: string, correct: boolean) => { newStar: boolean };
  recordListen: (char: string) => void;
  setReviewScore: (score: number) => void;
  completeStage: (stage: number) => void;
  equipReward: (category: RewardCategory, rewardId: string) => void;
  resetProgress: () => void;
};

const progressDefaults = {
  letterStats: {} as Record<string, LetterStats>,
  stars: [] as string[],
  completedStages: [] as number[],
  rewardInventory: [] as string[],
  equippedRewards: {} as Partial<Record<RewardCategory, string>>,
  reviewScore: 0,
};

export const useGameStore = create<GameState>()(
  persist(
    (set, get) => ({
      hydrated: false,
      screen: "splash",
      childName: "",
      avatar: "girl",
      backpack: "sunshine",
      soundOn: true,
      activeStage: 1,
      ...progressDefaults,
      setHydrated: (hydrated) => set({ hydrated }),
      goTo: (screen) => set({ screen }),
      setProfile: (childName, avatar, backpack) => set({ childName, avatar, backpack, screen: "map" }),
      setAvatar: (avatar) => set({ avatar }),
      toggleSound: () => set((state) => ({ soundOn: !state.soundOn })),
      startStage: (activeStage) => set({ activeStage, screen: "intro", reviewScore: 0 }),
      recordAnswer: (char, correct) => {
        const state = get();
        const current = state.letterStats[char] ?? emptyStats();
        const nextStats = updateMastery(current, correct);
        const newStar = correct && !state.stars.includes(char);
        set({
          letterStats: { ...state.letterStats, [char]: nextStats },
          stars: newStar ? [...state.stars, char] : state.stars,
        });
        return { newStar };
      },
      recordListen: (char) => set((state) => {
        const current = state.letterStats[char] ?? emptyStats();
        return { letterStats: { ...state.letterStats, [char]: { ...current, listens: current.listens + 1 } } };
      }),
      setReviewScore: (reviewScore) => set({ reviewScore }),
      completeStage: (stage) => set((state) => {
        const unlockedIds = getRewardOptions(stage).map((reward) => reward.id);
        return {
          completedStages: state.completedStages.includes(stage) ? state.completedStages : [...state.completedStages, stage],
          rewardInventory: Array.from(new Set([...state.rewardInventory, ...unlockedIds])),
          screen: "summary",
        };
      }),
      equipReward: (category, rewardId) => set((state) => {
        const reward = getRewardById(rewardId);
        if (!reward || reward.category !== category || !state.rewardInventory.includes(rewardId)) return state;
        return { equippedRewards: { ...state.equippedRewards, [category]: rewardId } };
      }),
      resetProgress: () => set({ ...progressDefaults, screen: "profile", childName: "" }),
    }),
    {
      name: "thai-alphabet-adventure-progress",
      partialize: ({ hydrated: _hydrated, ...state }) => state,
      onRehydrateStorage: () => (state) => state?.setHydrated(true),
    },
  ),
);
