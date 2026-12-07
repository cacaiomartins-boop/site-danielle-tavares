import type { TimelineItem } from "../data/clinic";
import { useLang } from "../i18n";
import { CaretDownIcon, GlobeIcon, GraduationIcon, MedalIcon } from "./Icons";

// Um ícone por categoria: formação, certificações, docência/atuação internacional
const ICONS = [GraduationIcon, MedalIcon, GlobeIcon];

// Currículo em formato editorial: datas em bronze discreto, nomes das formações em verde-petróleo, letras maiores
// (pedido dela em 04/12/2026).
function Items({ items }: { items: TimelineItem[] }) {
  return (
    <ul className="grid gap-x-10 md:grid-cols-2">
      {items.map((i) => (
        <li key={i.title + (i.years ?? "")} className="border-t border-petroleo/20 py-4 leading-snug">
          {i.years && (
            <p className="text-[1.05rem] font-medium tracking-wider text-[#6B5127]">{i.years}</p>
          )}
          <p className="font-serif text-[1.4rem] font-medium leading-snug text-petroleo">{i.title}</p>
          {i.where && <p className="mt-1 text-[1.05rem] text-petroleo-escuro">{i.where}</p>}
          {i.note && <p className="text-[1.05rem] text-petroleo-escuro">{i.note}</p>}
          {i.lines?.map((l) => (
            <p key={l} className="mt-1.5 text-[1.02rem] leading-normal text-petroleo-escuro">
              {l}
            </p>
          ))}
        </li>
      ))}
    </ul>
  );
}

export default function Training() {
  const { training, ui } = useLang().c;

  return (
    <section id="formacao" className="section bg-areia-clara">
      <div className="container-x relative grid items-start gap-8 md:grid-cols-[0.8fr_1.2fr] md:gap-14">
        <div>
          <h2 className="h2 md:!text-[2.6rem]">{training.title}</h2>
          <div className="prose-d mt-6 !text-[1.1rem] text-petroleo-escuro">
            {training.intro.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>

          {/* Três destaques, em composição tipográfica */}
          <div className="mt-7 grid gap-4 rounded-2xl bg-marfim px-6 py-6">
            {training.highlights.map((h) => (
              <div key={h.label} className="flex items-center gap-5">
                <div className="flex h-12 w-16 shrink-0 items-center justify-center text-petroleo">
                  {h.value === "globe" ? (
                    <GlobeIcon size="2.6rem" aria-hidden="true" />
                  ) : (
                    <span className="font-serif text-[3rem] font-medium leading-none">{h.value}</span>
                  )}
                </div>
                <p className="text-[1.05rem] leading-snug text-petroleo-escuro">{h.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Três blocos com resumo; os detalhes abrem ao clicar (modelo que ela enviou em 05/12/2026) */}
        <div className="divide-y divide-petroleo/20 rounded-2xl bg-marfim px-5 md:px-8">
          {training.categories.map((cat, i) => {
            const Icon = ICONS[i];
            return (
              <details key={cat.label} className="group py-6">
                <summary className="flex cursor-pointer list-none gap-4 [&::-webkit-details-marker]:hidden md:gap-5">
                  <Icon size="2rem" className="mt-0.5 shrink-0 text-petroleo" aria-hidden="true" />
                  <span className="block">
                    <span className="block font-serif text-[1.5rem] font-semibold leading-tight text-petroleo">
                      {cat.label}
                    </span>
                    <span className="mt-2 block text-[1.05rem] leading-relaxed text-petroleo-escuro">{cat.summary}</span>
                    <span className="mt-3 inline-flex items-center gap-1.5 text-base font-medium text-petroleo underline underline-offset-4">
                      <span className="group-open:hidden">{ui.details}</span>
                      <span className="hidden group-open:inline">{ui.hideDetails}</span>
                      <CaretDownIcon
                        size="1.1rem"
                        className="transition-transform duration-150 group-open:rotate-180 motion-reduce:transition-none"
                        aria-hidden="true"
                      />
                    </span>
                  </span>
                </summary>
                <div className="mt-5">
                  <Items items={cat.items} />
                </div>
              </details>
            );
          })}
        </div>
      </div>
    </section>
  );
}
