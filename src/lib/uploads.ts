import "server-only";
import { mkdir, writeFile } from "fs/promises";
import path from "path";
import { randomBytes } from "crypto";

export const UPLOAD_ROOT = process.env.UPLOAD_DIR
  ? path.resolve(/*turbopackIgnore: true*/ process.env.UPLOAD_DIR)
  : path.join(process.cwd(), "storage", "uploads");
const TYPES: Record<string, string> = { "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp", "image/avif": "avif" };
const MAX = 8 * 1024 * 1024;

const slugify = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/ı/g, "i")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60) || "image";

/** Görseli doğrular, SEO dostu ad + kısa rastgele ek ile kaydeder, herkese açık yolu döner (/uploads/YYYY/MM/ad.jpg). */
export async function saveImage(file: File, nameHint?: string): Promise<string> {
  const ext = TYPES[file.type];
  if (!ext) throw new Error("Yalnızca JPG, PNG, WEBP veya AVIF yüklenebilir.");
  if (file.size > MAX) throw new Error("Dosya 8 MB'tan büyük olamaz.");
  const buf = Buffer.from(await file.arrayBuffer());
  // Sihirli bayt kontrolü (uzantı sahteciliğine karşı)
  const sig = buf.subarray(0, 12);
  const okSig =
    (ext === "jpg" && sig[0] === 0xff && sig[1] === 0xd8) ||
    (ext === "png" && sig[0] === 0x89 && sig[1] === 0x50) ||
    (ext === "webp" && sig.subarray(8, 12).toString() === "WEBP") ||
    (ext === "avif" && sig.subarray(4, 12).toString().startsWith("ftyp"));
  if (!okSig) throw new Error("Dosya içeriği görsel formatıyla uyuşmuyor.");
  const now = new Date();
  const dir = path.join(UPLOAD_ROOT, String(now.getFullYear()), String(now.getMonth() + 1).padStart(2, "0"));
  await mkdir(dir, { recursive: true });
  const base = slugify(nameHint || file.name.replace(/\.[^.]+$/, ""));
  const name = `${base}-${randomBytes(3).toString("hex")}.${ext}`;
  await writeFile(path.join(dir, name), buf);
  return `/uploads/${now.getFullYear()}/${String(now.getMonth() + 1).padStart(2, "0")}/${name}`;
}
