"use client";

import Image from "next/image";
import { Check, Sparkles } from "lucide-react";
import { getRewardImage, getRewardImageFilter, getRewardOptions, stageRewardMeta, type AvatarRewardOption } from "@/data/avatarRewards";
import { useGameStore, type Avatar } from "@/store/gameStore";

function RewardCard({ reward, selected, onSelect }: { reward: AvatarRewardOption; selected: boolean; onSelect: () => void }) {
  return (
    <button
      type="button"
      onClick={onSelect}
      aria-pressed={selected}
      className={`relative min-h-36 rounded-3xl border-4 bg-white p-3 text-center shadow-soft transition-transform active:scale-95 ${selected ? "border-royal" : "border-white"}`}
    >
      {selected && <span className="absolute right-2 top-2 z-10 grid h-7 w-7 place-items-center rounded-full bg-royal text-white"><Check className="h-5 w-5" strokeWidth={3} /></span>}
      <span className="relative mx-auto block h-20 w-20 overflow-hidden rounded-2xl" style={{ backgroundColor: `${reward.color}38` }}>
        <Image
          src={getRewardImage(reward)}
          alt=""
          fill
          sizes="80px"
          className="object-contain p-1 drop-shadow-md"
          style={{ filter: getRewardImageFilter(reward) }}
        />
      </span>
      <strong className="mt-2 block leading-tight text-ink">{reward.name}</strong>
      <span className="mt-1 block text-sm font-bold text-ink/60">{reward.detail}</span>
    </button>
  );
}

export function AvatarRewardPicker({ stage }: { stage: number }) {
  const options = getRewardOptions(stage);
  const meta = stageRewardMeta[stage];
  const { avatar, setAvatar, equippedRewards, equipReward, rewardInventory } = useGameStore();
  const selectedId = equippedRewards[meta.category];
  const selectedReward = options.find((reward) => reward.id === selectedId);
  const avatars: Array<{ id: Avatar; label: string }> = [{ id: "girl", label: "เด็กผู้หญิง" }, { id: "boy", label: "เด็กผู้ชาย" }];

  return (
    <section className="mt-5 rounded-[2rem] bg-cream p-4 text-left" aria-labelledby="reward-picker-title">
      <div className="text-center">
        <span className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-sunshine text-coral"><Sparkles className="h-7 w-7" /></span>
        <p className="mt-2 text-sm font-black text-coral">รางวัลผ่านด่าน {stage}</p>
        <h2 id="reward-picker-title" className="text-2xl font-black text-royal">{meta.title}</h2>
        <p className="mt-1 text-sm font-bold text-ink/65">{meta.description}</p>
      </div>

      <div className="mt-4 flex items-center gap-3 rounded-3xl border-4 border-white bg-[#dff4ff] p-3 shadow-soft">
        <Image src={avatar === "girl" ? "/assets/avatar-girl.png" : "/assets/avatar-boy.png"} alt={avatar === "girl" ? "อวตารเด็กผู้หญิง" : "อวตารเด็กผู้ชาย"} width={160} height={160} className="h-24 w-24 shrink-0 rounded-2xl border-4 border-white object-cover" />
        <div className="min-w-0 flex-1">
          <p className="text-sm font-black text-royal">ลองรางวัลกับอวตาร</p>
          <div className="mt-2 grid grid-cols-2 gap-2">
            {avatars.map((option) => <button key={option.id} type="button" onClick={() => setAvatar(option.id)} aria-pressed={avatar === option.id} className={`min-h-11 rounded-xl px-2 text-xs font-black ${avatar === option.id ? "bg-royal text-white" : "bg-white text-ink"}`}>{option.label}</button>)}
          </div>
          <p className="mt-2 text-sm font-bold leading-snug text-ink/70">{selectedReward ? `เลือกแล้ว: ${selectedReward.name} ${selectedReward.detail}` : "แตะเลือกรางวัลด้านล่าง"}</p>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3">
        {options.map((reward) => <RewardCard key={reward.id} reward={reward} selected={selectedId === reward.id} onSelect={() => { if (rewardInventory.includes(reward.id)) equipReward(meta.category, reward.id); }} />)}
      </div>
    </section>
  );
}
