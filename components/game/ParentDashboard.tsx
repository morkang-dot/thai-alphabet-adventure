"use client";

import { useState } from "react";
import { ArrowLeft, BarChart3, RotateCcw, Star } from "lucide-react";
import { thaiAlphabet } from "@/data/thaiAlphabet";
import { useGameStore } from "@/store/gameStore";
import { PrimaryButton } from "@/components/ui/PrimaryButton";

export function ParentDashboard() {
  const { letterStats, stars, completedStages, goTo, resetProgress } = useGameStore();
  const [confirming, setConfirming] = useState(false);
  const mastered = thaiAlphabet.filter((letter) => (letterStats[letter.char]?.mastery ?? 0) >= 2);
  const review = thaiAlphabet.filter((letter) => (letterStats[letter.char]?.seen ?? 0) > 0 && (letterStats[letter.char]?.mastery ?? 0) < 2).slice(0, 12);
  return (
    <main className="min-h-dvh bg-cream px-4 pb-12 text-ink">
      <div className="mx-auto max-w-2xl pt-[max(1rem,env(safe-area-inset-top))]">
        <button onClick={() => goTo("map")} className="mb-6 flex min-h-12 items-center gap-2 rounded-full bg-white px-4 font-bold shadow-soft"><ArrowLeft className="h-5 w-5" /> กลับสู่เกม</button>
        <header className="mb-6"><p className="font-bold text-royal">พื้นที่สำหรับผู้ปกครอง</p><h1 className="text-3xl font-black">ภาพรวมการเรียนรู้</h1></header>
        <div className="grid grid-cols-3 gap-3">
          <article className="rounded-3xl bg-white p-4 text-center shadow-soft"><Star className="mx-auto mb-2 h-7 w-7 fill-sunshine text-sunshine" /><strong className="block text-2xl">{stars.length}</strong><span className="text-sm">ดาวรวม</span></article>
          <article className="rounded-3xl bg-white p-4 text-center shadow-soft"><BarChart3 className="mx-auto mb-2 h-7 w-7 text-royal" /><strong className="block text-2xl">{mastered.length}</strong><span className="text-sm">จำได้แม่น</span></article>
          <article className="rounded-3xl bg-white p-4 text-center shadow-soft"><span className="mb-2 block text-2xl font-black text-coral">{completedStages.length}</span><strong className="block text-2xl">/ 6</strong><span className="text-sm">ด่านสำเร็จ</span></article>
        </div>
        <section className="mt-6 rounded-3xl bg-white p-5 shadow-soft">
          <h2 className="text-xl font-black">ตัวที่ควรทบทวนวันนี้</h2>
          {review.length ? <div className="mt-4 flex flex-wrap gap-2">{review.map((letter) => <span key={letter.char} className="rounded-2xl bg-[#e8f3ff] px-4 py-2 text-lg font-black text-royal">{letter.char} {letter.word}</span>)}</div> : <p className="mt-3 font-bold text-ink/65">เริ่มเล่นสักด่าน แล้วเราจะจัดกลุ่มทบทวนให้เหมาะกับเด็ก</p>}
        </section>
        <section className="mt-6 rounded-3xl border-2 border-coral/30 bg-white p-5 shadow-soft">
          <h2 className="text-xl font-black">เริ่มความคืบหน้าใหม่</h2>
          <p className="mt-2 text-sm font-bold text-ink/65">ข้อมูลดาว ด่าน และความแม่นยำจะถูกล้างจากอุปกรณ์นี้</p>
          <PrimaryButton tone="coral" className="mt-4" onClick={() => setConfirming(true)}><span className="flex items-center gap-2"><RotateCcw className="h-5 w-5" /> รีเซ็ตความคืบหน้า</span></PrimaryButton>
        </section>
      </div>
      {confirming && <div className="fixed inset-0 z-50 grid place-items-center bg-[#17325c]/70 p-4" role="dialog" aria-modal="true" aria-labelledby="reset-title"><div className="w-full max-w-sm rounded-3xl bg-white p-6 text-center shadow-toy"><h2 id="reset-title" className="text-2xl font-black">เริ่มใหม่ทั้งหมดใช่ไหม?</h2><p className="mt-2 font-bold text-ink/70">การเปลี่ยนแปลงนี้ย้อนกลับไม่ได้</p><div className="mt-5 grid grid-cols-2 gap-3"><PrimaryButton tone="cream" onClick={() => setConfirming(false)}>ยังไม่รีเซ็ต</PrimaryButton><PrimaryButton tone="coral" onClick={resetProgress}>เริ่มใหม่</PrimaryButton></div></div></div>}
    </main>
  );
}
