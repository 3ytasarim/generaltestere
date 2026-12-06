/** Ürün fotoğraflarının saydam zeminli (dekupe) karşılıkları: /media/products/<ad>.jpg → cutout/<dosya>.webp */
const CUTOUTS: Record<string, string> = {
  "carcass-splitting-saw-thumb": "carcass-splitting-saw",
  "carcass-splitting-saw-g1": "carcass-splitting-saw-g1",
  "carcass-splitting-saw-g2": "carcass-splitting-saw-g2",
  "carcass-splitting-saw-g3": "carcass-splitting-saw-g3",
  // g4 ve g5 kapakla aynı açı
  "carcass-splitting-saw-g4": "carcass-splitting-saw",
  "carcass-splitting-saw-g5": "carcass-splitting-saw",
  "carcass-splitting-saw-g6": "carcass-splitting-saw-g6",
  "carcass-splitting-saw-g7": "carcass-splitting-saw-g7",
  "brisket-saw-thumb": "brisket-saw",
  "brisket-saw-g1": "brisket-saw",
  "brisket-saw-g2": "brisket-saw-g2",
  "brisket-saw-g3": "brisket-saw-g3",
  "leg-cutter-thumb": "leg-cutter",
  "leg-cutter-g1": "leg-cutter",
  "leg-cutter-g2": "leg-cutter-g2",
  "stunner-thumb": "stunner",
  "stunner-g1": "stunner",
  "stunner-g2": "stunner-g2",
  "horn-cutter-thumb": "horn-cutter",
  "horn-cutter-g1": "horn-cutter-g1",
  "horn-cutter-g2": "horn-cutter",
  "quartering-saw-thumb": "quartering-saw",
  "quartering-saw-g2": "quartering-saw",
};

/** Görselin dekupe hâli; karşılığı yoksa (ör. panelden yeni yüklenen görsel) null döner. */
export function cutoutFor(src: string): string | null {
  const key = src.match(/^\/media\/products\/([a-z0-9-]+)\.jpg$/)?.[1];
  const file = key ? CUTOUTS[key] : undefined;
  return file ? `/media/products/cutout/${file}.webp` : null;
}
