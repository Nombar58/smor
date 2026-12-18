"use client";

import Image from "next/image";
import { useState } from "react";
import { projects, type Category, type Content, type Lang } from "@/lib/content";
import { images } from "@/lib/images";

const filters = ["all", "electrical", "fire", "structure", "machine"] as const;
const PREVIEW = 8;

export function Projects({ t, lang }: { t: Content["projects"]; lang: Lang }) {
  const [filter, setFilter] = useState<"all" | Category>("all");
  const [expanded, setExpanded] = useState(false);

  const matching = filter === "all" ? projects : projects.filter((p) => p.category === filter);
  const collapsed = filter === "all" && !expanded;
  const visible = collapsed ? matching.slice(0, PREVIEW) : matching;

  return (
    <>
      <div role="group" aria-label={t.filter} className="mb-8 flex flex-wrap gap-2">
        {filters.map((f) => (
          <button
            key={f}
            type="button"
            aria-pressed={filter === f}
            onClick={() => setFilter(f)}
            className="min-h-11 cursor-pointer rounded-lg border border-line px-4 text-[15px] text-sand transition-colors hover:text-cream aria-pressed:border-gold aria-pressed:bg-gold aria-pressed:font-semibold aria-pressed:text-ink"
          >
            {t[f]}
          </button>
        ))}
      </div>
      <ul className="grid gap-x-5 gap-y-9 sm:grid-cols-2 lg:grid-cols-4">
        {visible.map((p, i) => {
          const wide = filter === "all" && i < 2;
          return (
            <li key={p.image} className={`group ${wide ? "lg:col-span-2" : ""}`}>
              <div className={`relative overflow-hidden rounded-2xl border border-line bg-panel ${wide ? "aspect-[4/3] lg:aspect-[16/9]" : "aspect-[4/3]"}`}>
                <Image
                  src={images[p.image]}
                  alt={`${p.title[lang]}, ${p.client}`}
                  fill
                  sizes={wide ? "(max-width: 640px) 100vw, 620px" : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 300px"}
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                />
              </div>
              <h3 className="mt-4 text-lg leading-snug font-semibold">{p.title[lang]}</h3>
              <p className="mt-1 text-[15px] text-sand">
                {p.client}
                {p.place && <span className="block">{p.place[lang]}</span>}
              </p>
            </li>
          );
        })}
      </ul>
      {collapsed && (
        <div className="mt-12 text-center">
          <button type="button" className="btn btn-ghost cursor-pointer" onClick={() => setExpanded(true)}>
            {t.more}
          </button>
        </div>
      )}
    </>
  );
}
