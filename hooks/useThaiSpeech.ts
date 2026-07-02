"use client";

import { useCallback } from "react";
import { useGameStore } from "@/store/gameStore";

export function useThaiSpeech() {
  const soundOn = useGameStore((state) => state.soundOn);

  return useCallback((text: string) => {
    if (!soundOn || typeof window === "undefined" || !("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "th-TH";
    utterance.rate = 0.72;
    utterance.pitch = 1.08;
    const thaiVoice = window.speechSynthesis.getVoices().find((voice) => voice.lang.toLowerCase().startsWith("th"));
    if (thaiVoice) utterance.voice = thaiVoice;
    window.speechSynthesis.speak(utterance);
  }, [soundOn]);
}
