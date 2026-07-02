# ผจญภัยเมืองพยัญชนะไทย 44 ตัว

เว็บเกม PWA สำหรับเด็กอายุประมาณ 6 ขวบ เรียนรู้ชื่อและรูปร่างพยัญชนะไทยครบ 44 ตัว ผ่านเมืองแฟนตาซี 6 ด่าน เกมออกแบบให้เล่นบนมือถือและแท็บเล็ตเป็นหลัก ไม่มีการจับเวลา ไม่มีโฆษณา และเก็บความคืบหน้าไว้ในอุปกรณ์ด้วย `localStorage`

## จุดเด่น

- พยัญชนะครบ 44 ตัว แบ่งเป็น 6 ด่าน
- มินิเกม 3 แบบ: จับคู่ภาพ ฟังแล้วเลือก และลากตัวอักษรเข้าบ้าน
- ระบบดาวสูงสุด 44 ดวง ปลดล็อกประตูและรางวัลแต่งตัวอวตาร 6 หมวด
- ระบบทบทวนปรับน้ำหนักตามตัวที่ยังไม่แม่น
- อ่านออกเสียงภาษาไทยด้วย Web Speech API
- โหมดผู้ปกครอง เปิดด้วยการกดปุ่มโปรไฟล์ค้าง 2 วินาที
- ใบประกาศที่ใส่ชื่อและบันทึกเป็น PNG ได้
- รองรับ PWA, touch screen, keyboard focus และ reduced motion

## ติดตั้ง

ต้องมี Node.js 20 ขึ้นไป และ pnpm

```bash
pnpm install
```

## รันในโหมดพัฒนา

```bash
pnpm dev
```

เปิด [http://127.0.0.1:3000](http://127.0.0.1:3000)

## Build และรันแบบ production

```bash
pnpm build
pnpm start
```

## ทดสอบ

Unit test สำหรับการปลดล็อกด่านและ mastery:

```bash
pnpm test
```

Smoke test สำหรับเส้นทางโปรไฟล์ → ด่าน 1 → เปิดด่าน 2:

```bash
pnpm exec playwright install chromium
pnpm test:e2e
```

## โครงสร้างโปรเจกต์

```text
app/                 หน้า Next.js, metadata และ PWA manifest
components/game/     แผนที่ มินิเกม ทบทวน ผู้ปกครอง และใบประกาศ
components/ui/       ปุ่มและภาพสัญลักษณ์ที่ใช้ซ้ำ
data/                ข้อมูลพยัญชนะไทยครบ 44 ตัว
hooks/               เสียงภาษาไทยและ service worker
lib/                 กติกา mastery, review และการปลดล็อก
store/               Zustand store + localStorage
public/assets/       ภาพฉาก ตัวละคร และไอคอน PWA
public/reference/    ภาพอ้างอิงต้นฉบับ
tests/               Unit test และ Playwright smoke test
docs/plan.md         แผนการพัฒนา
```

## เปลี่ยนภาพและเสียง

- ภาพแผนที่: `public/assets/city-map.png`
- ภาพช้างน้อยและนกแก้ว: `public/assets/elephant-parrot-guides.png`
- อวตารเด็ก: `public/assets/avatar-girl.png` และ `public/assets/avatar-boy.png`
- ภาพอ้างอิง: `public/reference/game-map-reference.png`
- ไอคอน PWA: `public/assets/icon-192.png` และ `public/assets/icon-512.png`
- ข้อความอ่านออกเสียงแก้ได้ที่ `data/thaiAlphabet.ts`
- การตั้งค่าความเร็วและโทนเสียงแก้ได้ที่ `hooks/useThaiSpeech.ts`

Web Speech API จะใช้เสียงภาษาไทยที่มีในอุปกรณ์ หากอุปกรณ์ไม่มีเสียงภาษาไทย ปุ่มยังแสดงข้อความที่ต้องอ่านอย่างชัดเจนและเกมยังเล่นต่อได้

## Deploy

### Vercel

1. เชื่อม repository นี้กับ Vercel
2. เลือก Framework Preset เป็น Next.js
3. ใช้ Build Command `pnpm build`
4. Deploy ได้ทันที โดยไม่ต้องตั้งค่า API key

### โฮสต์ Node.js อื่น

รัน `pnpm build` แล้วใช้ `pnpm start` โดยเปิดพอร์ต `3000` หรือกำหนดผ่านตัวแปร `PORT`

## งานภาพ

ฉากเมืองและตัวละครคู่หูเป็นภาพต้นฉบับที่สร้างขึ้นสำหรับโปรเจกต์นี้ โดยใช้ภาพอ้างอิงเป็นแนวทางด้านโทนสี แสง และลำดับองค์ประกอบเท่านั้น
