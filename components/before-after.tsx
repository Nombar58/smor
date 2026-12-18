"use client";

import { MoveHorizontal } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import type { Content } from "@/lib/content";
import { images } from "@/lib/images";

export function BeforeAfter({ t }: { t: Content["repair"] }) {
  const [pos, setPos] = useState(50);
  const tag = "absolute bottom-4 rounded-md bg-ink/85 px-3 py-1 text-sm font-medium";

  return (
    <div className="relative aspect-[300/248] overflow-hidden rounded-2xl border border-line has-focus-visible:outline-2 has-focus-visible:outline-offset-3 has-focus-visible:outline-gold">
      <Image src={images.screenAfter} alt={t.after} fill sizes="(max-width: 1024px) 100vw, 560px" className="object-cover" />
      <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
        <Image src={images.screenBefore} alt={t.before} fill sizes="(max-width: 1024px) 100vw, 560px" className="object-cover" />
      </div>
      <span className={`${tag} left-4`}>{t.before}</span>
      <span className={`${tag} right-4`}>{t.after}</span>
      <div className="pointer-events-none absolute inset-y-0 w-0.5 -translate-x-1/2 bg-cream" style={{ left: `${pos}%` }}>
        <span className="absolute top-1/2 left-1/2 grid size-12 -translate-1/2 place-items-center rounded-full bg-cream text-ink shadow-lg">
          <MoveHorizontal size={22} aria-hidden />
        </span>
      </div>
      <input
        type="range" min={0} max={100} value={pos}
        onChange={(e) => setPos(Number(e.target.value))}
        aria-label={t.slider}
        className="absolute inset-0 size-full cursor-ew-resize touch-pan-y opacity-0"
      />
    </div>
  );
}
