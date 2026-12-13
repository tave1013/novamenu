import { tr } from "@/i18n";
import fs from "node:fs";
import path from "node:path";
import Link from "next/link";
import { Icon, type IconName } from "./Icon";
import { Reveal } from "./Reveal";
import { Hl } from "./ui";
import { lp } from "@/i18n/link";

const exists = (src?: string) => !!src && fs.existsSync(path.join(process.cwd(), "public", src));

/** Foto se il file esiste in public, altrimenti un segnaposto con il numero e la descrizione della foto da inserire. */
export function PhotoSlot({ src, alt, label, pos = "50% 50%", className = "" }: { src?: string; alt: string; label?: string; pos?: string; className?: string }) {
  if (exists(src)) {
    // Se c'è la versione leggera (nome-sm.webp) i telefoni scaricano quella.
    const small = src!.replace(/\.webp$/, "-sm.webp");
    const set = exists(small) ? { srcSet: `${small} 800w, ${src} 1800w`, sizes: "(min-width: 1024px) 560px, 92vw" } : {};
    return (
      <div className={`relative overflow-hidden bg-mist ${className}`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} {...set} alt={alt} loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover" style={{ objectPosition: pos }} />
      </div>
    );
  }
  return (
    <div
      role="img"
      aria-label={alt}
      className={`relative overflow-hidden ${className}`}
      style={{ background: "radial-gradient(120% 90% at 30% 20%, #f3efe6 0%, #e9e2d4 45%, #d9cfbd 100%)" }}
    >
      <div className="absolute inset-0 grid place-items-center">
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white/70 text-forest">
          <Icon name="image" size={24} />
        </span>
      </div>
      <div className="absolute inset-x-4 bottom-4 rounded-[14px] bg-white/90 px-3.5 py-2.5 text-[12.5px] leading-snug text-muted backdrop-blur">
        <span className="font-medium text-ink">{label ?? tr("Foto da inserire")}</span>
        {src && <span className="mt-0.5 block font-mono text-[11px] text-faint">{src}</span>}
      </div>
    </div>
  );
}

/** Riga con un elemento visivo (foto o grafica) da un lato e il testo dall'altro. */
export function ArtSplit({ visual, side = "left", eyebrow, title, text, points, children, visualClassName = "" }: { visual: React.ReactNode; side?: "left" | "right"; eyebrow?: string; title: React.ReactNode; text: string; points?: string[]; children?: React.ReactNode; /** Classi in più per il riquadro dell'elemento visivo. */ visualClassName?: string }) {
  return (
    <div className="wrap grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
      <Reveal className={`order-2 min-w-0 ${side === "left" ? "lg:order-1" : "lg:order-2"} ${visualClassName}`}>{visual}</Reveal>
      <Reveal delay={80} className={`order-1 min-w-0 ${side === "left" ? "lg:order-2" : "lg:order-1"}`}>
        {eyebrow && <span className="inline-flex items-center rounded-full bg-lime-soft px-2.5 py-1 text-[13px] font-medium text-forest">{eyebrow}</span>}
        <h2 className="h-section mt-4">{title}</h2>
        <p className="lead mt-4 max-w-[540px]">{text}</p>
        {points && (
          <ul className="mt-6 flex flex-col gap-2.5 text-[15.5px] text-text">
            {points.map((p) => (
              <li key={p} className="flex items-start gap-2.5">
                <Icon name="check" size={18} stroke={2.4} className="mt-0.5 flex-none text-[#16a34a]" />
                {p}
              </li>
            ))}
          </ul>
        )}
        {children}
      </Reveal>
    </div>
  );
}

