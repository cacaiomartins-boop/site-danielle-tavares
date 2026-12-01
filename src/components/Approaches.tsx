import { approaches } from "../data/clinic";
import { Ornament, Rings } from "./Decor";

export default function Approaches() {
  return (
    <section id="abordagem" className="section bg-forest-800 text-sand-50">
      <Rings className="-bottom-40 -right-32 h-[32.5rem] w-[32.5rem] text-sand-50/10" />

      <div className="container-x relative">
        <h2 className="h2 !text-sand-50">{approaches.title}</h2>
        <Ornament className="mt-4 !text-clay-400" />
        <p className="mt-4 max-w-[62ch] text-lg leading-relaxed text-sand-50/75">{approaches.intro}</p>

        <dl className="mt-8 divide-y divide-sand-50/15 border-y border-sand-50/15">
          {approaches.items.map((a) => (
            <div
              key={a.title}
              className="group grid gap-1 py-5 [@media(max-height:720px)]:py-3 transition-colors duration-150 hover:bg-sand-50/5 md:grid-cols-[0.7fr_1.3fr] md:gap-10 md:px-3"
            >
              <dt className="font-serif text-2xl font-semibold transition-colors duration-150 group-hover:text-clay-400">
                {a.title}
              </dt>
              <dd className="max-w-[60ch] text-lg text-sand-50/75">{a.text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
