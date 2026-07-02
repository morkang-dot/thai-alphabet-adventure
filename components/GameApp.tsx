"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Backpack, Castle, ChevronRight, Gift, Sparkles, Star } from "lucide-react";
import { gentleMessages, praiseMessages, stageLetters, stageNames, thaiAlphabet } from "@/data/thaiAlphabet";
import { stageRewardMeta } from "@/data/avatarRewards";
import { isStageUnlocked } from "@/lib/gameLogic";
import { useGameStore, type Avatar, type Backpack as BackpackType } from "@/store/gameStore";
import { useServiceWorker } from "@/hooks/useServiceWorker";
import { PrimaryButton } from "@/components/ui/PrimaryButton";
import { GameHeader } from "@/components/game/GameHeader";
import { SoundButton } from "@/components/game/SoundButton";
import { StarCounter } from "@/components/game/StarCounter";
import { StageGate } from "@/components/game/StageGate";
import { PictureMatchGame } from "@/components/game/PictureMatchGame";
import { AudioChoiceGame } from "@/components/game/AudioChoiceGame";
import { DragToHomeGame } from "@/components/game/DragToHomeGame";
import { ReviewEngine } from "@/components/game/ReviewEngine";
import { ParentDashboard } from "@/components/game/ParentDashboard";
import { Certificate } from "@/components/game/Certificate";
import { AvatarRewardPicker } from "@/components/game/AvatarRewardPicker";
import { AvatarOutfitPreview } from "@/components/game/AvatarOutfitPreview";

const screenMotion = { initial: { opacity: 0, y: 18 }, animate: { opacity: 1, y: 0 }, exit: { opacity: 0, y: -16 } };

function SplashScreen() {
  const goTo = useGameStore((state) => state.goTo);
  const hasProfile = useGameStore((state) => Boolean(state.childName));
  return (
    <motion.main {...screenMotion} className="relative mx-auto min-h-dvh max-w-[560px] overflow-hidden bg-skyplay text-center shadow-2xl">
      <Image src="/assets/city-map.png" alt="เมืองพยัญชนะสีสันสดใสและประตูหกด่าน" fill priority className="object-cover object-center" />
      <div className="absolute inset-0 bg-[#1258c8]/20" />
      <div className="relative flex min-h-dvh flex-col px-5 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-[max(2rem,env(safe-area-inset-top))]">
        <div className="mx-auto rounded-[2rem] border-4 border-white bg-white/95 px-5 py-4 shadow-toy">
          <p className="font-black text-coral">เกมเรียนรู้แสนสนุก</p>
          <h1 className="text-4xl font-black leading-tight text-royal">ผจญภัยเมือง<br />พยัญชนะไทย</h1>
          <div className="mt-2 inline-flex items-center gap-2 rounded-full bg-coral px-4 py-1.5 text-lg font-black text-white"><Star className="h-5 w-5 fill-sunshine text-sunshine" /> 44 ตัว</div>
        </div>
        <div className="mt-auto overflow-hidden rounded-[2rem] border-4 border-white bg-white shadow-toy">
          <Image src="/assets/elephant-parrot-guides.png" alt="ช้างน้อยนักผจญภัยและนกแก้วผู้ช่วยกำลังโบกมือ" width={1200} height={900} className="aspect-[4/3] w-full object-cover" priority />
        </div>
        <PrimaryButton full className="mt-5 text-2xl" onClick={() => goTo(hasProfile ? "map" : "profile")}>เริ่มผจญภัย <ChevronRight className="ml-1 inline h-7 w-7" /></PrimaryButton>
      </div>
    </motion.main>
  );
}