/** La stessa foto in quattro posti: menu digitale, app di consegna, social e scheda Google (con altri due piatti in galleria). */
export function FourUses({ src, gallery, alt }: { src: string; /** Due foto di altri piatti per la galleria della scheda Google. */ gallery: [string, string]; alt: string }) {
  const small = src.replace(/\.webp$/, "-sm.webp");
  const Pic = ({ className = "", pos }: { className?: string; pos?: string }) => (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={src} srcSet={`${small} 600w, ${src} 1200w`} sizes="(min-width: 768px) 280px, 46vw" alt="" loading="lazy" decoding="async" className={`block w-full object-cover ${className}`} style={pos ? { objectPosition: pos } : undefined} />
  );
  const card = "w-full overflow-hidden rounded-[14px] bg-white shadow-[0_18px_40px_-24px_rgba(0,0,0,.35)]";
  const dish = tr("Arrosto di vitello");
  const uses = [
    {
      label: tr("Menu digitale"),
      mock: (
        <div className={card}>
          <div className="flex gap-1.5 px-3 pt-3 text-[10.5px] font-medium">
            <span className="rounded-full bg-mist px-2 py-0.5 text-muted">{tr("Primi")}</span>
            <span className="rounded-full bg-forest px-2 py-0.5 text-white">{tr("Secondi")}</span>
          </div>
          <div className="p-3">
            <Pic className="aspect-[4/3] rounded-[10px]" />
            <div className="mt-2.5 flex items-baseline justify-between gap-2">
              <p className="text-[12.5px] font-semibold leading-tight text-ink">{dish}</p>
              <p className="whitespace-nowrap text-[12px] font-semibold text-ink">€ 18</p>
            </div>
            <p className="mt-0.5 text-[11px] leading-snug text-muted">{tr("Patate al forno e rosmarino")}</p>
          </div>
        </div>
      ),
    },
    {
      label: tr("App di consegna"),
      mock: (
        <div className={card}>
          <div className="relative">
            <Pic className="aspect-[4/3]" />
            <span className="absolute left-2 top-2 rounded-full bg-white px-2 py-0.5 text-[10px] font-semibold text-ink">25–35 min</span>
          </div>
          <div className="p-3">
            <p className="text-[12.5px] font-semibold leading-tight text-ink">{tr("Il tuo ristorante")}</p>
            <p className="mt-1 flex items-center gap-1 text-[11px] text-muted">
              <Icon name="star" size={11} stroke={2} /> 4,8 · {tr("Cucina italiana")}
            </p>
            <div className="mt-2.5 rounded-[8px] bg-forest py-1.5 text-center text-[11px] font-semibold text-white">{tr("Ordina")}</div>
          </div>
        </div>
      ),
    },
    {
      label: tr("Instagram e Facebook"),
      mock: (
        <div className={card}>
          <div className="flex items-center gap-2 px-3 py-2.5">
            <span className="h-5 w-5 rounded-full bg-gradient-to-br from-amber-300 to-pink-500 p-[2px]"><span className="block h-full w-full rounded-full border-2 border-white bg-forest" /></span>
            <span className="text-[11px] font-semibold text-ink">iltuoristorante</span>
          </div>
          <Pic className="aspect-square" />
          <div className="px-3 py-2.5">
            <div className="flex gap-2.5 text-ink">
              <Icon name="heart" size={14} stroke={2} />
              <Icon name="chat" size={14} stroke={2} />
              <Icon name="send" size={14} stroke={2} />
            </div>
            <p className="mt-1.5 text-[11px] font-semibold text-ink">{tr("Piace a 248 persone")}</p>
          </div>
        </div>
      ),
    },
    {
      label: tr("Google e TripAdvisor"),
      mock: (
        <div className={card}>
          <div className="grid grid-cols-[2fr_1fr] gap-0.5">
            <Pic className="aspect-square" />
            <div className="grid grid-rows-2 gap-0.5">
              {gallery.map((g) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img key={g} src={g} alt="" loading="lazy" decoding="async" className="block h-full w-full object-cover" />
              ))}
            </div>
          </div>
          <div className="p-3">
            <p className="text-[12.5px] font-semibold leading-tight text-ink">{tr("Il tuo ristorante")}</p>
            <p className="mt-1 flex items-center gap-1 text-[11px] text-muted">
              4,7 <span className="flex text-amber-500">{[0, 1, 2, 3, 4].map((i) => <Icon key={i} name="star" size={10} stroke={2} />)}</span> (312)
            </p>
            <p className="mt-0.5 text-[11px] text-muted">{tr("Ristorante · €€")}</p>
            <p className="mt-1 text-[11px] font-medium text-p-green-ink">{tr("Aperto")}</p>
          </div>
        </div>
      ),
    },
  ];
  return (
    <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4" role="img" aria-label={alt}>
      {uses.map((u, i) => (
        <Reveal key={u.label} delay={i * 80} className="flex h-full flex-col">
          <div className="flex flex-1 items-center rounded-[22px] bg-mist p-3 md:p-5">{u.mock}</div>
          <p className="mt-3 text-[15px] font-medium text-ink">{u.label}</p>
        </Reveal>
      ))}
    </div>
  );
}

