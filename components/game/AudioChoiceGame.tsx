"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Volume2 } from "lucide-react";
import { getChoices } from "@/lib/gameLogic";
import type { ThaiLetter } from "@/data/thaiAlphabet";
import { useThaiSpeech } from "@/hooks/useThaiSpeech";
import { useGameStore } from "@/store/gameStore";

type Props = { target: ThaiLetter; onSuccess: () => void; onGentle: () => void };

export function AudioChoiceGame({ target, onSuccess, onGentle }: Props) {
  const speak = useThaiSpeech();
  const recordListen = useGameStore((state) => state.recordListen);
  const choices = getChoices(target);
  const retryTimer = useRef<number | null>(null);
  const listen = () => { recordListen(target.char); speak(target.spoken); };

  useEffect(() => {
    const id = window.setTimeout(listen, 250);
    return () => {
      window.clearTimeout(id);
      if (retryTimer.current) window.clearTimeout(retryTimer.current);
      if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    };
  }, [target.char]); // eslint-disable-line react-hooks/exhaustive-deps

  const choose = (letter: ThaiLetter) => {
    if (letter.char === target.char) { speak(`ใช่เลย ${target.spoken}`); onSuccess(); }
    else {
      speak("นกแก้วจะช่วยอ่านให้อีกครั้งนะ");
      onGentle();
      if (retryTimer.current) window.clearTimeout(retryTimer.current);
      retryTimer.current = window.setTimeout(listen, 350);
    }
  };

  return (
    <section className="space-y-6 text-center" aria-labelledby="audio-game-title">
      <div>
        <p className="text-sm font-bold text-royal">เกมฟังแล้วเลือก</p>
        <h2 id="audio-game-title" className="mt-1 text-2xl font-black text-ink">ฟังให้ดี แล้วเลือกตัวอักษร</h2>
      </div>
      <motion.button whileTap={{ scale: .94 }} onClick={listen} className="mx-auto grid h-28 w-28 place-items-center rounded-full border-[6px] border-white bg-sunshine text-royal shadow-toy" aria-label={`ฟังเสียง ${target.spoken}`}>
        <Volume2 className="h-14 w-14" strokeWidth={2.8} aria-hidden="true" />
      </motion.button>
      <p className="font-bold text-ink">กดลำโพงเพื่อฟังซ้ำได้เสมอ</p>
      <div className="grid grid-cols-3 gap-3">
        {choices.map((letter) => (
          <motion.button key={letter.char} whileTap={{ scale: .92 }} onClick={() => choose(letter)} className="grid min-h-32 place-items-center rounded-3xl border-4 border-white bg-white text-6xl font-black text-royal shadow-toy focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-royal" aria-label={`ตัวอักษร ${letter.char}`}>
            {letter.char}
          </motion.button>
        ))}
      </div>
    </section>
  );
}
