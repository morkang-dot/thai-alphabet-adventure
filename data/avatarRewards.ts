export type RewardCategory = "shoes" | "top" | "bottom" | "bag" | "accessory" | "pet";

export type RewardIcon = "shoes" | "shirt" | "skirt" | "pants" | "bag" | "glasses" | "headband" | "cat" | "rabbit" | "bear";

export type AvatarRewardOption = {
  id: string;
  stage: number;
  category: RewardCategory;
  name: string;
  detail: string;
  icon: RewardIcon;
  color: string;
  accent: string;
};

export const stageRewardMeta: Record<number, { category: RewardCategory; title: string; description: string }> = {
  1: { category: "shoes", title: "เลือกรองเท้าคู่ใหม่", description: "มี 2 แบบ แบบละ 2 สี ใส่ได้กับอวตารทั้งสองคน" },
  2: { category: "top", title: "เลือกเสื้อนักผจญภัย", description: "เลือกสีเสื้อตัวโปรดสำหรับการเดินทางด่านต่อไป" },
  3: { category: "bottom", title: "เลือกกระโปรงหรือกางเกง", description: "อวตารเด็กผู้หญิงและเด็กผู้ชายเลือกใส่ได้ทุกแบบ" },
  4: { category: "bag", title: "เลือกกระเป๋าคู่ใจ", description: "เก็บดาวและของสำคัญไว้ในกระเป๋าใบโปรด" },
  5: { category: "accessory", title: "เลือกของแต่งตัว", description: "เติมความเก๋ด้วยแว่นตาหรือที่คาดผม" },
  6: { category: "pet", title: "เลือกเพื่อนสัตว์เลี้ยง", description: "พาแมว กระต่าย หรือหมีไปผจญภัยด้วยกัน" },
};

