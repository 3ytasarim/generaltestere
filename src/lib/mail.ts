import "server-only";
import nodemailer from "nodemailer";

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

/** SMTP tanımlıysa talep bildirimini gönderir; tanımlı değilse sessizce atlar. */
export async function sendInquiryMail(d: {
  type: string;
  locale: string;
  name: string;
  email: string;
  phone?: string;
  company?: string;
  country?: string;
  product?: string;
  quantity?: string;
  message: string;
}) {
  if (!process.env.SMTP_HOST) return;
  const t = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT || 587),
    secure: Number(process.env.SMTP_PORT) === 465,
    auth: process.env.SMTP_USER ? { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS } : undefined,
  });
  const rows = [
    ["Tür", d.type === "QUOTE" ? "Teklif talebi" : "İletişim mesajı"],
    ["Dil", d.locale.toUpperCase()],
    ["Ad Soyad", d.name],
    ["E-posta", d.email],
    ["Telefon", d.phone],
    ["Firma", d.company],
    ["Ülke", d.country],
    ["Ürün", d.product],
    ["Adet", d.quantity],
  ].filter(([, v]) => v);
  const html = `<div style="font-family:system-ui,sans-serif;max-width:640px">
<h2 style="color:#004b96">${d.type === "QUOTE" ? "Yeni teklif talebi" : "Yeni iletişim mesajı"}</h2>
<table style="border-collapse:collapse;width:100%">${rows
    .map(([k, v]) => `<tr><td style="padding:6px 10px;border-bottom:1px solid #eee;color:#667085">${k}</td><td style="padding:6px 10px;border-bottom:1px solid #eee;font-weight:600">${esc(String(v))}</td></tr>`)
    .join("")}</table>
<p style="white-space:pre-wrap;background:#f5f6f8;padding:14px;border-radius:10px">${esc(d.message)}</p></div>`;
  await t.sendMail({
    from: process.env.MAIL_FROM || "General Testere <bilgi@generaltestere.com>",
    to: process.env.MAIL_TO || "bilgi@generaltestere.com",
    replyTo: d.email,
    subject: `${d.type === "QUOTE" ? "Teklif talebi" : "İletişim"} — ${d.name}${d.product ? ` (${d.product})` : ""}`,
    html,
  });
}
