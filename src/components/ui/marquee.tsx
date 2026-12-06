import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/** Kesintisiz kayan şerit (CSS-only, hover'da durur, reduced-motion'da sabit). */
export function Marquee({ children, className, duration = 45, reverse = false }: { children: ReactNode; className?: string; duration?: number; reverse?: boolean }) {
  return (
    <div
      className={cn("group relative flex overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]", className)}
      style={{ ["--marquee-duration" as string]: `${duration}s`, ["--marquee-gap" as string]: "1rem" }}
      dir="ltr"
    >
      <div className={cn("flex w-max shrink-0 animate-marquee gap-4 pe-4 group-hover:[animation-play-state:paused]", reverse && "[animation-direction:reverse]")}>
        {children}
        <div aria-hidden className="flex gap-4">
          {children}
        </div>
      </div>
    </div>
  );
}