export const avatarRewards: AvatarRewardOption[] = [
  { id: "shoes-sneaker-gold", stage: 1, category: "shoes", name: "รองเท้าผ้าใบ", detail: "สีทอง", icon: "shoes", color: "#FFD84D", accent: "#F59E0B" },
  { id: "shoes-sneaker-blue", stage: 1, category: "shoes", name: "รองเท้าผ้าใบ", detail: "สีฟ้า", icon: "shoes", color: "#67C6F5", accent: "#1565C0" },
  { id: "shoes-boot-gold", stage: 1, category: "shoes", name: "รองเท้าบูต", detail: "สีทอง", icon: "shoes", color: "#FFD84D", accent: "#F59E0B" },
  { id: "shoes-boot-blue", stage: 1, category: "shoes", name: "รองเท้าบูต", detail: "สีฟ้า", icon: "shoes", color: "#67C6F5", accent: "#1565C0" },

  { id: "top-sunshine", stage: 2, category: "top", name: "เสื้อแสงแดด", detail: "สีเหลือง", icon: "shirt", color: "#FFD84D", accent: "#F59E0B" },
  { id: "top-ocean", stage: 2, category: "top", name: "เสื้อทะเล", detail: "สีฟ้า", icon: "shirt", color: "#67C6F5", accent: "#1565C0" },
  { id: "top-coral", stage: 2, category: "top", name: "เสื้อปะการัง", detail: "สีชมพู", icon: "shirt", color: "#FF8A7A", accent: "#E94F37" },
  { id: "top-forest", stage: 2, category: "top", name: "เสื้อป่า", detail: "สีเขียว", icon: "shirt", color: "#8ED8B7", accent: "#238B67" },

  { id: "bottom-skirt-coral", stage: 3, category: "bottom", name: "กระโปรงพลิ้ว", detail: "สีชมพู", icon: "skirt", color: "#FF8A7A", accent: "#E94F37" },
  { id: "bottom-skirt-lavender", stage: 3, category: "bottom", name: "กระโปรงดาว", detail: "สีม่วง", icon: "skirt", color: "#C4A1FF", accent: "#7251B5" },
  { id: "bottom-pants-blue", stage: 3, category: "bottom", name: "กางเกงคล่องตัว", detail: "สีฟ้า", icon: "pants", color: "#67C6F5", accent: "#1565C0" },
  { id: "bottom-pants-sand", stage: 3, category: "bottom", name: "กางเกงนักสำรวจ", detail: "สีทราย", icon: "pants", color: "#EBCB8B", accent: "#A66721" },

  { id: "bag-sunshine", stage: 4, category: "bag", name: "กระเป๋าดวงอาทิตย์", detail: "สีเหลือง", icon: "bag", color: "#FFD84D", accent: "#F59E0B" },
  { id: "bag-ocean", stage: 4, category: "bag", name: "กระเป๋าคลื่นทะเล", detail: "สีฟ้า", icon: "bag", color: "#67C6F5", accent: "#1565C0" },
  { id: "bag-berry", stage: 4, category: "bag", name: "กระเป๋าเบอร์รี", detail: "สีชมพู", icon: "bag", color: "#FF8A7A", accent: "#E94F37" },

  { id: "accessory-glasses-blue", stage: 5, category: "accessory", name: "แว่นตานักคิด", detail: "สีฟ้า", icon: "glasses", color: "#67C6F5", accent: "#1565C0" },
  { id: "accessory-glasses-gold", stage: 5, category: "accessory", name: "แว่นตาดาว", detail: "สีทอง", icon: "glasses", color: "#FFD84D", accent: "#F59E0B" },
  { id: "accessory-headband-coral", stage: 5, category: "accessory", name: "ที่คาดผมโบ", detail: "สีชมพู", icon: "headband", color: "#FF8A7A", accent: "#E94F37" },
  { id: "accessory-headband-lavender", stage: 5, category: "accessory", name: "ที่คาดผมดาว", detail: "สีม่วง", icon: "headband", color: "#C4A1FF", accent: "#7251B5" },

  { id: "pet-cat", stage: 6, category: "pet", name: "แมวน้อย", detail: "ขี้อ้อนและว่องไว", icon: "cat", color: "#FFD19A", accent: "#B86718" },
  { id: "pet-rabbit", stage: 6, category: "pet", name: "กระต่ายน้อย", detail: "หูยาวและร่าเริง", icon: "rabbit", color: "#F6D7F0", accent: "#B65A9A" },
  { id: "pet-bear", stage: 6, category: "pet", name: "หมีน้อย", detail: "อบอุ่นและกล้าหาญ", icon: "bear", color: "#D9B38C", accent: "#80502B" },
];

export const getRewardOptions = (stage: number) => avatarRewards.filter((reward) => reward.stage === stage);

export const getRewardById = (id: string | undefined) => avatarRewards.find((reward) => reward.id === id);

const rewardAssetMap: Record<Exclude<RewardIcon, "shoes">, string> = {
  shirt: "/assets/avatar-rewards/top-shirt.png",
  skirt: "/assets/avatar-rewards/bottom-skirt.png",
  pants: "/assets/avatar-rewards/bottom-pants.png",
  bag: "/assets/avatar-rewards/bag.png",
  glasses: "/assets/avatar-rewards/accessory-glasses.png",
  headband: "/assets/avatar-rewards/accessory-headband.png",
  cat: "/assets/avatar-rewards/pet-cat.png",
  rabbit: "/assets/avatar-rewards/pet-rabbit.png",
  bear: "/assets/avatar-rewards/pet-bear.png",
};

const rewardHueByColor: Record<string, number> = {
  "#FFD84D": 0,
  "#67C6F5": 155,
  "#FF8A7A": 315,
  "#8ED8B7": 82,
  "#C4A1FF": 205,
  "#EBCB8B": 12,
};

export function getRewardImage(reward: AvatarRewardOption) {
  if (reward.icon === "shoes") {
    return reward.id.includes("boot")
      ? "/assets/avatar-rewards/shoes-boot.png"
      : "/assets/avatar-rewards/shoes-sneaker.png";
  }
  return rewardAssetMap[reward.icon];
}

export function getRewardImageFilter(reward: AvatarRewardOption) {
  if (reward.category === "pet") return undefined;
  const hue = rewardHueByColor[reward.color] ?? 0;
  return `hue-rotate(${hue}deg) saturate(1.04)`;
}
