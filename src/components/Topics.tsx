import { useLang } from "../i18n";
import { Ornament } from "./Decor";

// Foto delicada de "expansão, movimento e vitalidade": só aparece quando houver arquivo em clinic.images.vitality.
function VitalityPhoto() {
  const { clinic } = useLang().c;
  if (clinic.images.vitality) {
    return (
      <img
        src={clinic.images.vitality}
        alt=""
        className="aspect-[4/3] w-full rounded-[1.5rem] object-cover"
        loading="lazy"
      />
    );
  }
  // Sem foto ainda: não mostra nada (nada de "foto em breve" no site público)
  return null;
}

export default function Topics() {
  const { clinic, topics } = useLang().c;
  return (
    <section className="section bg-areia">
      <div className="container-x relative">
        <div className={`grid items-center gap-7 md:gap-14 ${clinic.images.vitality ? "md:grid-cols-[1.25fr_0.75fr]" : ""}`}>
          <div>
            <h2 className="h2">{topics.title}</h2>
            <Ornament className="mt-4" tone="text-petroleo" />
            <div className="prose-d mt-6 max-w-[62ch] [&>p]:mb-5 [&>p:last-child]:mb-0">
              {topics.intro.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>
          <VitalityPhoto />
        </div>

        <p className="mt-9 text-lg font-medium text-petroleo md:mt-10">{topics.listLead}</p>
        <ul className="mt-5 grid gap-x-20 gap-y-3.5 md:grid-cols-2">
          {topics.items.map((t) => (
            <li key={t} className="flex items-baseline gap-3.5 text-base text-petroleo">
              <span className="h-1 w-1 shrink-0 -translate-y-[0.2rem] rounded-full bg-petroleo/70" aria-hidden="true" />
              {t}
            </li>
          ))}
        </ul>

        {/* Frase em destaque, centralizada, depois da lista (pedido dela em 04/12/2026) */}
        <p className="mx-auto mt-9 max-w-[46rem] text-balance text-center font-serif text-[1.45rem] font-medium italic leading-snug text-petroleo md:mt-12 md:text-[1.85rem]">
          {topics.highlight}
        </p>
      </div>
    </section>
  );
}
