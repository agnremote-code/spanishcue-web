// Renders a 1200×630 link-preview card: ChatGPT art on the right, brand + headline on the left.
// PLAYWRIGHT_MODULE=$(npm root -g)/playwright/index.mjs node scripts/social-preview/render.mjs out.png art/home.webp "Kicker" "Head<br><em>accent</em>" "Sub" "Pill|Pill" 54 [cover|"auto 100%"]
import fs from "node:fs";
const { chromium } = await import(process.env.PLAYWRIGHT_MODULE ?? "playwright");
const [, , out, art, kicker, head, sub, pills, ksize, artSize] = process.argv;
const dir = new URL("./", import.meta.url);
const html = fs.readFileSync(new URL("template.html", dir), "utf8")
  .replace("ART", art).replace("KICKER", kicker).replace("HEAD", head).replace("SUB", sub)
  .replace("KSIZE", ksize || "54").replace("ARTSIZE", artSize || "cover")
  .replace("PILLS", pills.split("|").map((p) => `<span>${p}</span>`).join(""));
const tmp = new URL(".tmp.html", dir);
fs.writeFileSync(tmp, html);
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
await page.goto(tmp.href);
await page.waitForTimeout(300);
await page.screenshot({ path: out });
await browser.close();
fs.unlinkSync(tmp);
