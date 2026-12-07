import { useState } from "react";
import { mapEmbedUrl, mapOpenUrl } from "../data/clinic";
import { useLang } from "../i18n";
import { LeafMark, Ornament } from "./Decor";
import { PinIcon, VideoIcon } from "./Icons";

// Disposição pedida por ela em 05/12/2026: botões (Leblon, Copacabana, Online), foto do local em destaque,
// endereço logo abaixo, "Como chegar" discreto e mapa que só abre ao clicar.
// O mapa só ser carregado no clique também evita cookies do Google sem a pessoa pedir (LGPD).
export default function MapSection() {
  const { mapSection, ui } = useLang().c;
  const [active, setActive] = useState(0);
  const [showMap, setShowMap] = useState(false);
  const place = mapSection.places[active]; // undefined quando "Online" está selecionado
  const tabs = [...mapSection.places.map((p) => p.name), mapSection.online.name];

  return (
    <section id="mapa" className="section">
      <div className="container-x relative grid items-start gap-7 md:grid-cols-[0.9fr_1.1fr] md:gap-14">
        <div>
          <h2 className="h2">{mapSection.title}</h2>
          <Ornament className="mt-4" />
          <p className="lead mt-4 !text-petroleo-escuro">{mapSection.intro}</p>
          <p className="lead mt-3 !text-petroleo-escuro">{mapSection.intro2}</p>

          <div role="tablist" aria-label={ui.tabsOffices} className="mt-6 flex flex-wrap gap-3">
            {tabs.map((name, i) => (
              <button
                key={name}
                type="button"
                role="tab"
                aria-selected={i === active}
                onClick={() => {
                  setActive(i);
                  setShowMap(false);
                }}
                className={`btn !py-2.5 ${
                  i === active
                    ? "bg-petroleo text-marfim"
                    : "border border-salvia text-petroleo hover:bg-petroleo hover:text-marfim"
                }`}
              >
                {name}
              </button>
            ))}
          </div>
        </div>

        <div role="tabpanel">
          {place?.photo ? (
            <img
              src={place.photo}
              alt={`${ui.mapOf} ${place.name}`}
              className="aspect-[16/10] w-full rounded-[1.5rem] object-cover"
              loading="lazy"
            />
          ) : (
            // Sem foto (Copacabana, por enquanto) ou atendimento online: quadro com o mesmo destaque
            <div className="flex aspect-[16/10] w-full flex-col items-center justify-center gap-4 rounded-[1.5rem] bg-areia text-petroleo">
              {place ? (
                <LeafMark className="h-20 w-14" />
              ) : (
                <VideoIcon size="4rem" aria-hidden="true" />
              )}
              <p className="px-6 text-center font-serif text-3xl font-medium">
                {place ? place.name : mapSection.online.title}
              </p>
            </div>
          )}

          {place ? (
            <>
              <p className="mt-5 flex items-start gap-3 text-[1.05rem] text-petroleo-escuro">
                <PinIcon size="1.5rem" className="mt-0.5 shrink-0 text-petroleo" aria-hidden="true" />
                {place.address}
              </p>
              <div className="mt-3 flex flex-wrap gap-x-7 gap-y-2 text-base font-medium text-petroleo">
                <a
                  href={mapOpenUrl(place.query)}
                  target="_blank"
                  rel="noreferrer"
                  className="underline underline-offset-4"
                >
                  {ui.directions}
                </a>
                <button
                  type="button"
                  aria-expanded={showMap}
                  onClick={() => setShowMap((v) => !v)}
                  className="underline underline-offset-4"
                >
                  {showMap ? ui.hideMap : ui.showMap}
                </button>
              </div>
              {showMap ? (
                <iframe
                  key={place.query}
                  title={`${ui.mapOf} ${place.name}`}
                  src={mapEmbedUrl(place.query, ui.mapHl)}
                  className="mt-4 block h-[15rem] w-full rounded-[1.25rem] bg-areia"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              ) : (
                <p className="mt-2 text-sm text-petroleo-escuro">{ui.mapNotice}</p>
              )}
            </>
          ) : (
            <p className="mt-5 text-[1.05rem] leading-relaxed text-petroleo-escuro">{mapSection.online.text}</p>
          )}
        </div>
      </div>
    </section>
  );
}
