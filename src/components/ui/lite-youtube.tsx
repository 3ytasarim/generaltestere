"use client";

import Image from "next/image";
import { useState } from "react";
import { Play } from "lucide-react";

/** Tıklanana kadar iframe yüklemeyen YouTube (nocookie) oynatıcı — performans + gizlilik. */
export function LiteYouTube({ id, title, playLabel }: { id: string; title: string; playLabel: string }) {
  const [on, setOn] = useState(false);
  return (
    <div className="relative aspect-video overflow-hidden rounded-[28px] border border-line bg-black shadow-[var(--shadow-lg)]">
      {on ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="absolute inset-0 size-full"
        />
      ) : (
        <button type="button" onClick={() => setOn(true)} aria-label={`${playLabel}: ${title}`} className="group absolute inset-0">
          <Image src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`} alt={title} fill sizes="(min-width: 1024px) 70vw, 100vw" className="object-cover opacity-80 transition duration-700 group-hover:scale-105 group-hover:opacity-100" />
          <span className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
          <span className="absolute start-1/2 top-1/2 grid size-20 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-[#0b1220] shadow-2xl transition-transform duration-500 group-hover:scale-110 rtl:translate-x-1/2">
            <Play className="ms-1 size-8 fill-current" />
          </span>
          <span className="absolute inset-x-6 bottom-5 text-start font-display text-lg font-semibold text-white">{title}</span>
        </button>
      )}
    </div>
  );
}
