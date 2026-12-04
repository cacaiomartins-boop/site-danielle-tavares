import { useLang } from "../i18n";
import { LeafMark, Ornament } from "./Decor";
import { PAL_AREIA, Sprig } from "./Foliage";
import { WhatsAppIcon } from "./Icons";

export default function Cta() {
  const { c, wa } = useLang();
  const { clinic, cta } = c;
  return (
    <section className="section bg-areia">
      <div className="container-x relative">
        <Sprig seed={41} palette={PAL_AREIA} className="-left-4 -top-12 hidden h-[11rem] w-[7.3rem] md:block" />
        <Sprig seed={42} palette={PAL_AREIA} className="-right-4 -top-12 hidden h-[11rem] w-[7.3rem] -scale-x-100 md:block" />
        <div className="relative rounded-[1.5rem] bg-petroleo px-6 py-12 text-center text-marfim md:px-16 md:py-16">
          <LeafMark className="mx-auto h-12 w-9 text-marfim" />
          <h2 className="mx-auto mt-5 max-w-[20ch] text-balance font-serif text-4xl font-medium md:text-[3.2rem] md:leading-[1.1]">
            {cta.title}
          </h2>
          <Ornament center className="mt-5" tone="text-marfim" />
          <div className="mx-auto mt-5 max-w-xl space-y-2 text-lg leading-relaxed text-marfim">
            {cta.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-marfim">{cta.places}</p>
          <a href={wa()} target="_blank" rel="noreferrer" className="btn-primary mt-7 !bg-marfim !text-petroleo hover:!bg-areia">
            <WhatsAppIcon size="1.375rem" /> {clinic.cta}
          </a>
        </div>
      </div>
    </section>
  );
}