function ProfileScreen() {
  const state = useGameStore();
  const [name, setName] = useState(state.childName);
  const [avatar, setAvatar] = useState<Avatar>(state.avatar);
  const [backpack, setBackpack] = useState<BackpackType>(state.backpack);
  const colors: Array<{ id: BackpackType; label: string; className: string }> = [
    { id: "sunshine", label: "เหลืองสดใส", className: "bg-sunshine" },
    { id: "ocean", label: "ฟ้าทะเล", className: "bg-skyplay" },
    { id: "berry", label: "ชมพูเบอร์รี", className: "bg-coral" },
  ];
  return (
    <motion.main {...screenMotion} className="mx-auto min-h-dvh max-w-[560px] bg-cream px-5 pb-10 pt-[max(1.5rem,env(safe-area-inset-top))]">
      <div className="mb-5 overflow-hidden rounded-[2rem] border-4 border-white shadow-soft"><Image src="/assets/elephant-parrot-guides.png" alt="คู่หูช้างน้อยและนกแก้ว" width={1200} height={900} className="aspect-[2/1] w-full object-cover object-[center_34%]" /></div>
      <header className="text-center"><p className="font-bold text-royal">เตรียมกระเป๋าให้พร้อม</p><h1 className="text-3xl font-black text-ink">สร้างนักผจญภัย</h1></header>
      <label className="mt-5 block font-black text-ink">ชื่อเล่น<input value={name} onChange={(event) => setName(event.target.value)} maxLength={20} placeholder="พิมพ์ชื่อของหนู" className="mt-2 min-h-14 w-full rounded-2xl border-[3px] border-[#b9c9df] bg-white px-4 text-xl outline-none placeholder:text-ink/35 focus:border-royal" /></label>
      <fieldset className="mt-5"><legend className="font-black text-ink">เลือกอวตาร</legend><div className="mt-2 grid grid-cols-2 gap-3">{(["girl", "boy"] as Avatar[]).map((option) => <button key={option} onClick={() => setAvatar(option)} className={`overflow-hidden rounded-3xl border-4 bg-white p-2 shadow-soft ${avatar === option ? "border-royal" : "border-white"}`} aria-pressed={avatar === option}><Image src={option === "girl" ? "/assets/avatar-girl.png" : "/assets/avatar-boy.png"} alt={option === "girl" ? "อวตารเด็กผู้หญิงนักผจญภัย" : "อวตารเด็กผู้ชายนักผจญภัย"} width={512} height={512} className="aspect-square w-full rounded-2xl object-cover" /><strong className="mt-2 block text-lg text-ink">{option === "girl" ? "เด็กผู้หญิง" : "เด็กผู้ชาย"}</strong></button>)}</div></fieldset>
      <fieldset className="mt-5"><legend className="font-black text-ink">สีกระเป๋าเป้</legend><div className="mt-2 grid grid-cols-3 gap-3">{colors.map((color) => <button key={color.id} onClick={() => setBackpack(color.id)} className={`min-h-20 rounded-2xl border-4 ${color.className} ${backpack === color.id ? "border-royal" : "border-white"}`} aria-label={color.label} aria-pressed={backpack === color.id}><Backpack className="mx-auto h-8 w-8 text-ink" /></button>)}</div></fieldset>
      <PrimaryButton full className="mt-6" disabled={!name.trim()} onClick={() => state.setProfile(name.trim(), avatar, backpack)}>พร้อมแล้ว ไปที่แผนที่</PrimaryButton>
    </motion.main>
  );
}

