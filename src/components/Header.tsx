import { useState } from "react";
import { useLang } from "../i18n";
import { LeafMark } from "./Decor";
import { CloseIcon, MenuIcon } from "./Icons";
import LangSwitcher from "./LangSwitcher";

export default function Header() {
  const [open, setOpen] = useState(false);
  const { c, wa } = useLang();
  const { clinic, nav, ui } = c;

  return (
    <header className="sticky top-0 z-40 bg-petroleo">
      <div className="container-x flex min-h-[4.5rem] items-center justify-between gap-3 py-2 md:h-20 md:py-0">
        <a href="#topo" className="flex items-center gap-3 text-marfim">
          <LeafMark className="hidden h-9 w-6 text-marfim sm:block" />
          <span className="block">
            <span className="block whitespace-nowrap font-serif text-[1.35rem] font-semibold leading-none sm:text-[1.55rem] md:text-[2rem]">{clinic.shortName}</span>
            <span className="mt-1.5 block text-[0.7rem] leading-snug tracking-wide sm:text-[0.72rem] md:text-[0.78rem]">
              {clinic.title} <span className="whitespace-nowrap">· {clinic.crp}</span>
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-5 xl:flex" aria-label={ui.navLabel}>
          {nav.map((l) => (
            <a key={l.href} href={l.href} className="text-base font-medium text-marfim transition-colors duration-150 hover:text-areia">
              {l.label}
            </a>
          ))}
          <LangSwitcher />
          <a href={wa()} target="_blank" rel="noreferrer" className="btn-primary !bg-marfim !py-2.5 !text-petroleo hover:!bg-areia">
            {clinic.cta}
          </a>
        </nav>

        <div className="flex items-center gap-2 xl:hidden">
          <LangSwitcher />
          <button
            type="button"
            className="flex h-11 w-11 items-center justify-center rounded-full bg-marfim text-petroleo-escuro"
            aria-label={open ? ui.menuClose : ui.menuOpen}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <CloseIcon size="1.375rem" /> : <MenuIcon size="1.375rem" />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="bg-petroleo xl:hidden" aria-label={ui.navLabel}>
          <div className="container-x flex flex-col py-3">
            {nav.map((l) => (
              <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="py-3 text-lg text-marfim">
                {l.label}
              </a>
            ))}
            <a href={wa()} target="_blank" rel="noreferrer" className="btn-primary mt-3 !bg-marfim !text-petroleo hover:!bg-areia">
              {clinic.cta}
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
