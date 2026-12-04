import { useEffect, useRef, useState } from "react";
import { LANGS, useLang } from "../i18n";
import { CaretDownIcon, GlobeIcon } from "./Icons";

// Botão de idioma no cabeçalho: abre uma lista com Português, Español e English
export default function LangSwitcher() {
  const { lang, setLang, c } = useLang();
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent | TouchEvent) => {
      if (box.current && !box.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("touchstart", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("touchstart", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const current = LANGS.find((l) => l.code === lang)!;

  return (
    <div ref={box} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`${c.ui.language}: ${current.name}`}
        className="flex h-11 items-center gap-1.5 rounded-full border border-marfim/60 px-3.5 text-sm font-medium text-marfim transition-colors hover:bg-marfim/10"
      >
        <GlobeIcon size="1.25rem" />
        <span>{current.short}</span>
        <CaretDownIcon size="0.8rem" className={`transition-transform ${open ? "rotate-180" : ""}`} />
      </button>

      {open && (
        <ul
          role="listbox"
          aria-label={c.ui.language}
          className="absolute right-0 top-[calc(100%+0.5rem)] z-50 min-w-[10.5rem] overflow-hidden rounded-2xl bg-marfim py-1.5 shadow-lg"
        >
          {LANGS.map((l) => (
            <li key={l.code} role="option" aria-selected={l.code === lang}>
              <button
                type="button"
                lang={l.code}
                onClick={() => {
                  setLang(l.code);
                  setOpen(false);
                }}
                className={`flex w-full items-center justify-between gap-4 px-4 py-2.5 text-left text-base text-petroleo transition-colors hover:bg-areia ${
                  l.code === lang ? "font-semibold" : ""
                }`}
              >
                <span>{l.name}</span>
                <span className="text-xs tracking-wider">{l.short}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
