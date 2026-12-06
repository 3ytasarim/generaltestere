import { notFound } from "next/navigation";

/** Eşleşmeyen tüm yollar (ve proxy'nin bilinmeyen segmentleri yönlendirdiği /{locale}/__not-found) → yerelleştirilmiş 404. */
export default function CatchAll() {
  notFound();
}
