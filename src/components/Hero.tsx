import { clinic, hero, whatsappUrl } from "../data/clinic";
import { WhatsAppIcon } from "./Icons";
import { Branch } from "./Decor";

const delay = (s: number) => ({ "--d": `${s}s` }) as React.CSSProperties;

export default function Hero() {
  return (
    // A faixa logo abaixo ocupa ~8rem, então topo + faixa cabem juntos na primeira tela
    <section id="topo" className="relative flex items-center overflow-hidden md:min-h-[min(calc(100dvh-12rem),38rem)]">
      <Branch className="-bottom-6 -right-10 hidden h-[22rem] w-[14rem] rotate-6 text-champagne/25 md:block" />

      <div className="container-x relative grid items-center gap-7 py-10 md:grid-cols-[1.25fr_0.75fr] md:gap-14 md:py-8">
        <div>
          <p className="rise text-sm font-medium uppercase tracking-[0.22em] text-bronze-dark" style={delay(0)}>
            {hero.label}
          </p>
          <h1
            className="rise mt-4 text-balance font-serif text-[2.3rem] font-medium leading-[1.1] text-petroleo md:text-[3.1rem]"
            style={delay(0.08)}
          >
            {hero.titleStart}
            <em className="font-medium italic text-bronze-dark">{hero.titleEm}</em>
          </h1>
          <p className="rise mt-6 max-w-[42ch] text-lg leading-relaxed text-ink/75 md:text-xl" style={delay(0.16)}>
            {hero.text}
          </p>
          <p className="rise mt-3 max-w-[48ch] text-base leading-relaxed text-ink/60" style={delay(0.22)}>
            {hero.places}
          </p>

          <div className="rise mt-7 md:mt-8" style={delay(0.3)}>
            <a href={whatsappUrl()} target="_blank" rel="noreferrer" className="btn-primary">
              <WhatsAppIcon size="1.375rem" /> {clinic.cta}
            </a>
          </div>
        </div>

        {/* Foto provisória: ela vai enviar fotos profissionais. Troque o arquivo em public/img e o caminho em clinic.ts */}
        <div className="rise relative mx-auto w-full max-w-xs md:max-w-[21rem] md:justify-self-center" style={delay(0.2)}>
          <div
            className="absolute -right-3 top-4 h-full w-full rounded-[1.5rem] border border-champagne/70"
            aria-hidden="true"
          />
          <img
            src={clinic.images.portrait}
            alt={`${clinic.name}, ${clinic.title.toLowerCase()}`}
            className="relative aspect-square w-full rounded-[1.5rem] object-cover shadow-[0_18px_40px_-24px_rgba(36,69,74,0.55)]"
            width={672}
            height={672}
          />
        </div>
      </div>
    </section>
  );
}
