import { useLang } from "../i18n";
import { Ornament } from "./Decor";
import { PAL_MARFIM, Tree } from "./Foliage";
import { PlusIcon, WhatsAppIcon } from "./Icons";

export default function Faq() {
  const { c, wa } = useLang();
  const { clinic, faq } = c;
  return (
    <section id="duvidas" className="section">
      <Tree seed={9} palette={PAL_MARFIM} className="-left-6 bottom-0 hidden h-[17rem] w-[12rem] xl:block" />
      <div className="container-x relative grid gap-7 md:grid-cols-[0.75fr_1.25fr] md:gap-16">
        <div>
          <h2 className="h2">{faq.title}</h2>
          <Ornament className="mt-4" tone="text-champagne" />
          <p className="lead mt-4">{faq.intro}</p>
          <a href={wa()} target="_blank" rel="noreferrer" className="btn-primary mt-6">
            <WhatsAppIcon size="1.375rem" /> {clinic.cta}
          </a>
        </div>

        <div className="space-y-3 self-start">
          {faq.items.map((f) => (
            <details key={f.q} className="group rounded-[1.25rem] bg-areia px-5 py-2.5">
              <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 font-serif text-xl font-medium text-petroleo [&::-webkit-details-marker]:hidden">
                {f.q}
                <PlusIcon
                  size="1.375rem"
                  className="shrink-0 text-petroleo transition-transform duration-150 group-open:rotate-45 motion-reduce:transition-none"
                  aria-hidden="true"
                />
              </summary>
              <div className="mt-2 max-w-[62ch] space-y-3 pb-2 text-base leading-relaxed text-petroleo-escuro">
                {f.a.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
