"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, Volume2 } from "lucide-react";
import { buildReviewQueue, getChoices } from "@/lib/gameLogic";
import { useGameStore } from "@/store/gameStore";
import { useThaiSpeech } from "@/hooks/useThaiSpeech";
import { PrimaryButton } from "@/components/ui/PrimaryButton";

export function ReviewEngine({ stage, onPassed }: { stage: number; onPassed: (score: number) => void }) {
  const stats = useGameStore((state) => state.letterStats);
  const recordAnswer = useGameStore((state) => state.recordAnswer);
  const queue = useMemo(() => buildReviewQueue(stage, stats, 5), [stage]); // queue intentionally locks for one review round
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [retry, setRetry] = useState(false);
  const speak = useThaiSpeech();
  const target = queue[index];

  const answer = (char: string) => {
    const correct = char === target.char;
    recordAnswer(target.char, correct);
    if (correct) setScore((value) => value + 1);
    if (index === 4) setIndex(5); else setIndex((value) => value + 1);
  };

  if (index >= 5) {
    if (score >= 3 || retry) return (
      <motion.div initial={{ scale: .8 }} animate={{ scale: 1 }} className="space-y-5 text-center">
        <CheckCircle2 className="mx-auto h-24 w-24 fill-[#85dd9d] text-white" />
        <h2 className="text-3xl font-black text-ink">ประตูพร้อมเปิดแล้ว!</h2>
        <p className="font-bold text-ink/75">ทบทวนครบ 5 ข้อ เก็บความมั่นใจใส่กระเป๋าแล้ว</p>
        <PrimaryButton onClick={() => onPassed(Math.max(score, 3))}>เปิดประตูด่านถัดไป</PrimaryButton>
      </motion.div>
    );
    return (
      <div className="space-y-5 text-center">
        <h2 className="text-2xl font-black text-ink">เก่งมากที่ลองนะ</h2>
        <p className="font-bold text-ink/75">เรามาทบทวนอีกนิด แล้วเปิดประตูไปด้วยกัน!</p>
        <PrimaryButton onClick={() => setRetry(true)}>ทบทวนแบบง่ายกับนกแก้ว</PrimaryButton>
      </div>
    );
  }

  return (
    <section className="space-y-6 text-center">
      <div><p className="text-sm font-bold text-royal">ทบทวนเร็ว {index + 1} / 5</p><h2 className="text-2xl font-black text-ink">ตัวไหนคือ “{target.spoken}”</h2></div>
      <button onClick={() => speak(target.spoken)} className="mx-auto grid h-20 w-20 place-items-center rounded-full border-4 border-white bg-sunshine text-royal shadow-toy" aria-label={`ฟัง ${target.spoken}`}><Volume2 className="h-10 w-10" /></button>
      <div className="grid grid-cols-3 gap-3">{getChoices(target).map((letter) => (
        <button key={letter.char} onClick={() => answer(letter.char)} className="min-h-28 rounded-3xl border-4 border-white bg-white text-5xl font-black text-royal shadow-toy">{letter.char}</button>
      ))}</div>
    </section>
  );
}
