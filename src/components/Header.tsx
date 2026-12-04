import { useState } from "react";
import { clinic, nav, whatsappUrl } from "../data/clinic";
import { LeafMark } from "./Decor";
import { CloseIcon, MenuIcon } from "./Icons";

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-petroleo">
      <div className="container-x flex h-[4.5rem] items-center justify-between gap-3 md:h-20">
        <a href="#topo" className="flex items-center gap-3 text-marfim">
          <LeafMark className="hidden h-9 w-6 text-marfim sm:block" />
          <span className="block">
            <span className="block font-serif text-[1.55rem] font-semibold leading-none md:text-[2rem]">{clinic.shortName}</span>
            <span className="mt-1.5 block text-[0.66rem] leading-snug tracking-wide sm:text-[0.72rem] md:text-[0.78rem]">
              {clinic.title} <span className="whitespace-nowrap">· {clinic.crp}</span>
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-7 xl:flex" aria-label="Principal">
          {nav.map((l) => (
            <a key={l.href} href={l.href} className="text-base font-medium text-marfim transition-colors duration-150 hover:text-areia">
              {l.label}
            </a>
          ))}
          <a href={whatsappUrl()} target="_blank" rel="noreferrer" className="btn-primary !bg-marfim !py-2.5 !text-petroleo hover:!bg-areia">
            {clinic.cta}
          </a>
        </nav>

        <button
          type="button"
          className="flex h-11 w-11 items-center justify-center rounded-full bg-marfim text-petroleo-escuro xl:hidden"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <CloseIcon size="1.375rem" /> : <MenuIcon size="1.375rem" />}
        </button>
      </div>

      {open && (
        <nav className="bg-petroleo xl:hidden" aria-label="Principal">
          <div className="container-x flex flex-col py-3">
            {nav.map((l) => (
              <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="py-3 text-lg text-marfim">
                {l.label}
              </a>
            ))}
            <a href={whatsappUrl()} target="_blank" rel="noreferrer" className="btn-primary mt-3 !bg-marfim !text-petroleo hover:!bg-areia">
              {clinic.cta}
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
