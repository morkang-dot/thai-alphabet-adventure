"use client";

import { motion } from "framer-motion";
import { RotateCcw } from "lucide-react";
import { getChoices } from "@/lib/gameLogic";
import type { ThaiLetter } from "@/data/thaiAlphabet";
import { useThaiSpeech } from "@/hooks/useThaiSpeech";
import { useGameStore } from "@/store/gameStore";
import { PictureIcon } from "@/components/ui/PictureIcon";

type Props = { target: ThaiLetter; onSuccess: () => void; onGentle: () => void };

export function PictureMatchGame({ target, onSuccess, onGentle }: Props) {
  const speak = useThaiSpeech();
  const recordListen = useGameStore((state) => state.recordListen);
  const choices = getChoices(target);
  const listen = () => { recordListen(target.char); speak(target.spoken); };

  const choose = (letter: ThaiLetter) => {
    if (letter.char === target.char) {
      speak(`${target.spoken} เก่งมาก`);
      onSuccess();
    } else {
      speak("เกือบถูกแล้ว ลองฟังอีกครั้งนะ");
      onGentle();
    }
  };

  return (
    <section className="space-y-5 text-center" aria-labelledby="picture-game-title">
      <div>
        <p className="text-sm font-bold text-royal">เกมจับคู่ตัวอักษรกับภาพ</p>
        <h2 id="picture-game-title" className="mt-1 text-2xl font-black text-ink">ภาพไหนเป็นคำของตัวนี้?</h2>
      </div>
      <motion.div key={target.char} initial={{ scale: .72, rotate: -4 }} animate={{ scale: 1, rotate: 0 }} className="mx-auto grid h-36 w-36 place-items-center rounded-[2.2rem] border-[6px] border-white bg-sunshine text-8xl font-black text-royal shadow-toy">
        {target.char}
      </motion.div>
      <button onClick={listen} className="mx-auto flex min-h-12 items-center gap-2 rounded-full bg-white px-5 py-2 font-bold text-royal shadow-soft" aria-label={`ฟังเสียง ${target.spoken} อีกครั้ง`}>
        <RotateCcw className="h-5 w-5" aria-hidden="true" /> ฟังอีกครั้ง
      </button>
      <div className="grid grid-cols-3 gap-3">
        {choices.map((letter) => (
          <motion.button
            whileTap={{ scale: .93 }}
            key={letter.char}
            onClick={() => choose(letter)}
            className="flex min-h-32 flex-col items-center justify-center gap-2 rounded-3xl border-4 border-white bg-white/95 p-3 text-ink shadow-toy focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-royal"
            aria-label={letter.word}
          >
            <span className="grid h-16 w-16 place-items-center rounded-2xl text-royal" style={{ backgroundColor: letter.color }}><PictureIcon name={letter.icon} /></span>
            <strong className="text-base">{letter.word}</strong>
          </motion.button>
        ))}
      </div>
    </section>
  );
}
