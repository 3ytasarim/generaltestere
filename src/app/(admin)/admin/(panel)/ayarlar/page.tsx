import { getSettings } from "@/lib/settings";
import { Field, Glass, PageHeader, inputCls } from "@/components/admin/ui";
import { ActionForm, SubmitButton } from "@/components/admin/client";
import { saveSettings } from "../actions";

export const metadata = { title: "Ayarlar" };

export default async function Settings() {
  const s = await getSettings();
  const groups: { title: string; text: string; fields: [keyof typeof s, string, string?, string?][] }[] = [
    {
      title: "Telefon numaraları",
      text: "Sitedeki tüm numaralar buradan gelir; kaydedince 4 dilde de hemen değişir. Ülke koduyla yazın, ör. +90 262 502 18 94. Boş bırakılan alan varsayılan numaraya döner.",
      fields: [
        ["phoneOffice", "Ana telefon (ofis)", "+90 262 …", "Üst bar, footer, iletişim sayfası, teklif bölümleri, SSS cevabı ve Google şeması"],
        ["phoneFactory", "Fabrika telefonu", "+90 5xx …", "Footer ve iletişim sayfası"],
        ["phoneProduction", "Üretim telefonu", "+90 5xx …", "Footer ve iletişim sayfası"],
        ["whatsapp", "WhatsApp numarası", "+90 5xx …", "Sağ alttaki WhatsApp butonu, üst bar ve ürün/fiyat listesi WhatsApp butonları"],
      ],
    },
    {
      title: "E-posta",
      text: "Üst bar, footer, iletişim sayfası, SSS ve gizlilik metninde görünür.",
      fields: [["email", "E-posta"]],
    },
    {
      title: "Adres",
      text: "Google Haritalar ve LocalBusiness şemasıyla tutarlı olmalı (NAP).",
      fields: [
        ["addressStreet", "Açık adres"],
        ["addressLocality", "İlçe"],
        ["addressRegion", "İl"],
      ],
    },
    {
      title: "Ölçümleme",
      text: "Boş bırakılırsa hiçbir izleme kodu yüklenmez.",
      fields: [["gtmId", "Google Tag Manager ID", "GTM-XXXXXXX"]],
    },
  ];
  return (
    <>
      <PageHeader title="Ayarlar" text="Firma bilgileri — kaydedildiğinde tüm dillerde site anında güncellenir." />
      <ActionForm action={saveSettings} className="space-y-4">
        {groups.map((g) => (
          <Glass key={g.title} className="p-6">
            <h2 className="font-semibold">{g.title}</h2>
            <p className="mt-1 text-xs text-white/50">{g.text}</p>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              {g.fields.map(([k, label, ph, hint]) => (
                <Field key={k} label={label} hint={hint} className={k === "addressStreet" ? "sm:col-span-2" : undefined}>
                  <input
                    name={k}
                    defaultValue={s[k]}
                    placeholder={ph}
                    className={inputCls}
                    dir="ltr"
                    type={k.startsWith("phone") || k === "whatsapp" ? "tel" : k === "email" ? "email" : "text"}
                    inputMode={k.startsWith("phone") || k === "whatsapp" ? "tel" : undefined}
                  />
                </Field>
              ))}
            </div>
          </Glass>
        ))}
        <div className="flex justify-end">
          <SubmitButton>Ayarları kaydet</SubmitButton>
        </div>
      </ActionForm>
    </>
  );
}
