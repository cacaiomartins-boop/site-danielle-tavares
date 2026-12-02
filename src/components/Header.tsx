import { useState } from "react";
import { clinic, nav, whatsappUrl } from "../data/clinic";
import { LeafMark } from "./Decor";
import { CloseIcon, MenuIcon } from "./Icons";

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-petroleo/10 bg-marfim/95 backdrop-blur">
      <div className="container-x flex h-16 items-center justify-between">
        <a href="#topo" className="flex items-center gap-2.5 font-serif text-xl font-medium text-petroleo">
          <LeafMark className="h-7 w-5 text-bronze" />
          {clinic.shortName}
        </a>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Principal">
          {nav.map((l) => (
            <a key={l.href} href={l.href} className="text-base text-ink/70 transition-colors duration-150 hover:text-petroleo">
              {l.label}
            </a>
          ))}
          <a href={whatsappUrl()} target="_blank" rel="noreferrer" className="btn-primary !py-2.5">
            {clinic.cta}
          </a>
        </nav>

        <button
          type="button"
          className="flex h-11 w-11 items-center justify-center rounded-full border border-petroleo/20 text-petroleo md:hidden"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <CloseIcon size="1.375rem" /> : <MenuIcon size="1.375rem" />}
        </button>
      </div>

      {open && (
        <nav className="border-t border-petroleo/10 bg-marfim md:hidden" aria-label="Principal">
          <div className="container-x flex flex-col py-3">
            {nav.map((l) => (
              <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="py-3 text-lg text-petroleo">
                {l.label}
              </a>
            ))}
            <a href={whatsappUrl()} target="_blank" rel="noreferrer" className="btn-primary mt-3">
              {clinic.cta}
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
