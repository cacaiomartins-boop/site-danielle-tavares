// Idioma do site (PT / ES / EN). A escolha fica salva no aparelho e todos os textos vêm de `c`.
import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { pt, whatsappUrl, type Content } from "./data/clinic";
import { es } from "./data/es";
import { en } from "./data/en";

export type Lang = "pt" | "es" | "en";

export const LANGS: { code: Lang; short: string; name: string }[] = [
  { code: "pt", short: "PT", name: "Português" },
  { code: "es", short: "ES", name: "Español" },
  { code: "en", short: "EN", name: "English" },
];

const DICT: Record<Lang, Content> = { pt, es, en };
const KEY = "lang";

function initial(): Lang {
  try {
    const saved = localStorage.getItem(KEY);
    if (saved === "pt" || saved === "es" || saved === "en") return saved;
  } catch {
    /* sem acesso ao armazenamento: segue em português */
  }
  return "pt";
}

type Ctx = { lang: Lang; setLang: (l: Lang) => void; c: Content; wa: () => string };
const LangContext = createContext<Ctx | null>(null);

// pageMeta={false}: a página cuida do próprio título (Política de Privacidade)
export function LangProvider({ children, pageMeta = true }: { children: ReactNode; pageMeta?: boolean }) {
  const [lang, setLangState] = useState<Lang>(initial);
  const c = DICT[lang];

  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    try {
      localStorage.setItem(KEY, l);
    } catch {
      /* ignora */
    }
  }, []);

  // Idioma da página, título e descrição acompanham a escolha
  useEffect(() => {
    document.documentElement.lang = c.ui.htmlLang;
    if (!pageMeta) return;
    document.title = c.ui.pageTitle;
    document.querySelector('meta[name="description"]')?.setAttribute("content", c.ui.pageDescription);
    document.querySelector('meta[property="og:title"]')?.setAttribute("content", c.ui.pageTitle);
    document.querySelector('meta[property="og:description"]')?.setAttribute("content", c.ui.pageDescription);
  }, [c, pageMeta]);

  const value = useMemo<Ctx>(() => ({ lang, setLang, c, wa: () => whatsappUrl(c.clinic.whatsappMessage) }), [lang, setLang, c]);
  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

export function useLang(): Ctx {
  const v = useContext(LangContext);
  if (!v) throw new Error("useLang fora do LangProvider");
  return v;
}
