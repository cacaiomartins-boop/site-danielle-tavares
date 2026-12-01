import { clinic, cta, whatsappUrl } from "../data/clinic";
import { Branch, Ornament } from "./Decor";
import { WhatsAppIcon } from "./Icons";

export default function Cta() {
  return (
    <section className="section">
      <div className="container-x relative">
        <div className="relative overflow-hidden rounded-[2rem] bg-forest-800 px-6 py-14 text-center text-sand-50 md:px-16 md:py-16">
          <Branch className="-bottom-4 -left-6 hidden h-[18.75rem] w-[11.875rem] -rotate-6 text-sand-50/15 md:block" />
          <Branch className="-bottom-4 -right-6 hidden h-[18.75rem] w-[11.875rem] rotate-6 -scale-x-100 text-sand-50/15 md:block" />

          <div className="relative">
            <h2 className="mx-auto max-w-[18ch] text-balance font-serif text-4xl font-semibold md:text-6xl">{cta.title}</h2>
            <Ornament center className="mt-5 !text-clay-400" />
            <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-sand-50/80">{cta.text}</p>
            <a href={whatsappUrl()} target="_blank" rel="noreferrer" className="btn-primary mt-8">
              <WhatsAppIcon size="1.375rem" /> {clinic.cta}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
