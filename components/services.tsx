import { Cctv, Flame, KeyRound, Megaphone } from "lucide-react";
import Image from "next/image";
import type { Content } from "@/lib/content";
import { images, type ImageKey } from "@/lib/images";

function Copy({ title, body }: { title: string; body: string }) {
  return (
    <div className="relative z-10 p-6 sm:p-7">
      <h3 className="text-xl leading-snug font-semibold">{title}</h3>
      <p className="mt-2 max-w-[46ch] text-sand">{body}</p>
    </div>
  );
}

function Photo({ image, position = "center" }: { image: ImageKey; position?: string }) {
  return (
    <div className="relative mx-6 min-h-56 flex-1 overflow-hidden rounded-t-xl border border-b-0 border-gold/30 sm:mx-7">
      <Image src={images[image]} alt="" fill sizes="(max-width: 1024px) 100vw, 600px" className="object-cover" style={{ objectPosition: position }} />
    </div>
  );
}

/** Single-line diagram: supply, transformer, main board, loads. */
function PowerLine({ nodes }: { nodes: string[] }) {
  const x = [80, 270, 460];
  const loads = [50, 120, 190];
  const wires = ["M80 120H460", ...loads.map((y) => `M460 120H560V${y}H640`)];
  return (
    <svg viewBox="0 0 720 240" className="my-auto w-full px-2 pb-6" role="img" aria-label={nodes.join(" → ")}>
      <g fill="none" strokeWidth="2">
        {wires.map((d) => <path key={d} d={d} stroke="#ecd08a" strokeOpacity=".28" />)}
        {wires.map((d) => <path key={d} d={d} stroke="#ffd98a" strokeWidth="3" strokeLinecap="round" strokeDasharray="14 106" className="animate-flow" />)}
      </g>
      {x.map((cx) => <circle key={cx} cx={cx} cy="120" r="38" fill="#241312" stroke="#ecd08a" strokeOpacity=".55" strokeWidth="1.5" />)}
      <g fill="none" stroke="#ecd08a" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="m84 102-14 20h20l-14 18" />
        <circle cx="262" cy="120" r="12" /><circle cx="278" cy="120" r="12" />
        <rect x="444" y="102" width="32" height="36" rx="3" /><path d="M451 112h18M451 120h18M451 128h10" />
      </g>
      {loads.map((y) => <rect key={y} x="640" y={y - 15} width="30" height="30" rx="7" fill="#8f2d30" stroke="#ecd08a" strokeOpacity=".7" />)}
      <g fill="#f8f0e4" fontWeight="500" textAnchor="middle" className="text-[28px] sm:text-[18px]">
        {x.map((cx, i) => <text key={cx} x={cx} y="192">{nodes[i]}</text>)}
        <text x="655" y="236">{nodes[3]}</text>
      </g>
    </svg>
  );
}

function AlarmRings() {
  return (
    <div className="relative mx-auto -mb-28 mt-auto grid aspect-square w-[min(380px,100%)] place-items-center" aria-hidden>
      {[100, 72, 44].map((s) => <span key={s} className="absolute rounded-full border border-ember/30 bg-ember/5" style={{ width: `${s}%`, height: `${s}%` }} />)}
      {[0, 1.2, 2.4].map((d) => <span key={d} className="absolute inset-0 animate-ring rounded-full border-2 border-ember" style={{ animationDelay: `${-d}s` }} />)}
      <span className="relative grid size-20 place-items-center rounded-full bg-linear-to-b from-ember to-wine shadow-[0_0_50px_#e0603f99]">
        <Flame size={34} />
      </span>
    </div>
  );
}

export function Services({ t }: { t: Content["services"] }) {
  const icons = [Cctv, Megaphone, KeyRound];
  const card = "card reveal flex min-h-[400px] flex-col";
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-6">
      <article className={`${card} md:col-span-2 lg:col-span-4`}>
        <Copy {...t.voltage} />
        <PowerLine nodes={t.voltage.nodes} />
      </article>
      <article className={`${card} lg:col-span-2`}>
        <Copy {...t.transformer} />
        <Photo image="transformerPole" position="50% 30%" />
      </article>
      <article className={`${card} lg:col-span-2`}>
        <Copy {...t.fire} />
        <AlarmRings />
      </article>
      <article className={`${card} md:col-span-2 lg:col-span-4`}>
        <Copy {...t.steel} />
        <div className="relative min-h-60 flex-1">
          <Image src={images.mezzanineModel} alt="" fill sizes="(max-width: 1024px) 100vw, 800px" className="blueprint object-contain px-6 pb-6" />
        </div>
      </article>
      <article className={`${card} lg:col-span-3`}>
        <Copy {...t.machine} />
        <Photo image="machineMove" position="50% 40%" />
      </article>
      <article className={`${card} lg:col-span-3`}>
        <Copy title={t.security.title} body={t.security.body} />
        <div className="relative my-auto flex justify-center gap-4 px-6 pb-8 sm:gap-8">
          <span className="absolute inset-x-0 top-10 h-px bg-linear-to-r from-transparent via-gold/50 to-transparent sm:top-12" />
          {t.security.items.map((label, i) => {
            const Icon = icons[i];
            return (
              <div key={label} className="relative text-center">
                <span className="mb-3 grid size-20 place-items-center rounded-2xl border border-gold/40 bg-[#2a1615] text-gold sm:size-24">
                  <Icon size={34} strokeWidth={1.6} aria-hidden />
                </span>
                {label}
              </div>
            );
          })}
        </div>
      </article>
    </div>
  );
}
