import { useLang } from "../i18n";
import { Ornament } from "./Decor";
import { PAL_AREIA, Tree } from "./Foliage";
import { CheckIcon } from "./Icons";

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
      <Tree seed={23} palette={PAL_AREIA} className="right-[7%] top-6 hidden h-[16rem] w-[11.4rem] lg:block" />
      <div className="container-x relative">
        <div className={`grid items-center gap-7 md:gap-14 ${clinic.images.vitality ? "md:grid-cols-[1.25fr_0.75fr]" : ""}`}>
          <div>
            <h2 className="h2">{topics.title}</h2>
            <Ornament className="mt-4" tone="text-petroleo" />
            <div className="prose-d mt-5 max-w-[62ch]">
              {topics.intro.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>
          <VitalityPhoto />
        </div>

        <p className="mt-7 text-lg font-medium text-petroleo md:mt-8">{topics.listLead}</p>
        <ul className="mt-4 grid gap-x-12 gap-y-2.5 md:grid-cols-2">
          {topics.items.map((t) => (
            <li key={t} className="flex gap-3 text-base text-petroleo">
              <CheckIcon size="1.2rem" className="mt-0.5 shrink-0 text-petroleo" aria-hidden="true" />
              {t}
            </li>
          ))}
        </ul>

        {/* Frase em destaque, centralizada, depois da lista (pedido dela em 04/12/2026) */}
        <p className="mx-auto mt-8 max-w-[46rem] text-balance text-center font-serif text-[1.45rem] font-medium italic leading-snug text-petroleo md:mt-10 md:text-[1.85rem]">
          {topics.highlight}
        </p>
      </div>
    </section>
  );
}
