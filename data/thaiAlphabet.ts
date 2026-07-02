export type PictureIcon =
  | "bird" | "egg" | "bottle" | "cow" | "person" | "bell" | "worm"
  | "disc" | "music" | "link" | "tree" | "crown" | "anchor" | "layers"
  | "book" | "shell" | "user" | "baby" | "turtle" | "bag" | "shield"
  | "flag" | "mouse" | "leaf" | "fish" | "bee" | "door" | "tray"
  | "tooth" | "ship" | "horse" | "sparkles" | "boat" | "monkey"
  | "gem" | "building" | "tiger" | "box" | "bowl" | "owl";

export type ThaiLetter = {
  char: string;
  word: string;
  spoken: string;
  stage: number;
  icon: PictureIcon;
  color: string;
};

const raw: Array<[string, string, number, PictureIcon]> = [
  ["ก", "ไก่", 1, "bird"], ["ข", "ไข่", 1, "egg"], ["ฃ", "ขวด", 1, "bottle"],
  ["ค", "ควาย", 1, "cow"], ["ฅ", "คน", 1, "person"], ["ฆ", "ระฆัง", 1, "bell"],
  ["ง", "งู", 1, "worm"], ["จ", "จาน", 1, "disc"],
  ["ฉ", "ฉิ่ง", 2, "music"], ["ช", "ช้าง", 2, "cow"], ["ซ", "โซ่", 2, "link"],
  ["ฌ", "เฌอ", 2, "tree"], ["ญ", "หญิง", 2, "person"], ["ฎ", "ชฎา", 2, "crown"],
  ["ฏ", "ปฏัก", 2, "anchor"],
  ["ฐ", "ฐาน", 3, "layers"], ["ฑ", "มณโฑ", 3, "crown"], ["ฒ", "ผู้เฒ่า", 3, "user"],
  ["ณ", "เณร", 3, "user"], ["ด", "เด็ก", 3, "baby"], ["ต", "เต่า", 3, "turtle"],
  ["ถ", "ถุง", 3, "bag"], ["ท", "ทหาร", 3, "shield"],
  ["ธ", "ธง", 4, "flag"], ["น", "หนู", 4, "mouse"], ["บ", "ใบไม้", 4, "leaf"],
  ["ป", "ปลา", 4, "fish"], ["ผ", "ผึ้ง", 4, "bee"], ["ฝ", "ฝา", 4, "door"],
  ["พ", "พาน", 4, "tray"], ["ฟ", "ฟัน", 4, "tooth"], ["ภ", "สำเภา", 4, "ship"],
  ["ม", "ม้า", 4, "horse"],
  ["ย", "ยักษ์", 5, "sparkles"], ["ร", "เรือ", 5, "boat"], ["ล", "ลิง", 5, "monkey"],
  ["ว", "แหวน", 5, "gem"], ["ศ", "ศาลา", 5, "building"], ["ษ", "ฤๅษี", 5, "user"],
  ["ส", "เสือ", 5, "tiger"], ["ห", "หีบ", 5, "box"],
  ["ฬ", "จุฬา", 6, "crown"], ["อ", "อ่าง", 6, "bowl"], ["ฮ", "นกฮูก", 6, "owl"],
];

const colors = ["#ffcb3d", "#63c7ef", "#ff7c73", "#9d76e7", "#6dcc9a", "#f39940"];

export const thaiAlphabet: ThaiLetter[] = raw.map(([char, word, stage, icon], index) => ({
  char,
  word,
  spoken: `${char}อ ${word}`,
  stage,
  icon,
  color: colors[index % colors.length],
}));

export const stageLetters = Array.from({ length: 6 }, (_, index) =>
  thaiAlphabet.filter((letter) => letter.stage === index + 1),
);

export const stageNames = [
  "สวนดาวแรกพบ",
  "หอคอยเสียงใส",
  "ทางช้างเผือก",
  "นครของวิเศษ",
  "สะพานสายรุ้ง",
  "ปราสาทพยัญชนะ",
];

export const praiseMessages = [
  "เก่งมากเลย!",
  "ใช่เลย!",
  "จำได้แม่นมาก!",
  "เยี่ยมที่สุด!",
  "ช้างน้อยภูมิใจมาก!",
  "ได้ดาวเพิ่มแล้ว!",
  "นักผจญภัยตัวจริง!",
];

export const gentleMessages = [
  "เกือบถูกแล้ว ลองฟังอีกครั้งนะ",
  "ไม่เป็นไร ค่อย ๆ คิดก็ได้",
  "นกแก้วจะช่วยอ่านให้อีกครั้งนะ",
  "เรามาช่วยกันหาคำตอบนะ",
];
