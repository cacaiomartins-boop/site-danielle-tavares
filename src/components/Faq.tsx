import { clinic, faq, whatsappUrl } from "../data/clinic";
import { Ornament, Rings } from "./Decor";
import { PlusIcon, WhatsAppIcon } from "./Icons";

export default function Faq() {
  return (
    <section id="duvidas" className="section bg-sand-100">
      <Rings className="-bottom-44 -left-40 h-[30rem] w-[30rem] text-clay-500/20" />

      <div className="container-x relative grid gap-10 md:grid-cols-[0.75fr_1.25fr] md:gap-16">
        <div>
          <h2 className="h2">{faq.title}</h2>
          <Ornament className="mt-4" />
          <p className="lead mt-4">{faq.intro}</p>
          <a href={whatsappUrl()} target="_blank" rel="noreferrer" className="btn-primary mt-6">
            <WhatsAppIcon size="1.375rem" /> {clinic.cta}
          </a>
        </div>

        <div className="divide-y divide-forest-800/15 border-y border-forest-800/15 self-start">
          {faq.items.map((f) => (
            <details key={f.q} className="group py-4">
              <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 font-serif text-xl font-semibold text-forest-800 [&::-webkit-details-marker]:hidden">
                {f.q}
                <PlusIcon
                  size="1.375rem"
                  className="shrink-0 text-clay-500 transition-transform duration-150 group-open:rotate-45 motion-reduce:transition-none"
                  aria-hidden="true"
                />
              </summary>
              <p className="mt-1 max-w-[62ch] text-base leading-relaxed text-ink/75">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