function MapScreen() {
  const { stars, completedStages, startStage, goTo, childName, avatar } = useGameStore();
  const holdTimer = useRef<number | null>(null);
  const nextGateRef = useRef<HTMLDivElement | null>(null);
  const mapScrollRef = useRef<HTMLDivElement | null>(null);
  const nextStage = Math.min(completedStages.length + 1, 6);
  const openParent = () => { holdTimer.current = window.setTimeout(() => goTo("parent"), 2000); };
  const cancelParent = () => { if (holdTimer.current) window.clearTimeout(holdTimer.current); };
  const positions = ["top-[74%] left-[7%]", "top-[61%] right-[5%]", "top-[48%] left-[12%]", "top-[37%] right-[7%]", "top-[26%] left-[14%]", "top-[15%] right-[8%]"];
  useEffect(() => {
    const timer = window.setTimeout(() => {
      if (!nextGateRef.current || !mapScrollRef.current) return;
      const targetTop = nextGateRef.current.offsetTop - mapScrollRef.current.clientHeight * 0.42;
      mapScrollRef.current.scrollTop = Math.max(0, targetTop);
      nextGateRef.current.querySelector("button")?.focus({ preventScroll: true });
    }, 500);
    return () => window.clearTimeout(timer);
  }, [nextStage]);
  return (
    <motion.main {...screenMotion} className="mx-auto min-h-dvh max-w-[560px] bg-skyplay shadow-2xl">
      <div className="sticky top-0 z-40 flex items-center justify-between gap-2 bg-[#168fd3] px-4 py-3 pt-[max(.75rem,env(safe-area-inset-top))] shadow-soft"><button onPointerDown={openParent} onPointerUp={cancelParent} onPointerLeave={cancelParent} className="grid h-12 w-12 shrink-0 place-items-center overflow-hidden rounded-full border-2 border-white bg-white text-royal" aria-label={`โปรไฟล์ของ ${childName} กดค้างสองวินาทีเพื่อเปิดโหมดผู้ปกครอง`}><Image src={avatar === "girl" ? "/assets/avatar-girl.png" : "/assets/avatar-boy.png"} alt="" width={96} height={96} className="h-full w-full object-cover" /></button><StarCounter count={stars.length} /><SoundButton /></div>
      <div ref={mapScrollRef} className="h-[calc(100dvh-72px)] overflow-y-auto overscroll-contain">
        <div className="relative mx-auto h-[1680px] overflow-hidden">
          <Image src="/assets/city-map.png" alt="แผนที่เมืองพยัญชนะพร้อมประตูหกด่าน" fill priority className="object-cover object-center" />
          <div className="absolute left-1/2 top-4 -translate-x-1/2"><StarCounter count={stars.length} /></div>
          <div className="absolute left-4 right-4 top-24 rounded-3xl border-4 border-white bg-white/[.94] p-4 text-center shadow-toy"><p className="font-bold text-coral">ภารกิจวันนี้</p><h1 className="text-2xl font-black text-royal">เก็บดาวให้ครบ 44 ดวง</h1></div>
          {[1, 2, 3, 4, 5, 6].map((stage, index) => <div ref={stage === nextStage ? nextGateRef : undefined} key={stage} className={`absolute w-[76%] ${positions[index]}`}><StageGate stage={stage} unlocked={isStageUnlocked(stage, completedStages)} completed={completedStages.includes(stage)} onOpen={() => startStage(stage)} /></div>)}
          {stars.length === 44 && <div className="absolute bottom-7 left-5 right-5"><PrimaryButton full onClick={() => goTo("castle")}><Castle className="mr-2 inline h-6 w-6" /> เข้าปราสาทพยัญชนะ</PrimaryButton></div>}
        </div>
      </div>
    </motion.main>
  );
}

function StageIntroScreen() {
  const { activeStage, goTo } = useGameStore();
  const letters = stageLetters[activeStage - 1];
  return (
    <motion.main {...screenMotion} className="mx-auto min-h-dvh max-w-[560px] bg-[#dff4ff] pb-10">
      <GameHeader title={`ด่าน ${activeStage} · ${stageNames[activeStage - 1]}`} />
      <div className="px-5">
        <div className="overflow-hidden rounded-[2rem] border-4 border-white shadow-toy"><Image src="/assets/elephant-parrot-guides.png" alt="ช้างน้อยและนกแก้วแนะนำภารกิจ" width={1200} height={900} className="aspect-[4/3] w-full object-cover" /></div>
        <div className="relative -mt-5 rounded-[2rem] border-4 border-white bg-white p-5 text-center shadow-soft"><p className="font-bold text-coral">ช้างน้อยบอกว่า</p><h1 className="mt-1 text-2xl font-black text-ink">ตามหาดาวของตัวอักษรเหล่านี้กัน!</h1><div className="mt-4 flex flex-wrap justify-center gap-2">{letters.map((letter) => <span key={letter.char} className="grid h-14 w-14 place-items-center rounded-2xl bg-[#e7f1ff] text-3xl font-black text-royal">{letter.char}</span>)}</div></div>
        <PrimaryButton full className="mt-5" onClick={() => goTo("mission")}>เริ่มภารกิจ</PrimaryButton>
      </div>
    </motion.main>
  );
}

