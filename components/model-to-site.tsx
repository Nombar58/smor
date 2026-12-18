"use client";

import Image from "next/image";
import { useState } from "react";
import type { Content } from "@/lib/content";
import { images } from "@/lib/images";

const frames = [
  { src: images.rackBridgeModel, className: "object-contain p-[5%] blueprint" },
  { src: images.rackBridgeStress, className: "object-contain p-[5%] blueprint" },
  { src: images.rackBridge, className: "object-cover" },
];

export function ModelToSite({ steps }: { steps: Content["model"]["steps"] }) {
  const [active, setActive] = useState(1);

  return (
    <div className="card reveal">
      <div className="relative aspect-[4/3] sm:aspect-[16/9] lg:aspect-[21/10]">
        {frames.map((f, i) => (
          <Image
            key={i}
            src={f.src}
            alt={i === active ? steps[i].label : ""}
            aria-hidden={i !== active}
            fill
            sizes="(max-width: 1280px) 100vw, 1240px"
            className={`${f.className} transition-opacity duration-500 ${i === active ? "opacity-100" : "opacity-0"}`}
          />
        ))}
      </div>
      <div className="relative grid border-t border-line bg-ink/80 sm:grid-cols-3">
        {steps.map((s, i) => (
          <button
            key={s.label}
            type="button"
            aria-pressed={i === active}
            onClick={() => setActive(i)}
            className="group relative cursor-pointer px-6 py-5 text-left transition-colors hover:bg-gold/5 aria-pressed:bg-gold/10"
          >
            <span className="absolute inset-x-0 top-0 h-0.5 bg-gold opacity-0 transition-opacity group-aria-pressed:opacity-100" />
            <span className="block font-semibold group-aria-pressed:text-gold">{s.label}</span>
            <span className="mt-1 block text-[15px] text-sand">{s.note}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
