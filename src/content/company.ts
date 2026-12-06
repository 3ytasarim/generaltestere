/** Firma kimliği (NAP). Panelden SiteSetting ile ezilebilir; burası varsayılan. */
export const COMPANY = {
  name: "General Testere",
  brand: "General",
  legalName: "General Testere",
  email: "bilgi@generaltestere.com",
  phones: {
    office: "+90 262 502 18 94",
    factory: "+90 538 595 79 25",
    production: "+90 541 785 17 25",
  },
  /** WhatsApp için varsayılan: fabrika cep hattı (müşteri teyidi bekliyor — docs/RAPOR.md). */
  whatsapp: "+90 538 595 79 25",
  address: {
    street: "S.S. İstanbul Mermerciler Sanayi Sitesi, 22. Sokak No: 15, Köseler Mahallesi",
    locality: "Dilovası",
    region: "Kocaeli",
    country: "TR",
    countryName: "Türkiye",
  },
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=S.S.+%C4%B0stanbul+Mermerciler+Sanayi+Sitesi+22.+Sokak+No%3A15+K%C3%B6seler+Dilovas%C4%B1+Kocaeli",
  social: [] as string[],
} as const;

export const telHref = (phone: string) => `tel:${phone.replace(/[^\d+]/g, "")}`;
export const waHref = (phone: string, text?: string) =>
  `https://wa.me/${phone.replace(/\D/g, "")}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
