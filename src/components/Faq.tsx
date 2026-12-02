import { clinic, faq, whatsappUrl } from "../data/clinic";
import { Ornament } from "./Decor";
import { PlusIcon, WhatsAppIcon } from "./Icons";

export default function Faq() {
  return (
    <section id="duvidas" className="section bg-champagne">
      <div className="container-x relative grid gap-7 md:grid-cols-[0.75fr_1.25fr] md:gap-16">
        <div>
          <h2 className="h2">{faq.title}</h2>
          <Ornament className="mt-4" tone="text-petroleo" />
          <p className="lead mt-4">{faq.intro}</p>
          <a href={whatsappUrl()} target="_blank" rel="noreferrer" className="btn-primary mt-6">
            <WhatsAppIcon size="1.375rem" /> {clinic.cta}
          </a>
        </div>

        <div className="space-y-3 self-start">
          {faq.items.map((f) => (
            <details key={f.q} className="group rounded-[1.25rem] bg-marfim px-5 py-2.5">
              <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 font-serif text-xl font-medium text-petroleo [&::-webkit-details-marker]:hidden">
                {f.q}
                <PlusIcon
                  size="1.375rem"
                  className="shrink-0 text-champagne transition-transform duration-150 group-open:rotate-45 motion-reduce:transition-none"
                  aria-hidden="true"
                />
              </summary>
              <p className="mt-1 max-w-[62ch] text-base leading-relaxed text-petroleo">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
