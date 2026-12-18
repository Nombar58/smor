"use client";

import { Menu, Phone, X } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import mark from "@/assets/mark.png";
import { contact, type Content } from "@/lib/content";

export function Header({ t, home }: { t: Content["nav"]; home: string }) {
  const [open, setOpen] = useState(false);
  const links = (["services", "engineering", "projects", "repair", "contact"] as const).map(
    (id) => ({ href: `#${id}`, label: t[id] }),
  );

  return (
    <header
      className="fixed inset-x-0 top-0 z-50 border-b border-line bg-ink/75 backdrop-blur-xl"
      onKeyDown={(e) => e.key === "Escape" && setOpen(false)}
    >
      <div className="shell flex h-[68px] items-center gap-8">
        <a href={home} className="flex min-h-11 items-center gap-3" aria-label={contact.company}>
          <Image src={mark} alt="" className="size-9" loading="eager" />
          <span className="text-lg font-semibold tracking-wide">SMOR</span>
        </a>
        <nav className="hidden gap-1 lg:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="rounded-lg px-3 py-2.5 text-[15px] text-sand transition-colors hover:text-cream">
              {l.label}
            </a>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-2">
          <a href={t.otherHref} className="grid min-h-11 place-items-center px-3 text-[15px] text-sand transition-colors hover:text-cream">
            {t.other}
          </a>
          <a href={contact.phones[0].href} className="btn btn-ghost hidden min-h-11! sm:inline-flex">
            <Phone size={17} aria-hidden /> {t.call}
          </a>
          <button
            type="button"
            className="grid size-11 cursor-pointer place-items-center rounded-lg lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? t.close : t.menu}
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      <nav id="mobile-nav" hidden={!open} className="border-t border-line bg-ink lg:hidden">
        <div className="shell grid py-3">
          {links.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="py-3 text-lg">
              {l.label}
            </a>
          ))}
        </div>
      </nav>
    </header>
  );
}
