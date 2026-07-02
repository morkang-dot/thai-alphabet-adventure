import { stageLetters, thaiAlphabet, type ThaiLetter } from "@/data/thaiAlphabet";

export type LetterStats = {
  seen: number;
  correct: number;
  misses: number;
  listens: number;
  streak: number;
  mastery: 0 | 1 | 2 | 3;
};

export const emptyStats = (): LetterStats => ({
  seen: 0,
  correct: 0,
  misses: 0,
  listens: 0,
  streak: 0,
  mastery: 0,
});

export function updateMastery(stats: LetterStats, isCorrect: boolean): LetterStats {
  const next = {
    ...stats,
    seen: stats.seen + 1,
    correct: stats.correct + (isCorrect ? 1 : 0),
    misses: stats.misses + (isCorrect ? 0 : 1),
    streak: isCorrect ? stats.streak + 1 : 0,
  };
  const ratio = next.correct / Math.max(1, next.seen);
  const mastery = next.streak >= 3 && ratio >= 0.8 ? 3 : next.streak >= 2 && ratio >= 0.65 ? 2 : next.correct >= 1 ? 1 : 0;
  return { ...next, mastery: mastery as LetterStats["mastery"] };
}

export function getUnlockedStage(completedStages: number[]): number {
  const contiguous = [1, 2, 3, 4, 5, 6].find((stage) => !completedStages.includes(stage));
  return contiguous ?? 6;
}

export function isStageUnlocked(stage: number, completedStages: number[]): boolean {
  return stage === 1 || completedStages.includes(stage - 1);
}

export function reviewWeight(stats?: LetterStats): number {
  if (!stats) return 5;
  return Math.max(1, 6 + stats.misses * 2 + stats.listens - stats.mastery * 2 - stats.streak);
}

export function buildReviewQueue(
  stage: number,
  stats: Record<string, LetterStats>,
  count = 5,
): ThaiLetter[] {
  const pool = stageLetters[stage - 1] ?? thaiAlphabet;
  const ranked = [...pool].sort((a, b) => reviewWeight(stats[b.char]) - reviewWeight(stats[a.char]));
  return Array.from({ length: count }, (_, index) => ranked[index % ranked.length]);
}

export function getChoices(target: ThaiLetter, count = 3): ThaiLetter[] {
  const others = thaiAlphabet
    .filter((letter) => letter.char !== target.char)
    .sort((a, b) => Math.abs(a.char.codePointAt(0)! - target.char.codePointAt(0)!) - Math.abs(b.char.codePointAt(0)! - target.char.codePointAt(0)!))
    .slice(0, count - 1);
  const options = [target, ...others];
  const offset = target.char.codePointAt(0)! % options.length;
  return [...options.slice(offset), ...options.slice(0, offset)];
}
