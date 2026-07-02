import { ArrowLeft } from "lucide-react";
import { useGameStore } from "@/store/gameStore";
import { SoundButton } from "./SoundButton";
import { StarCounter } from "./StarCounter";

export function GameHeader({ title, showBack = true }: { title: string; showBack?: boolean }) {
  const stars = useGameStore((state) => state.stars.length);
  const goTo = useGameStore((state) => state.goTo);
  return (
    <header className="sticky top-0 z-30 flex items-center justify-between gap-2 px-4 pb-3 pt-[max(1rem,env(safe-area-inset-top))]">
      {showBack ? (
        <button onClick={() => goTo("map")} className="grid h-12 w-12 shrink-0 place-items-center rounded-full border-2 border-white bg-white/90 text-ink shadow-soft" aria-label="กลับไปหน้าแผนที่">
          <ArrowLeft className="h-6 w-6" aria-hidden="true" />
        </button>
      ) : <span className="w-12" />}
      <h1 className="rounded-full border-2 border-white/70 bg-white/90 px-4 py-2 text-center text-base font-black text-ink shadow-soft sm:text-lg">{title}</h1>
      <div className="flex gap-2">
        <div className="hidden sm:block"><StarCounter count={stars} /></div>
        <SoundButton />
      </div>
    </header>
  );
}
