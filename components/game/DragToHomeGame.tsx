"use client";

import { useEffect, useMemo } from "react";
import { DndContext, PointerSensor, TouchSensor, useDraggable, useDroppable, useSensor, useSensors, type DragEndEvent } from "@dnd-kit/core";
import { motion } from "framer-motion";
import { House } from "lucide-react";
import { getChoices } from "@/lib/gameLogic";
import type { ThaiLetter } from "@/data/thaiAlphabet";
import { useThaiSpeech } from "@/hooks/useThaiSpeech";

function LetterTile({ letter }: { letter: ThaiLetter }) {
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({ id: letter.char });
  return (
    <button
      ref={setNodeRef}
      style={{ transform: transform ? `translate3d(${transform.x}px, ${transform.y}px, 0)` : undefined }}
      {...listeners}
      {...attributes}
      className={`grid min-h-24 touch-none place-items-center rounded-3xl border-4 border-white bg-white text-5xl font-black text-royal shadow-toy ${isDragging ? "z-50 opacity-80" : ""}`}
      aria-label={`ลากตัวอักษร ${letter.char}`}
    >{letter.char}</button>
  );
}

function Home({ target, active }: { target: ThaiLetter; active: boolean }) {
  const { setNodeRef, isOver } = useDroppable({ id: `home-${target.char}` });
  return (
    <motion.div ref={setNodeRef} data-testid="letter-home" animate={{ scale: isOver ? 1.04 : 1 }} className={`mx-auto flex min-h-40 max-w-sm items-center justify-center gap-5 rounded-[2.5rem] border-[6px] border-white p-5 shadow-toy ${isOver || active ? "bg-sunshine" : "bg-[#f6c58d]"}`}>
      <div className="grid h-24 w-24 place-items-center rounded-3xl bg-white text-royal" aria-label="บ้านของตัวอักษร"><House className="h-16 w-16" strokeWidth={2.8} /></div>
      <div className="text-left"><p className="text-sm font-bold text-ink/70">บ้านของคำว่า</p><strong className="text-3xl text-ink">{target.word}</strong></div>
    </motion.div>
  );
}

type Props = { target: ThaiLetter; onSuccess: () => void; onGentle: () => void };

export function DragToHomeGame({ target, onSuccess, onGentle }: Props) {
  const choices = useMemo(() => getChoices(target), [target]);
  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 8 } }), useSensor(TouchSensor, { activationConstraint: { delay: 120, tolerance: 8 } }));
  const speak = useThaiSpeech();

  useEffect(() => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) window.speechSynthesis.cancel();
  }, [target.char]);

  const onDragEnd = ({ active, over }: DragEndEvent) => {
    if (!over) return;
    if (String(active.id) === target.char && String(over.id) === `home-${target.char}`) {
      speak(`${target.spoken} กลับบ้านแล้ว เก่งมาก`);
      onSuccess();
    } else {
      speak("เรามาช่วยกันหาคำตอบนะ");
      onGentle();
    }
  };

  return (
    <section className="space-y-6 text-center" aria-labelledby="drag-game-title">
      <div><p className="text-sm font-bold text-royal">เกมลากตัวอักษรเข้าบ้าน</p><h2 id="drag-game-title" className="mt-1 text-2xl font-black text-ink">ลากตัวอักษรให้กลับบ้าน</h2></div>
      <DndContext sensors={sensors} onDragEnd={onDragEnd}>
        <Home target={target} active={false} />
        <div className="grid grid-cols-3 gap-3">{choices.map((letter) => <LetterTile key={letter.char} letter={letter} />)}</div>
      </DndContext>
      <p className="text-sm font-bold text-ink/70">แตะค้างเล็กน้อยแล้วลากบนหน้าจอได้เลย</p>
    </section>
  );
}
