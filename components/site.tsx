import { ArrowRight, Mail, MapPin, Phone } from "lucide-react";
import Image from "next/image";
import { Fragment } from "react";
import mark from "@/assets/mark.png";
import { clients, contact, content, repairs, type Lang } from "@/lib/content";
import { images, type ImageKey } from "@/lib/images";
import { BeforeAfter } from "./before-after";
import { Header } from "./header";
import { ModelToSite } from "./model-to-site";
import { Projects } from "./projects";
import { Services } from "./services";

const heroColumns: ImageKey[][] = [
  ["machineMove", "fireValves", "fm200"],
  ["gantry", "rackBridge", "mezzanine"],
  ["facade", "substationPole", "cellularBeam"],
];

/** Thai has no spaces between words, so keep each spaced phrase on one line when it fits. */
function Phrases({ text, lang }: { text: string; lang: Lang }) {
  if (lang === "en") return text;
  return text.split(" ").map((phrase, i) => (
    <Fragment key={i}>{i > 0 && " "}<span className="inline-block">{phrase}</span></Fragment>
  ));
}

function Heading({ title, body, lang }: { title: string; body?: string; lang: Lang }) {
  return (
    <div className="reveal mb-12 max-w-3xl">
      <h2 className="display text-3xl sm:text-4xl lg:text-5xl"><Phrases text={title} lang={lang} /></h2>
      {body && <p className="mt-5 max-w-[60ch] text-lg text-sand">{body}</p>}
    </div>
  );
}

