import { topics } from "../data/clinic";
import { Branch, Ornament } from "./Decor";
import { CheckIcon } from "./Icons";

export default function Topics() {
  return (
    <section className="section">
      <Branch className="-bottom-10 -right-6 hidden h-[23.75rem] w-[15rem] rotate-6 text-clay-500/20 md:block" />

      <div className="container-x relative">
        <h2 className="h2">{topics.title}</h2>
        <Ornament className="mt-4" />
        <p className="lead mt-4">{topics.intro}</p>

        <ul className="mt-8 grid gap-x-10 gap-y-3 md:grid-cols-2 lg:grid-cols-3">
          {topics.items.map((t) => (
            <li key={t} className="flex gap-3 text-lg text-forest-800">
              <CheckIcon size="1.375rem" className="mt-1 shrink-0 text-clay-500" aria-hidden="true" />
              {t}
            </li>
          ))}
        </ul>

        <p className="mt-8 max-w-[62ch] rounded-2xl bg-sand-100 p-5 text-base leading-relaxed text-ink/75">
          {topics.note}
        </p>
      </div>
    </section>
  );
}
