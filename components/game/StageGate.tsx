"use client";

import { motion } from "framer-motion";
import { LockKeyhole, Sparkles } from "lucide-react";
import { stageNames } from "@/data/thaiAlphabet";

export function StageGate({ stage, unlocked, completed, onOpen }: { stage: number; unlocked: boolean; completed: boolean; onOpen: () => void }) {
  return (
    <motion.button
      whileHover={unlocked ? { scale: 1.03 } : undefined}
      whileTap={unlocked ? { scale: .96 } : undefined}
      onClick={onOpen}
      disabled={!unlocked}
      className={`flex min-h-20 w-full items-center gap-3 rounded-3xl border-4 border-white p-3 text-left shadow-toy focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-white ${unlocked ? "bg-sunshine text-ink" : "bg-[#7b6c8f] text-white"}`}
      aria-label={unlocked ? `เปิดด่าน ${stage} ${stageNames[stage - 1]}` : `ด่าน ${stage} ยังล็อกอยู่`}
    >
      <span className={`grid h-14 w-14 shrink-0 place-items-center rounded-2xl ${completed ? "bg-[#76d896]" : unlocked ? "bg-white" : "bg-[#534861]"}`}>
        {unlocked ? <Sparkles className="h-8 w-8 text-royal" aria-hidden="true" /> : <LockKeyhole className="h-7 w-7" aria-hidden="true" />}
      </span>
      <span><span className="block text-sm font-bold opacity-75">ด่าน {stage}</span><strong className="block text-lg leading-tight">{stageNames[stage - 1]}</strong></span>
    </motion.button>
  );
}
