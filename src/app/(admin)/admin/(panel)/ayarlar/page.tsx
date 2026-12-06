import { getSettings } from "@/lib/settings";
import { Field, Glass, PageHeader, inputCls } from "@/components/admin/ui";
import { ActionForm, SubmitButton } from "@/components/admin/client";
import { saveSettings } from "../actions";

export const metadata = { title: "Ayarlar" };

export default async function Settings() {
  const s = await getSettings();
  const groups: { title: string; text: string; fields: [keyof typeof s, string, string?][] }[] = [
    {
      title: "İletişim",
      text: "Header, footer, iletişim sayfası, JSON-LD ve llms.txt bu değerleri kullanır.",
      fields: [
        ["email", "E-posta"],
        ["phoneOffice", "Ofis telefonu", "+90 262 …"],
        ["phoneFactory", "Fabrika (mobil)"],
        ["phoneProduction", "Üretim (mobil)"],
        ["whatsapp", "WhatsApp numarası", "Ülke koduyla, ör. +90 538 …"],
      ],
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
              {g.fields.map(([k, label, ph]) => (
                <Field key={k} label={label} className={k === "addressStreet" ? "sm:col-span-2" : undefined}>
                  <input name={k} defaultValue={s[k]} placeholder={ph} className={inputCls} dir="ltr" />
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