function MissionScreen() {
  const { activeStage, recordAnswer, goTo } = useGameStore();
  const letters = stageLetters[activeStage - 1];
  const [index, setIndex] = useState(0);
  const [message, setMessage] = useState<string | null>(null);
  const [newStar, setNewStar] = useState(false);
  const target = letters[index];
  const mode = index % 3;

  const success = () => {
    const result = recordAnswer(target.char, true);
    setNewStar(result.newStar);
    setMessage(praiseMessages[(target.char.codePointAt(0)! + index) % praiseMessages.length]);
    window.setTimeout(() => {
      setMessage(null); setNewStar(false);
      if (index + 1 >= letters.length) goTo("review"); else setIndex((value) => value + 1);
    }, 900);
  };
  const gentle = () => { recordAnswer(target.char, false); setMessage(gentleMessages[index % gentleMessages.length]); window.setTimeout(() => setMessage(null), 1100); };
  return (
    <motion.main {...screenMotion} className="mx-auto min-h-dvh max-w-[560px] bg-[#dff4ff] pb-10">
      <GameHeader title={`ด่าน ${activeStage} · ข้อ ${index + 1}/${letters.length}`} />
      <div className="px-4"><div className="mb-5 h-3 overflow-hidden rounded-full bg-white shadow-inner"><motion.div className="h-full bg-coral" animate={{ width: `${((index + 1) / letters.length) * 100}%` }} /></div><div className="rounded-[2rem] border-4 border-white bg-white/[.92] p-5 shadow-soft">{mode === 0 ? <PictureMatchGame target={target} onSuccess={success} onGentle={gentle} /> : mode === 1 ? <AudioChoiceGame target={target} onSuccess={success} onGentle={gentle} /> : <DragToHomeGame target={target} onSuccess={success} onGentle={gentle} />}</div></div>
      <AnimatePresence>{message && <motion.div initial={{ opacity: 0, scale: .7, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0 }} className="fixed inset-x-4 bottom-6 z-50 mx-auto max-w-md rounded-3xl border-4 border-white bg-sunshine p-5 text-center text-xl font-black text-ink shadow-toy" role="status">{newStar && <Star className="mx-auto mb-2 h-10 w-10 fill-white text-white" />} {message}</motion.div>}</AnimatePresence>
    </motion.main>
  );
}

function ReviewScreen() {
  const { activeStage, setReviewScore, completeStage } = useGameStore();
  return <motion.main {...screenMotion} className="mx-auto min-h-dvh max-w-[560px] bg-[#dff4ff] pb-10"><GameHeader title={`ทบทวนท้ายด่าน ${activeStage}`} /><div className="px-4 pt-5"><div className="rounded-[2rem] border-4 border-white bg-white p-5 shadow-soft"><ReviewEngine stage={activeStage} onPassed={(score) => { setReviewScore(score); completeStage(activeStage); }} /></div></div></motion.main>;
}

