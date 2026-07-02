"use client";

import Image from "next/image";
import { Sparkles } from "lucide-react";
import {
  getRewardById,
  getRewardImage,
  getRewardImageFilter,
  type AvatarRewardOption,
  type RewardCategory,
} from "@/data/avatarRewards";
import { useGameStore, type Avatar } from "@/store/gameStore";

const categories: RewardCategory[] = ["shoes", "top", "bottom", "bag", "accessory", "pet"];

const rewardPosition: Record<RewardCategory, string> = {
  bag: "right-[1%] top-[42%] h-[31%] w-[31%] z-10",
  bottom: "left-[32%] top-[57%] h-[28%] w-[36%] z-20",
  top: "left-[32%] top-[36%] h-[27%] w-[36%] z-30",
  shoes: "bottom-[2%] left-[32%] h-[18%] w-[36%] z-40",
  accessory: "left-[37%] top-[5%] h-[28%] w-[26%] z-50",
  pet: "bottom-[-1%] right-[-1%] h-[35%] w-[35%] z-50",
};

const categoryLabel: Record<RewardCategory, string> = {
  shoes: "รองเท้า",
  top: "เสื้อ",
  bottom: "ชุดท่อนล่าง",
  bag: "กระเป๋า",
  accessory: "ของแต่งตัว",
  pet: "เพื่อนตัวจิ๋ว",
};

function RewardLayer({ reward }: { reward: AvatarRewardOption }) {
  const position = reward.icon === "glasses"
    ? "left-[39%] top-[24%] h-[11%] w-[22%] z-50"
    : rewardPosition[reward.category];
  return (
    <div className={`pointer-events-none absolute ${position}`}>
      <Image
        src={getRewardImage(reward)}
        alt={reward.category === "pet" ? reward.name : `${reward.name}ที่สวมอยู่`}
        fill
        sizes="(max-width: 560px) 36vw, 190px"
        className="object-contain drop-shadow-lg"
        style={{ filter: getRewardImageFilter(reward) }}
      />
    </div>
  );
}

export function AvatarOutfitPreview() {
  const { avatar, setAvatar, equippedRewards } = useGameStore();
  const rewards = categories
    .map((category) => getRewardById(equippedRewards[category]))
    .filter((reward): reward is AvatarRewardOption => Boolean(reward));
  const avatars: Array<{ id: Avatar; label: string }> = [
    { id: "girl", label: "เด็กผู้หญิง" },
    { id: "boy", label: "เด็กผู้ชาย" },
  ];

  return (
    <section className="mb-5 rounded-[2.5rem] border-4 border-white bg-white p-4 text-center shadow-toy" aria-labelledby="final-outfit-title">
      <span className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-sunshine text-coral">
        <Sparkles className="h-7 w-7" aria-hidden="true" />
      </span>
      <p className="mt-2 text-sm font-black text-coral">ของรางวัลจากทุกการผจญภัย</p>
      <h2 id="final-outfit-title" className="text-3xl font-black leading-tight text-royal">ชุดฉลองครบ 6 ด่าน</h2>

      <div className="mt-4 grid grid-cols-2 gap-2" aria-label="เลือกอวตารเพื่อดูชุดรางวัล">
        {avatars.map((option) => (
          <button
            key={option.id}
            type="button"
            onClick={() => setAvatar(option.id)}
            aria-pressed={avatar === option.id}
            className={`min-h-12 rounded-2xl px-3 font-black transition-transform active:scale-95 ${avatar === option.id ? "bg-royal text-white" : "bg-[#e7f1ff] text-royal"}`}
          >
            {option.label}
          </button>
        ))}
      </div>

      <div className="relative mx-auto mt-4 aspect-square w-full max-w-[430px] overflow-hidden rounded-[2rem] bg-skyplay" aria-label={`อวตาร${avatar === "girl" ? "เด็กผู้หญิง" : "เด็กผู้ชาย"}สวมรางวัลครบทุกด่าน`}>
        <Image
          src={avatar === "girl" ? "/assets/avatar-rewards/avatar-girl-fullbody-v1.png" : "/assets/avatar-rewards/avatar-boy-fullbody-v1.png"}
          alt={avatar === "girl" ? "อวตารเด็กผู้หญิงเต็มตัว" : "อวตารเด็กผู้ชายเต็มตัว"}
          fill
          sizes="(max-width: 560px) calc(100vw - 56px), 430px"
          className="object-cover"
          priority
        />
        {rewards.map((reward) => <RewardLayer key={reward.id} reward={reward} />)}
      </div>

      <div className="mt-4 grid grid-cols-2 gap-2 text-left">
        {rewards.map((reward) => (
          <div key={reward.id} className="rounded-2xl bg-cream px-3 py-2">
            <span className="block text-xs font-black text-coral">{categoryLabel[reward.category]}</span>
            <strong className="block text-sm leading-snug text-ink">{reward.name} · {reward.detail}</strong>
          </div>
        ))}
      </div>
    </section>
  );
}
