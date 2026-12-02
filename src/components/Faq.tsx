import { clinic, faq, whatsappUrl } from "../data/clinic";
import { Ornament } from "./Decor";
import { PlusIcon, WhatsAppIcon } from "./Icons";

export default function Faq() {
  return (
    <section id="duvidas" className="section bg-areia/50">
      <div className="container-x relative grid gap-7 md:grid-cols-[0.75fr_1.25fr] md:gap-16">
        <div>
          <h2 className="h2">{faq.title}</h2>
          <Ornament className="mt-4" />
          <p className="lead mt-4">{faq.intro}</p>
          <a href={whatsappUrl()} target="_blank" rel="noreferrer" className="btn-primary mt-6">
            <WhatsAppIcon size="1.375rem" /> {clinic.cta}
          </a>
        </div>

        <div className="divide-y divide-petroleo/15 self-start border-y border-petroleo/15">
          {faq.items.map((f) => (
            <details key={f.q} className="group py-4">
              <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 font-serif text-xl font-medium text-petroleo [&::-webkit-details-marker]:hidden">
                {f.q}
                <PlusIcon
                  size="1.375rem"
                  className="shrink-0 text-bronze transition-transform duration-150 group-open:rotate-45 motion-reduce:transition-none"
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