export function Site({ lang }: { lang: Lang }) {
  const t = content[lang];
  const mailto = `mailto:${contact.email}`;

  return (
    <>
      <a href="#main" className="btn btn-gold fixed top-2 left-2 z-[60] -translate-y-20 focus:translate-y-0">{t.skip}</a>
      <Header t={t.nav} home={lang === "th" ? "/" : "/en/"} />
      <main id="main">
        <section className="relative isolate overflow-hidden pt-36 sm:pt-44">
          <div className="hero-glow" aria-hidden />
          <div className="shell">
            <h1 className="display text-[clamp(2.35rem,6vw,4.75rem)]">
              {t.hero.title.map((line) => <span key={line} className="metal block pb-1">{line}</span>)}
            </h1>
            <p className="mt-6 max-w-[58ch] text-lg text-[#dccfc4] sm:text-xl">{t.hero.body}</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <a href="#contact" className="btn btn-gold">{t.hero.primary} <ArrowRight size={18} aria-hidden /></a>
              <a href="#projects" className="btn btn-ghost">{t.hero.secondary}</a>
            </div>
          </div>
          <div className="stage pointer-events-none -mt-28 h-[490px] pt-40 sm:h-[620px] lg:-mt-56 lg:h-[780px] lg:pt-56" aria-hidden>
            <div className="plane mx-auto grid w-[150%] -translate-x-[16%] grid-cols-3 gap-4 sm:w-[112%] sm:-translate-x-[5%] sm:gap-6">
              {heroColumns.map((column, c) => (
                <div key={c} className={`grid content-start gap-4 sm:gap-6 ${["pt-24 lg:pt-52", "pt-10 lg:pt-24", ""][c]}`}>
                  {column.map((key, r) => (
                    <figure key={key} className="aspect-[16/10]">
                      <Image src={images[key]} alt="" fill sizes="(max-width: 640px) 50vw, 38vw" loading={r < 2 ? "eager" : "lazy"} className="object-cover" />
                    </figure>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="shell py-20 text-center">
          <h2 className="text-lg text-sand">{t.clients}</h2>
          <ul className="mx-auto mt-7 flex max-w-5xl flex-wrap justify-center gap-x-10 gap-y-4 text-lg font-semibold sm:text-xl">
            {clients.map((c) => <li key={c}>{c}</li>)}
          </ul>
        </section>

        <section id="services" className="shell py-20 lg:py-28">
          <Heading lang={lang} title={t.services.title} body={t.services.body} />
          <Services t={t.services} />
        </section>

        <section id="engineering" className="shell py-20 lg:py-28">
          <Heading lang={lang} title={t.model.title} body={t.model.body} />
          <ModelToSite steps={t.model.steps} />
        </section>

        <section id="projects" className="shell py-20 lg:py-28">
          <Heading lang={lang} title={t.projects.title} body={t.projects.body} />
          <Projects t={t.projects} lang={lang} />
        </section>

        <section className="border-y border-line bg-panel py-20 lg:py-28">
          <div className="shell">
            <Heading lang={lang} title={t.process.title} />
            <ol className="grid gap-8 lg:grid-cols-5 lg:gap-6">
              {t.process.steps.map((s, i) => (
                <li key={s.title} className="relative border-l border-gold/30 pl-6 lg:border-t lg:border-l-0 lg:pt-7 lg:pl-0">
                  <span className="absolute top-1.5 -left-[5px] size-[9px] rounded-full bg-gold lg:-top-[5px] lg:left-0" aria-hidden />
                  <h3 className="text-lg leading-snug font-semibold"><span className="text-gold">{i + 1}.</span> {s.title}</h3>
                  <p className="mt-2 text-sand">{s.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="repair" className="shell py-20 lg:py-28">
          <Heading lang={lang} title={t.repair.title} body={t.repair.body} />
          <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-14">
            <BeforeAfter t={t.repair} />
            <ul className="divide-y divide-line border-y border-line">
              {repairs.map((r) => (
                <li key={r.image} className="flex items-center gap-5 py-4">
                  <Image src={images[r.image]} alt="" sizes="96px" className="h-[68px] w-24 shrink-0 rounded-lg object-cover" />
                  <div>
                    <h3 className="leading-snug font-semibold">{r.title[lang]}</h3>
                    <p className="mt-1 text-[15px] text-sand">{r.brands}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="contact" className="relative isolate overflow-hidden border-t border-line py-24 lg:py-32">
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(60%_90%_at_50%_110%,#c96f40,#8f2d30_35%,transparent_75%)] opacity-80" aria-hidden />
          <div className="shell grid gap-14 lg:grid-cols-[1.2fr_1fr] lg:items-end">
            <div>
              <h2 className="display metal pb-1 text-4xl sm:text-5xl lg:text-6xl">{t.contact.title}</h2>
              <p className="mt-5 max-w-[52ch] text-lg text-[#dccfc4]">{t.contact.body}</p>
              <div className="mt-9 flex flex-wrap gap-3">
                <a href={mailto} className="btn btn-gold"><Mail size={18} aria-hidden /> {t.contact.email}</a>
                <a href={contact.phones[1].href} className="btn btn-ghost"><Phone size={18} aria-hidden /> {contact.phones[1].label}</a>
              </div>
            </div>
            <dl className="grid gap-6 rounded-2xl border border-gold/25 bg-ink/80 p-7">
              <div>
                <dt className="text-[15px] text-sand">{t.contact.phone}</dt>
                <dd className="flex flex-wrap gap-x-5 text-lg font-semibold">
                  {contact.phones.map((p) => <a key={p.href} href={p.href} className="py-1 hover:text-gold">{p.label}</a>)}
                </dd>
              </div>
              <div>
                <dt className="text-[15px] text-sand">{t.contact.mail}</dt>
                <dd className="text-lg font-semibold break-words"><a href={mailto} className="inline-block py-1 hover:text-gold">{contact.email}</a></dd>
              </div>
              <div>
                <dt className="text-[15px] text-sand">{t.contact.office}</dt>
                <dd>
                  <p className="text-lg">{t.contact.address}</p>
                  <a href={contact.map} target="_blank" rel="noreferrer" className="mt-2 inline-flex min-h-11 items-center gap-2 font-semibold text-gold hover:underline">
                    <MapPin size={18} aria-hidden /> {t.contact.map}
                  </a>
                </dd>
              </div>
            </dl>
          </div>
        </section>
      </main>
      <footer className="border-t border-line">
        <div className="shell flex flex-wrap items-center gap-x-4 gap-y-3 py-8 text-[15px] text-sand">
          <Image src={mark} alt="" className="size-8" />
          <span className="font-semibold text-cream">{contact.company}</span>
          <span>{t.footer}</span>
        </div>
      </footer>
    </>
  );
}
