import { expect, test, type Page } from "@playwright/test";

async function dragLetterHome(page: Page, label: string) {
  const source = page.getByRole("button", { name: label, exact: true });
  const target = page.getByTestId("letter-home");
  const sourceBox = await source.boundingBox();
  const targetBox = await target.boundingBox();
  if (!sourceBox || !targetBox) throw new Error("ไม่พบตำแหน่งสำหรับลากตัวอักษรเข้าบ้าน");
  await page.mouse.move(sourceBox.x + sourceBox.width / 2, sourceBox.y + sourceBox.height / 2);
  await page.mouse.down();
  await page.mouse.move(targetBox.x + targetBox.width / 2, targetBox.y + targetBox.height / 2, { steps: 12 });
  await page.mouse.up();
}

test("เลือกโปรไฟล์ เล่นด่าน 1 และเปิดประตูด่าน 2", async ({ page }) => {
  test.setTimeout(90_000);
  const browserErrors: string[] = [];
  page.on("console", (message) => { if (message.type() === "error") browserErrors.push(message.text()); });
  page.on("pageerror", (error) => browserErrors.push(error.message));
  await page.goto("/");
  await page.getByRole("button", { name: "เริ่มผจญภัย" }).click();
  await page.getByPlaceholder("พิมพ์ชื่อของหนู").fill("มะลิ");
  await page.getByRole("button", { name: "เด็กผู้หญิง" }).click();
  await page.getByRole("button", { name: "พร้อมแล้ว ไปที่แผนที่" }).click();
  await page.getByRole("button", { name: /เปิดด่าน 1/ }).click();
  await page.getByRole("button", { name: "เริ่มภารกิจ" }).click();

  await page.getByRole("button", { name: "ไก่", exact: true }).click();
  await page.getByRole("button", { name: "ตัวอักษร ข" }).click();
  await expect(page.getByLabel("บ้านของตัวอักษร")).toBeVisible();
  await expect.poll(async () => page.evaluate(() => !('speechSynthesis' in window) || (!window.speechSynthesis.speaking && !window.speechSynthesis.pending))).toBe(true);
  await page.screenshot({ path: "design-qa-evidence/drag-home-playwright-pixel7.png", fullPage: true });
  await dragLetterHome(page, "ลากตัวอักษร ฃ");
  await page.getByRole("button", { name: "ควาย", exact: true }).click();
  await page.getByRole("button", { name: "ตัวอักษร ฅ" }).click();
  await dragLetterHome(page, "ลากตัวอักษร ฆ");
  await page.getByRole("button", { name: "งู", exact: true }).click();
  await page.getByRole("button", { name: "ตัวอักษร จ" }).click();

  const reviewAnswers: Record<string, string> = { "กอ ไก่": "ก", "ขอ ไข่": "ข", "ฃอ ขวด": "ฃ", "คอ ควาย": "ค", "ฅอ คน": "ฅ", "ฆอ ระฆัง": "ฆ", "งอ งู": "ง", "จอ จาน": "จ" };
  await expect(page.getByRole("heading", { name: "ทบทวนท้ายด่าน 1" })).toBeVisible();
  for (let index = 0; index < 5; index += 1) {
    await expect(page.getByText(`ทบทวนเร็ว ${index + 1} / 5`, { exact: true })).toBeVisible();
    const heading = page.getByRole("heading", { level: 2 });
    const text = await heading.textContent();
    const spoken = Object.keys(reviewAnswers).find((value) => text?.includes(value));
    expect(spoken).toBeTruthy();
    await page.getByRole("button", { name: reviewAnswers[spoken!], exact: true }).click();
  }
  await page.getByRole("button", { name: "เปิดประตูด่านถัดไป" }).click();
  await expect(page.getByRole("heading", { name: "เลือกรองเท้าคู่ใหม่" })).toBeVisible();
  await page.screenshot({ path: "design-qa-evidence/stage1-reward-playwright-pixel7.png", fullPage: true });
  await page.getByRole("button", { name: /รองเท้าผ้าใบ.*สีทอง/ }).click();
  await expect(page.getByRole("button", { name: /รองเท้าผ้าใบ.*สีทอง/ })).toHaveAttribute("aria-pressed", "true");
  await expect(page.getByRole("button", { name: "กลับไปดูแผนที่" })).toBeEnabled();
  await page.screenshot({ path: "design-qa-evidence/stage1-reward-selected-playwright-pixel7.png", fullPage: true });
  await page.getByRole("button", { name: "กลับไปดูแผนที่" }).click();
  await expect(page.getByRole("button", { name: /เปิดด่าน 2/ })).toBeEnabled();
  expect(browserErrors).toEqual([]);
});
