import { useState } from "react";
import { mapEmbedUrl, mapOpenUrl, mapSection } from "../data/clinic";
import { Ornament } from "./Decor";
import { PinIcon } from "./Icons";

export default function MapSection() {
  const [active, setActive] = useState(0);
  const place = mapSection.places[active];

  return (
    <section id="mapa" className="section">
      <div className="container-x relative grid items-center gap-7 md:grid-cols-[0.8fr_1.2fr] md:gap-14">
        <div>
          <h2 className="h2">{mapSection.title}</h2>
          <Ornament className="mt-4" />
          <p className="lead mt-4">{mapSection.intro}</p>

          <div role="tablist" aria-label="Consultórios" className="mt-5 flex flex-wrap gap-3">
            {mapSection.places.map((p, i) => (
              <button
                key={p.name}
                type="button"
                role="tab"
                aria-selected={i === active}
                onClick={() => setActive(i)}
                className={`btn !py-2.5 ${
                  i === active
                    ? "bg-petroleo text-marfim"
                    : "border border-petroleo/30 text-petroleo hover:bg-petroleo hover:text-marfim"
                }`}
              >
                {p.name}
              </button>
            ))}
          </div>

          <p className="mt-5 max-w-[48ch] text-base leading-relaxed text-ink/75">{mapSection.locate}</p>

          <p className="mt-4 flex items-start gap-3 text-base text-ink/80">
            <PinIcon size="1.5rem" className="mt-0.5 shrink-0 text-bronze" aria-hidden="true" />
            {place.address}
          </p>
          <a
            href={mapOpenUrl(place.query)}
            target="_blank"
            rel="noreferrer"
            className="mt-2 inline-block text-base font-medium text-bronze-dark hover:underline"
          >
            Abrir no Google Maps
          </a>

          <p className="mt-5 font-serif text-xl font-medium italic text-bronze-dark">{mapSection.online}</p>
        </div>

        <div className="overflow-hidden rounded-[1.5rem] border border-petroleo/10 bg-areia">
          <iframe
            key={place.query}
            title={`Mapa do consultório em ${place.name}`}
            src={mapEmbedUrl(place.query)}
            className="block h-[20rem] w-full md:h-[26rem]"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
      </div>
    </section>
  );
}
