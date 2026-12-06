import type { Dictionary } from "@/lib/i18n/dictionaries";

export const formLabels = (d: Dictionary) => ({ ...d.form, send: d.common.send, sending: d.common.sending, required: d.common.required });
