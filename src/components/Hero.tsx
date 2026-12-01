import { clinic, hero, whatsappUrl } from "../data/clinic";
import { WhatsAppIcon } from "./Icons";
import { Branch, Rings } from "./Decor";

const delay = (s: number) => ({ "--d": `${s}s` }) as React.CSSProperties;

export default function Hero() {
  return (
    // A faixa de confiança (abaixo) ocupa ~8rem, então topo + faixa cabem juntos na primeira tela
    <section id="topo" className="relative flex items-center overflow-hidden md:min-h-[min(calc(100dvh-12rem),38rem)]">
      <Rings className="-right-28 -top-24 h-[32.5rem] w-[32.5rem] text-clay-500/20" />
      <Branch className="-bottom-6 -left-8 hidden h-[18.75rem] w-[11.875rem] -rotate-6 text-forest-800/15 md:block" />

      <div className="container-x relative grid items-center gap-10 py-10 md:grid-cols-[1.15fr_0.85fr] md:gap-14 md:py-8">
        <div>
          <h1 className="rise font-serif text-[2.6rem] font-semibold leading-[1.05] text-forest-800 md:text-6xl" style={delay(0)}>
            {hero.name}
          </h1>
          <p className="rise mt-3 text-base font-bold uppercase tracking-[0.14em] text-clay-600" style={delay(0.08)}>
            {hero.subtitle}
          </p>
          <p
            className="rise mt-6 max-w-[26ch] text-balance font-serif text-3xl font-medium italic leading-tight text-forest-800 md:text-4xl"
            style={delay(0.16)}
          >
            {hero.tagline}
          </p>
          <div className="rise mt-6 max-w-[52ch] space-y-3 text-lg leading-relaxed text-ink/75" style={delay(0.24)}>
            {hero.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>

          <div className="rise mt-8 flex flex-col gap-3 sm:flex-row" style={delay(0.32)}>
            <a href={whatsappUrl()} target="_blank" rel="noreferrer" className="btn-primary">
              <WhatsAppIcon size="1.375rem" /> {clinic.cta}
            </a>
            <a href="#sobre" className="btn-ghost">
              {hero.secondary}
            </a>
          </div>
        </div>

        <div className="rise relative mx-auto w-full max-w-xs md:max-w-[22rem] md:justify-self-center" style={delay(0.2)}>
          <div
            className="absolute -right-3 top-4 h-full w-full rounded-[2.5rem] border border-clay-400/60"
            aria-hidden="true"
          />
          <img
            src={clinic.images.portrait}
            alt={`${clinic.name}, ${clinic.title.toLowerCase()}`}
            className="relative aspect-square w-full rounded-[2.5rem] object-cover shadow-xl"
            width={672}
            height={672}
          />
        </div>
      </div>
    </section>
  );
}
