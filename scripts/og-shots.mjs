// Her sayfanın paylaşım görselini (1200×630 JPG) siteden ekran görüntüsü olarak alır.
// Kullanım: site açıkken  npm run og -- http://localhost:3541   ardından  npm run build
import { createHash } from "node:crypto";
import { mkdir, readdir, rm, writeFile } from "node:fs/promises";
import { chromium } from "playwright-core";

const origin = (process.argv[2] ?? "http://localhost:3540").replace(/\/$/, "");
const OUT = "public/og";
const xml = await (await fetch(`${origin}/sitemap.xml`)).text();
const paths = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname.replace(/(.)\/$/, "$1"));
if (!paths.length) throw new Error("Sitemap boş");
await mkdir(OUT, { recursive: true });

const browser = await chromium.launch({ channel: "chrome" });
// 1440×756 masaüstü görünümü, 1200×630 çıktı.
const context = await browser.newContext({ viewport: { width: 1440, height: 756 }, deviceScaleFactor: 1200 / 1440, colorScheme: "light" });
const manifest = {};
const queue = [...paths];
async function worker() {
  const page = await context.newPage();
  for (let path = queue.shift(); path; path = queue.shift()) {
    const res = await page.goto(origin + path, { waitUntil: "networkidle" });
    if (!res?.ok()) throw new Error(`${path}: ${res?.status()}`);
    await page.addStyleTag({ content: "a.fixed,nextjs-portal{display:none!important}" });
    // Anasayfa: hero görüntüyü tam doldursun, altta boş şerit kalmasın.
    if (["/", "/tr", "/ru", "/ar"].includes(path)) await page.addStyleTag({ content: "#main>section:first-child{min-height:756px}" });
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(2500);
    const shot = await page.screenshot({ type: "jpeg", quality: 84, clip: { x: 0, y: 0, width: 1440, height: 756 } });
    const name = path === "/" ? "home" : path.slice(1).replace(/\//g, "-");
    await writeFile(`${OUT}/${name}.jpg`, shot);
    manifest[path] = createHash("sha1").update(shot).digest("hex").slice(0, 8);
  }
}
await Promise.all([worker(), worker(), worker()]);
await browser.close();

const keep = new Set(Object.keys(manifest).map((p) => `${p === "/" ? "home" : p.slice(1).replace(/\//g, "-")}.jpg`));
for (const f of await readdir(OUT)) if (f.endsWith(".jpg") && !keep.has(f)) await rm(`${OUT}/${f}`);
await writeFile("src/content/og-manifest.json", JSON.stringify(Object.fromEntries(Object.entries(manifest).sort()), null, 2) + "\n");
console.log(`${Object.keys(manifest).length} paylaşım görseli hazır`);
