import { Star } from "lucide-react";

export function StarCounter({ count }: { count: number }) {
  return (
    <div className="flex min-h-12 items-center gap-2 rounded-full border-2 border-white/80 bg-royal px-4 py-2 text-white shadow-soft" aria-label={`เก็บดาวแล้ว ${count} จาก 44 ดวง`}>
      <Star className="h-7 w-7 fill-sunshine text-sunshine" aria-hidden="true" />
      <strong className="text-lg tabular-nums">{count} / 44</strong>
    </div>
  );
}
