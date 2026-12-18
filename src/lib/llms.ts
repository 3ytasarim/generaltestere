import "server-only";
import { href } from "@/lib/i18n/config";
import { getContactDictionary } from "@/lib/i18n/contact";
import { getNews, getProducts, getReferences } from "@/lib/data";
import { getSettings } from "@/lib/settings";
import { abs } from "@/lib/seo";

/** llms.txt (özet) ve llms-full.txt (tam teknik içerik) — AI asistanları için düz metin. */
export async function buildLlms(full: boolean) {
  const [products, news, refs, s] = await Promise.all([getProducts("en"), getNews("en"), getReferences(), getSettings()]);
  const d = getContactDictionary("en", s);
  const L: string[] = [];
  L.push("# General Testere");
  L.push("");
  L.push(`> ${d.meta.siteDescription}`);
  L.push("");
  L.push(`General Testere manufactures slaughterhouse cutting equipment under the "General" brand in Dilovası, Kocaeli, Türkiye. The site is available in English (default), Turkish (/tr), Russian (/ru) and Arabic (/ar).`);
  L.push("");
  L.push("## Company facts");
  L.push(`- Name: General Testere (brand: General)`);
  L.push(`- Address: ${s.addressStreet}, ${s.addressLocality}, ${s.addressRegion}, Türkiye`);
  L.push(`- Phone (office): ${s.phoneOffice}; factory: ${s.phoneFactory}; production: ${s.phoneProduction}`);
  L.push(`- E-mail: ${s.email}`);
  L.push(`- References: ${refs.length} slaughterhouses and meat companies in ${[...new Set(refs.map((r) => d.references.countries[r.country] ?? r.country))].join(", ")}`);
  L.push(`- Pricing: quoted per project (no public prices)`);
  L.push("");
  L.push("## Products");
  for (const p of products) {
    L.push(`- [${p.name} — ${p.modelCode}](${abs(href("en", "products", p.slug))}): ${p.summary}`);
    if (full) {
      for (const g of p.specs) {
        L.push(`  - ${d.specs[g.title]}:`);
        for (const r of g.rows) L.push(`    - ${d.specs[r.label] ?? r.label}: ${typeof r.value === "string" ? r.value : r.value.en}`);
      }
      if (p.accessories.length) L.push(`  - Recommended accessories: ${p.accessories.map((a) => `${a.name.en}${a.code ? ` ${a.code}` : ""} (${a.detail.en})`).join("; ")}`);
      for (const f of p.faq) L.push(`  - Q: ${f.q} A: ${f.a}`);
    }
  }
  L.push("");
  L.push("## Pages");
  for (const [k, label] of [
    ["about", "About"],
    ["references", "References"],
    ["videos", "Videos"],
    ["price-list", "Price list"],
    ["news", "News"],
    ["contact", "Contact"],
    ["quote", "Request a quote"],
  ] as const) {
    L.push(`- [${label}](${abs(href("en", k))})`);
  }
  if (full) {
    L.push("");
    L.push("## FAQ");
    for (const f of d.home.faq) L.push(`- Q: ${f.q}\n  A: ${f.a}`);
    L.push("");
    L.push("## News");
    for (const n of news) L.push(`- [${n.title}](${abs(href("en", "news", n.slug))}) (${n.publishedAt.slice(0, 10)}): ${n.excerpt}`);
    L.push("");
    L.push("## References");
    for (const r of refs) L.push(`- ${r.name}${r.city ? `, ${r.city}` : ""} (${r.country})`);
  } else {
    L.push("");
    L.push(`Full technical detail: ${abs("/llms-full.txt")}`);
  }
  return L.join("\n") + "\n";
}
