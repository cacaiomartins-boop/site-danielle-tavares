import { clinic, topics } from "../data/clinic";
import { Ornament } from "./Decor";
import { CheckIcon } from "./Icons";

// Foto delicada de "expansão, movimento e vitalidade": enquanto não houver arquivo (clinic.images.vitality),
// aparece um espaço reservado discreto.
function VitalityPhoto() {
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
  return (
    <div
      className="relative flex aspect-[4/3] w-full items-center justify-center overflow-hidden rounded-[1.5rem] bg-gradient-to-br from-areia via-areia/70 to-salvia/40"
      role="img"
      aria-label="Espaço reservado para uma fotografia"
    >
      <svg viewBox="0 0 200 150" className="h-3/4 w-3/4 text-bronze/40" fill="none" stroke="currentColor" strokeWidth="1">
        {[18, 34, 50, 66].map((r) => (
          <circle key={r} cx="100" cy="82" r={r} />
        ))}
      </svg>
      <span className="absolute bottom-3 right-4 text-xs uppercase tracking-[0.18em] text-ink/40">foto em breve</span>
    </div>
  );
}

export default function Topics() {
  return (
    <section className="section">
      <div className="container-x relative">
        <div className="grid items-center gap-7 md:grid-cols-[1.25fr_0.75fr] md:gap-14">
          <div>
            <h2 className="h2">{topics.title}</h2>
            <Ornament className="mt-4" />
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
            <li key={t} className="flex gap-3 text-base text-ink/85">
              <CheckIcon size="1.2rem" className="mt-0.5 shrink-0 text-bronze" aria-hidden="true" />
              {t}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