/**
 * Preventivo su misura: prende il posto dei pacchetti, che per ora non mostriamo.
 * A sinistra il messaggio e il pulsante, a destra le cose che ci servono per preparare la proposta.
 */
export function CustomQuote({ title, word, text, asks }: { title: string; word: string; text: string; asks: string[] }) {
  return (
    <section id="preventivo" className="scroll-mt-24 py-14 md:py-20">
      <div className="wrap">
        <Reveal>
          <div className="grid gap-10 overflow-hidden rounded-[28px] bg-forest p-6 md:p-12 lg:grid-cols-[1.1fr_1fr] lg:items-center lg:gap-14">
            <div>
              <p className="eyebrow" style={{ color: "#9fe870" }}>{tr("Preventivo su misura")}</p>
              <h2 className="h-section mt-3 text-[#fafaf8]">
                <Hl text={title} word={word} />
              </h2>
              <p className="mt-4 max-w-[520px] text-[17px] leading-relaxed text-[#b9cfa8]">{text}</p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Link href={lp("/contatti/")} className="btn btn-dark">
                  {tr("Chiedi un preventivo")}
                  <Icon name="arrowRight" size={16} stroke={2} />
                </Link>
                <p className="text-[14px] text-[#b9cfa8]">{tr("Gratis e senza impegno. Ti rispondiamo in giornata.")}</p>
              </div>
            </div>
            <div className="rounded-[22px] bg-white/[.06] p-6 md:p-7">
              <p className="text-[15px] font-medium text-white">{tr("Per prepararlo ci basta sapere:")}</p>
              <ul className="mt-5 space-y-3.5">
                {asks.map((a) => (
                  <li key={a} className="flex gap-3 text-[15px] leading-snug text-[#dfe9d6]">
                    <span className="mt-0.5 flex h-5 w-5 flex-none items-center justify-center rounded-full bg-lime text-forest">
                      <Icon name="check" size={12} stroke={2.6} />
                    </span>
                    {a}
                  </li>
                ))}
              </ul>
              <p className="mt-6 border-t border-white/10 pt-5 text-[13.5px] text-[#b9cfa8]">{tr("Nessun pacchetto fisso: paghi solo quello che ti serve davvero.")}</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export type Pack = { name: string; for: string; price: string; points: string[]; popular?: boolean };

/** Pacchetti con prezzi: per ora nascosti nelle pagine (vedi SHOW_PACKAGES), al loro posto c'è CustomQuote. */
export const SHOW_PACKAGES = false;

export function Packages({ items, note }: { items: Pack[]; note?: string }) {
  return (
    <div>
      <div className="grid gap-4 md:grid-cols-3">
        {items.map((p, i) => (
          <Reveal key={p.name} delay={i * 80}>
            <div
              className={`relative flex h-full flex-col rounded-[24px] p-7 ${
                p.popular ? "bg-forest text-[#fafaf8]" : "border border-line bg-white"
              }`}
            >
              {p.popular && (
                <span className="absolute right-6 top-6 rounded-full bg-lime px-2.5 py-1 text-[12px] font-medium text-forest">{tr("Il più scelto")}</span>
              )}
              <h3 className={`text-[22px] font-semibold tracking-[-0.02em] ${p.popular ? "text-white" : "text-ink"}`}>{p.name}</h3>
              <p className={`mt-1.5 text-[14.5px] ${p.popular ? "text-[#b9cfa8]" : "text-muted"}`}>{p.for}</p>
              <p className={`mt-6 text-[30px] font-semibold tracking-[-0.03em] ${p.popular ? "text-white" : "text-ink"}`}>{p.price}</p>
              <ul className="mt-6 flex flex-col gap-2.5 text-[15px]">
                {p.points.map((x) => (
                  <li key={x} className="flex items-start gap-2.5">
                    <Icon name="check" size={16} stroke={2.4} className={`mt-1 flex-none ${p.popular ? "text-lime" : "text-[#16a34a]"}`} />
                    <span className={p.popular ? "text-[#e3eed8]" : "text-text"}>{x}</span>
                  </li>
                ))}
              </ul>
              <Link href={lp("/contatti/")} className={`btn mt-8 w-full ${p.popular ? "btn-dark" : "btn-light"}`}>
                {tr("Chiedi un preventivo")}
              </Link>
            </div>
          </Reveal>
        ))}
      </div>
      {note && <p className="mt-5 text-center text-[13.5px] text-muted">{note}</p>}
    </div>
  );
}

export function Steps({ items }: { items: { t: string; d: string; icon: IconName }[] }) {
  return (
    <ol className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {items.map((s, i) => (
        <Reveal as="li" key={s.t} delay={i * 80} className="relative h-full rounded-[22px] border border-line bg-white p-6">
            <div className="flex items-center justify-between">
              <span className="flex h-11 w-11 items-center justify-center rounded-[12px] bg-lime-soft text-forest">
                <Icon name={s.icon} size={20} />
              </span>
              <span className="font-mono text-[12px] tracking-[0.08em] text-faint">0{i + 1}</span>
            </div>
            <h3 className="mt-5 text-[17px] font-semibold tracking-[-0.015em] text-ink">{s.t}</h3>
            <p className="mt-2 text-[14.5px] leading-relaxed text-muted">{s.d}</p>
        </Reveal>
      ))}
    </ol>
  );
}

export function SectionHead({ eyebrow, title, text, center = false }: { eyebrow?: string; title: React.ReactNode; text?: string; center?: boolean }) {
  return (
    <div className={center ? "mx-auto max-w-[720px] text-center" : "max-w-[720px]"}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2 className="h-section mt-3">{title}</h2>
      {text && <p className={`lead mt-4 ${center ? "mx-auto" : ""} max-w-[620px]`}>{text}</p>}
    </div>
  );
}

const tones = ["#efe7da", "#e6dccb", "#ece3d3", "#e2d7c4", "#f1eadf", "#e8dfcf"];

function WorkCard({ src, n }: { src: string; n: number }) {
  const size = "w-[220px] sm:w-[280px] aspect-[4/5]";
  if (exists(src)) {
    return (
      <div className={`relative flex-none overflow-hidden rounded-[22px] bg-mist ${size}`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt="" loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover" />
      </div>
    );
  }
  return (
    <div className={`relative flex-none overflow-hidden rounded-[22px] ${size}`} style={{ background: tones[n % tones.length] }}>
      <span className="absolute left-4 top-4 rounded-full bg-white/80 px-2.5 py-1 font-mono text-[11px] text-muted">{tr("lavoro-")}{String(n).padStart(2, "0")}</span>
    </div>
  );
}

function WorkRow({ items, reverse }: { items: number[]; reverse?: boolean }) {
  const loop = [...items, ...items];
  return (
    <div className="flex overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_6%,#000_94%,transparent)]">
      {/* La durata cresce con il numero di foto, così la velocità resta la stessa (circa 8,5 secondi a foto). */}
      <div className="flex w-max items-center gap-4 pr-4" style={{ animation: `marquee ${Math.round(items.length * 8.5)}s linear infinite${reverse ? " reverse" : ""}` }}>
        {loop.map((n, i) => (
          <div key={i} aria-hidden={i >= items.length} className="flex">
            <WorkCard n={n} src={`/images/servizi/lavori/lavoro-${String(n).padStart(2, "0")}.webp`} />
          </div>
        ))}
      </div>
    </div>
  );
}

/** Galleria dei lavori: solo foto, su due file che scorrono in direzioni opposte. */
export function Portfolio({ eyebrow, title, text }: { eyebrow: string; title: React.ReactNode; text: string }) {
  return (
    <section aria-label={tr("Alcuni dei nostri lavori")} className="overflow-hidden py-16 md:py-24">
      <div className="wrap">
        <Reveal className="mx-auto max-w-[680px] text-center">
          <p className="eyebrow">{eyebrow}</p>
          <h2 className="h-section mt-3">{title}</h2>
          <p className="lead mx-auto mt-4 max-w-[540px]">{text}</p>
        </Reveal>
      </div>
      <div className="mt-12 flex flex-col gap-4">
        {/* L'ordine alterna le pizze (1-13) a piatti, drink e locali (14-29, senza la 16), così foto simili non finiscono vicine. */}
        <WorkRow items={[1, 14, 2, 19, 12, 25, 3, 22, 13, 23, 5, 28, 7, 17, 27]} />
        <WorkRow items={[8, 15, 11, 20, 4, 24, 9, 26, 6, 21, 10, 18, 29]} reverse />
      </div>
    </section>
  );
}
