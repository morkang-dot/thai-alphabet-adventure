"use client";

import { useRef, useState } from "react";
import { Download, Medal, Star } from "lucide-react";
import { toPng } from "html-to-image";
import { useGameStore } from "@/store/gameStore";
import { PrimaryButton } from "@/components/ui/PrimaryButton";

export function Certificate() {
  const childName = useGameStore((state) => state.childName);
  const [name, setName] = useState(childName);
  const [saving, setSaving] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const save = async () => {
    if (!ref.current) return;
    setSaving(true);
    try {
      const dataUrl = await toPng(ref.current, { cacheBust: true, pixelRatio: 2 });
      const link = document.createElement("a");
      link.download = "ใบประกาศ-ผจญภัยเมืองพยัญชนะ.png";
      link.href = dataUrl;
      link.click();
    } finally { setSaving(false); }
  };

  return (
    <section className="space-y-5">
      <div ref={ref} className="relative overflow-hidden rounded-[2rem] border-[10px] border-sunshine bg-white p-6 text-center shadow-toy">
        <div className="absolute inset-0 bg-[url('/assets/city-map.png')] bg-cover bg-center opacity-15" />
        <div className="relative">
          <div className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-sunshine"><Medal className="h-12 w-12 text-royal" /></div>
          <p className="mt-4 text-sm font-black tracking-wide text-coral">ใบประกาศนักผจญภัย</p>
          <h2 className="text-3xl font-black text-royal">เมืองพยัญชนะไทย</h2>
          <p className="mt-4 font-bold text-ink/70">ขอมอบให้แก่</p>
          <p className="my-3 min-h-12 border-b-2 border-royal/30 text-3xl font-black text-ink">{name || "นักผจญภัยตัวน้อย"}</p>
          <p className="font-bold leading-relaxed text-ink/75">ผู้รวบรวมดาวพยัญชนะครบ 44 ดวง<br />ด้วยความตั้งใจและความกล้าหาญ</p>
          <div className="mt-5 flex justify-center gap-2">{[1, 2, 3, 4, 5].map((n) => <Star key={n} className="h-7 w-7 fill-sunshine text-sunshine" />)}</div>
        </div>
      </div>
      <label className="block rounded-2xl bg-white p-4 font-bold text-ink shadow-soft">ชื่อบนใบประกาศ<input value={name} onChange={(event) => setName(event.target.value)} maxLength={30} className="mt-2 min-h-12 w-full rounded-xl border-2 border-[#b6c9e8] px-4 text-lg outline-none focus:border-royal" /></label>
      <PrimaryButton full onClick={save} disabled={saving}><span className="flex items-center justify-center gap-2"><Download className="h-5 w-5" /> {saving ? "กำลังเตรียมภาพ…" : "บันทึกใบประกาศเป็น PNG"}</span></PrimaryButton>
    </section>
  );
}
