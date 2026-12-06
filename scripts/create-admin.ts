/**
 * Yönetici oluşturur / şifresini sıfırlar.
 *   ADMIN_EMAIL=... ADMIN_PASSWORD=... ADMIN_NAME="..." npm run admin:create
 * ADMIN_PASSWORD verilmezse güçlü rastgele şifre üretilir ve yalnızca .admin-credentials.local dosyasına yazılır
 * (gitignore'da; konsola basılmaz).
 */
import "dotenv/config";
import { randomBytes } from "crypto";
import { writeFileSync } from "fs";
import { hash } from "@node-rs/argon2";
import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

const prisma = new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.DIRECT_URL ?? process.env.DATABASE_URL }) });

async function main() {
  const email = (process.env.ADMIN_EMAIL || "").trim().toLowerCase();
  if (!email) throw new Error("ADMIN_EMAIL gerekli");
  const name = process.env.ADMIN_NAME || "Yönetici";
  const generated = !process.env.ADMIN_PASSWORD;
  const password = process.env.ADMIN_PASSWORD || randomBytes(12).toString("base64url");
  if (password.length < 10) throw new Error("Şifre en az 10 karakter olmalı");
  const passwordHash = await hash(password, { memoryCost: 19456, timeCost: 2, parallelism: 1 });
  await prisma.adminUser.upsert({ where: { email }, create: { email, name, passwordHash, role: "ADMIN" }, update: { passwordHash, active: true } });
  if (generated) {
    writeFileSync(".admin-credentials.local", `email=${email}\npassword=${password}\n`, { mode: 0o600 });
    console.log(`Yönetici hazır: ${email} — şifre .admin-credentials.local dosyasında.`);
  } else {
    console.log(`Yönetici hazır: ${email}`);
  }
}

main()
  .catch((e) => {
    console.error(e.message);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