function SummaryScreen() {
  const { activeStage, reviewScore, stars, completedStages, equippedRewards, goTo, startStage } = useGameStore();
  const stageStarCount = stageLetters[activeStage - 1].filter((letter) => stars.includes(letter.char)).length;
  const isLast = activeStage === 6;
  const rewardChosen = Boolean(equippedRewards[stageRewardMeta[activeStage].category]);
  return (
    <motion.main {...screenMotion} className="mx-auto min-h-dvh max-w-[560px] bg-[#dff4ff] pb-10">
      <GameHeader title="สรุปภารกิจ" showBack={false} />
      <div className="px-5 text-center">
        <motion.div initial={{ scale: .7 }} animate={{ scale: 1 }} className="rounded-[2.5rem] border-4 border-white bg-white p-5 shadow-toy">
          <Sparkles className="mx-auto h-16 w-16 text-sunshine" />
          <p className="mt-2 font-bold text-coral">ผ่านด่าน {activeStage} แล้ว</p>
          <h1 className="text-3xl font-black text-royal">ประตูเปิดแล้ว!</h1>
          <div className="mt-5 grid grid-cols-3 gap-3">
            <div className="rounded-2xl bg-[#fff4be] p-3"><strong className="block text-2xl">{stageStarCount}</strong><span className="text-sm font-bold">ดาวด่านนี้</span></div>
            <div className="rounded-2xl bg-[#e3f3ff] p-3"><strong className="block text-2xl">{reviewScore}/5</strong><span className="text-sm font-bold">ทบทวน</span></div>
            <div className="rounded-2xl bg-[#e7f7e8] p-3"><Gift className="mx-auto h-7 w-7 text-royal" /><span className="text-sm font-bold">รางวัลใหม่</span></div>
          </div>
          <AvatarRewardPicker stage={activeStage} />
        </motion.div>
        <div className="mt-5 space-y-3">
          {isLast ? <PrimaryButton full disabled={!rewardChosen} onClick={() => goTo("castle")}><Castle className="mr-2 inline h-6 w-6" /> {rewardChosen ? "ไปยังปราสาทสุดท้าย" : "เลือกรางวัลก่อน"}</PrimaryButton> : <PrimaryButton full disabled={!rewardChosen} onClick={() => startStage(activeStage + 1)}>{rewardChosen ? `ไปด่าน ${activeStage + 1}` : "เลือกรางวัลก่อน"}</PrimaryButton>}
          <PrimaryButton full tone="cream" disabled={!rewardChosen} onClick={() => goTo("map")}>กลับไปดูแผนที่</PrimaryButton>
        </div>
        <p className="mt-4 text-xs font-bold text-ink/50">เปิดแล้ว {completedStages.length} จาก 6 ด่าน</p>
      </div>
    </motion.main>
  );
}

function CastleScreen() {
  const { stars, completedStages, equippedRewards, goTo } = useGameStore();
  const outfitReady = completedStages.length === 6
    && (["shoes", "top", "bottom", "bag", "accessory", "pet"] as const).every((category) => Boolean(equippedRewards[category]));
  return (
    <motion.main {...screenMotion} className="mx-auto min-h-dvh max-w-[560px] bg-[#dff4ff] pb-10"><GameHeader title="ปราสาทพยัญชนะไทย" /><div className="px-4"><div className="relative mb-5 overflow-hidden rounded-[2.5rem] border-4 border-white shadow-toy"><Image src="/assets/city-map.png" alt="ปราสาทพยัญชนะไทยที่ปลดล็อกแล้ว" width={864} height={1844} priority className="aspect-[4/3] w-full object-cover object-top" /><div className="absolute inset-x-4 bottom-4 rounded-2xl bg-white/95 p-3 text-center"><h1 className="text-2xl font-black text-royal">{stars.length === 44 ? "รวบรวมครบ 44 ดวงแล้ว!" : `เก็บแล้ว ${stars.length} จาก 44 ดวง`}</h1></div></div>{outfitReady && <AvatarOutfitPreview />}{stars.length === 44 ? <Certificate /> : <div className="rounded-3xl bg-white p-6 text-center shadow-soft"><p className="font-bold text-ink/75">กลับไปเก็บดาวที่ยังรออยู่ แล้วปราสาทจะสว่างเต็มที่</p><PrimaryButton className="mt-4" onClick={() => goTo("map")}>กลับสู่แผนที่</PrimaryButton></div>}</div></motion.main>
  );
}

export function GameApp() {
  const { screen, hydrated, setHydrated } = useGameStore();
  useServiceWorker();
  useEffect(() => { if (!hydrated) setHydrated(true); }, [hydrated, setHydrated]);
  if (!hydrated) return <main className="grid min-h-dvh place-items-center bg-skyplay text-xl font-black text-white">กำลังเปิดประตูเมือง…</main>;
  if (screen === "parent") return <ParentDashboard />;
  const screens = { splash: <SplashScreen />, profile: <ProfileScreen />, map: <MapScreen />, intro: <StageIntroScreen />, mission: <MissionScreen />, review: <ReviewScreen />, summary: <SummaryScreen />, castle: <CastleScreen /> };
  return <AnimatePresence mode="wait">{screens[screen as keyof typeof screens]}</AnimatePresence>;
}
