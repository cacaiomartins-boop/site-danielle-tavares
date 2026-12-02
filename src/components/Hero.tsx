import { clinic, hero, whatsappUrl } from "../data/clinic";
import { WhatsAppIcon } from "./Icons";
import { ArchLines } from "./Decor";
import { PAL_MARFIM, Sprig, Tree } from "./Foliage";

const delay = (s: number) => ({ "--d": `${s}s` }) as React.CSSProperties;

export default function Hero() {
  return (
    // A faixa logo abaixo ocupa ~8rem, então topo + faixa cabem juntos na primeira tela
    <section id="topo" className="relative flex items-center overflow-hidden md:min-h-[min(calc(100dvh-12rem),38rem)]">
      {/* Arcos e árvore ao fundo, do lado da foto */}
      <ArchLines rings={5} className="pointer-events-none absolute -right-10 top-0 hidden h-[34rem] w-[25rem] text-areia md:block" />
      <Tree seed={11} palette={PAL_MARFIM} className="-right-14 bottom-0 hidden h-[27rem] w-[19.3rem] xl:block" />

      <div className="container-x relative grid items-center gap-9 py-10 md:grid-cols-[1.25fr_0.75fr] md:gap-14 md:py-8">
        <div>
          <p className="rise text-sm font-medium uppercase tracking-[0.22em] text-petroleo" style={delay(0)}>
            {hero.label}
          </p>
          <h1
            className="rise mt-4 text-balance font-serif text-[2.3rem] font-medium leading-[1.1] text-petroleo md:text-[3.1rem]"
            style={delay(0.08)}
          >
            {hero.titleStart}
            <em className="font-medium italic text-petroleo">{hero.titleEm}</em>
          </h1>
          <p className="rise mt-6 max-w-[42ch] text-lg leading-relaxed text-petroleo md:text-xl" style={delay(0.16)}>
            {hero.text}
          </p>
          <p className="rise mt-3 max-w-[48ch] text-base leading-relaxed text-petroleo" style={delay(0.22)}>
            {hero.places}
          </p>

          <div className="rise mt-7 md:mt-8" style={delay(0.3)}>
            <a href={whatsappUrl()} target="_blank" rel="noreferrer" className="btn-primary">
              <WhatsAppIcon size="1.375rem" /> {clinic.cta}
            </a>
          </div>
        </div>

        {/* Foto provisória: ela vai enviar fotos profissionais. Troque o arquivo em public/img e o caminho em clinic.ts */}
        <div className="rise relative mx-auto w-full max-w-[15rem] md:max-w-[18rem] md:justify-self-center" style={delay(0.2)}>
          <div className="absolute -left-5 top-5 h-full w-full rounded-t-full rounded-b-[1.5rem] bg-areia" aria-hidden="true" />
          <div
            className="absolute -right-3 -top-3 h-full w-full rounded-t-full rounded-b-[1.5rem] border border-champagne"
            aria-hidden="true"
          />
          <img
            src={clinic.images.portrait}
            alt={`${clinic.name}, ${clinic.title.toLowerCase()}`}
            className="relative aspect-[4/5] w-full rounded-t-full rounded-b-[1.5rem] object-cover object-[30%_50%]"
            width={672}
            height={672}
          />
          <Sprig seed={21} palette={PAL_MARFIM} className="-bottom-3 -right-9 h-[8.5rem] w-[5.7rem] -scale-x-100" />
          <div className="absolute -bottom-4 -left-5 rounded-2xl bg-champagne px-5 py-3 text-marfim">
            <p className="font-serif text-lg font-medium leading-tight">{clinic.title}</p>
            <p className="text-sm">{clinic.crp}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
