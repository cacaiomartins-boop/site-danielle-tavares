import { clinic, locations, whatsappUrl } from "../data/clinic";
import { Ornament } from "./Decor";
import { GHOST_MARFIM, Sprig } from "./Foliage";
import { PinIcon, VideoIcon, WhatsAppIcon } from "./Icons";

export default function Locations() {
  return (
    <section id="atendimento" className="section">
      <Sprig seed={6} palette={GHOST_MARFIM} stem="stroke-areia" className="-left-4 bottom-0 hidden h-[14rem] w-[9.4rem] md:block" />
      <div className="container-x relative grid items-start gap-8 md:grid-cols-[1.05fr_0.95fr] md:gap-14">
        <div>
          <h2 className="h2 md:!text-[2.6rem]">{locations.title}</h2>
          <Ornament className="mt-4" tone="text-champagne" />
          <p className="lead mt-4">{locations.intro}</p>

          <ul className="mt-6 space-y-2">
            {locations.items.map((l) => (
              <li key={l.name} className="flex gap-4 py-3.5">
                {l.map ? (
                  <PinIcon size="1.5rem" className="mt-1 shrink-0 text-petroleo" aria-hidden="true" />
                ) : (
                  <VideoIcon size="1.5rem" className="mt-1 shrink-0 text-petroleo" aria-hidden="true" />
                )}
                <div className="flex-1">
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="font-serif text-2xl font-medium text-petroleo">{l.name}</h3>
                    {l.map && (
                      <a
                        href={l.map}
                        target="_blank"
                        rel="noreferrer"
                        className="shrink-0 text-base font-medium text-petroleo hover:underline"
                      >
                        Ver no mapa
                      </a>
                    )}
                  </div>
                  <p className="text-base text-petroleo">{l.address}</p>
                  <p className="text-base text-petroleo">{l.detail}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <img
            src={clinic.images.leblon}
            alt="Fachada do prédio do consultório no Leblon, Rio de Janeiro"
            className="aspect-[16/9] w-full rounded-[1.5rem] object-cover"
            loading="lazy"
            width={1280}
            height={688}
          />
          <h3 className="mt-6 font-serif text-2xl font-medium text-petroleo">{locations.infoTitle}</h3>
          <div className="prose-d mt-2 !text-base">
            {locations.info.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <a href={whatsappUrl()} target="_blank" rel="noreferrer" className="btn-primary mt-5">
            <WhatsAppIcon size="1.375rem" /> {clinic.cta}
          </a>
        </div>
      </div>
    </section>
  );
}
