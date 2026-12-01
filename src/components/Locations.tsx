import { clinic, locations, whatsappUrl } from "../data/clinic";
import { Arc, Ornament } from "./Decor";
import { PinIcon, VideoIcon, WhatsAppIcon } from "./Icons";

export default function Locations() {
  return (
    <section id="atendimento" className="section bg-sand-100">
      <Arc className="-bottom-16 -left-16 hidden h-[20rem] w-[20rem] text-clay-500/25 md:block" />

      <div className="container-x relative grid items-stretch gap-10 md:grid-cols-[1.05fr_0.95fr] md:gap-14">
        <div>
          <h2 className="h2">{locations.title}</h2>
          <Ornament className="mt-4 [@media(max-height:720px)]:hidden" />
          <p className="lead mt-4">{locations.intro}</p>

          <ul className="mt-6 divide-y divide-forest-800/10 border-y border-forest-800/10">
            {locations.items.map((l) => (
              <li key={l.name} className="flex gap-4 py-3 [@media(max-height:720px)]:py-2">
                {l.map ? (
                  <PinIcon size="1.625rem" className="mt-1 shrink-0 text-clay-500" aria-hidden="true" />
                ) : (
                  <VideoIcon size="1.625rem" className="mt-1 shrink-0 text-clay-500" aria-hidden="true" />
                )}
                <div className="flex-1">
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="font-serif text-2xl font-semibold text-forest-800">{l.name}</h3>
                    {l.map && (
                      <a
                        href={l.map}
                        target="_blank"
                        rel="noreferrer"
                        className="shrink-0 text-base font-bold text-clay-600 hover:underline"
                      >
                        Ver no mapa
                      </a>
                    )}
                  </div>
                  <p className="text-base text-ink/80">{l.address}</p>
                  <p className="text-base text-ink/60">{l.detail}</p>
                </div>
              </li>
            ))}
          </ul>

          <p className="mt-5 text-base text-ink/75">{locations.payment}</p>

          <a href={whatsappUrl()} target="_blank" rel="noreferrer" className="btn-primary mt-5">
            <WhatsAppIcon size="1.375rem" /> {clinic.cta}
          </a>
        </div>

        <div className="relative min-h-[16.25rem]">
          <div
            className="absolute -left-3 top-4 h-full w-full rounded-3xl border border-clay-400/60"
            aria-hidden="true"
          />
          <img
            src={clinic.images.leblon}
            alt="Fachada do prédio do consultório no Leblon, Rio de Janeiro"
            className="relative h-full min-h-[16.25rem] w-full rounded-3xl object-cover shadow-xl"
            loading="lazy"
            width={1280}
            height={688}
          />
        </div>
      </div>
    </section>
  );
}
