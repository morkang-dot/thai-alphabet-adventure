import { Volume2, VolumeX } from "lucide-react";
import { useGameStore } from "@/store/gameStore";

export function SoundButton() {
  const soundOn = useGameStore((state) => state.soundOn);
  const toggleSound = useGameStore((state) => state.toggleSound);
  const Icon = soundOn ? Volume2 : VolumeX;
  return (
    <button
      onClick={toggleSound}
      className="grid h-12 w-12 place-items-center rounded-full border-2 border-white bg-sunshine text-ink shadow-soft focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-white"
      aria-label={soundOn ? "ปิดเสียง" : "เปิดเสียง"}
    >
      <Icon className="h-6 w-6" aria-hidden="true" />
    </button>
  );
}
