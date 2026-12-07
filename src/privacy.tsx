// Página separada da Política de Privacidade (privacidade.html), com a mesma identidade do site.
import React, { useEffect } from "react";
import ReactDOM from "react-dom/client";
import { LeafMark, Ornament } from "./components/Decor";
import Footer from "./components/Footer";
import LangSwitcher from "./components/LangSwitcher";
import { privacy } from "./data/privacy";
import { LangProvider, useLang } from "./i18n";
import "./index.css";

function Page() {
  const { lang, c } = useLang();
  const { clinic, ui } = c;
  const text = privacy[lang];

  useEffect(() => {
    document.title = `${text.title} | ${clinic.name}`;
  }, [text, clinic.name]);

  return (
    <>
      <header className="sticky top-0 z-40 bg-petroleo">
        <div className="container-x flex min-h-[4.5rem] items-center justify-between gap-3 py-2">
          <a href="/" className="flex items-center gap-3 text-marfim">
            <LeafMark className="h-9 w-6" />
            <span className="font-serif text-[1.55rem] font-semibold leading-none md:text-[2rem]">{clinic.shortName}</span>
          </a>
          <LangSwitcher />
        </div>
      </header>

      <main className="container-x py-10 md:py-16">
        <div className="mx-auto max-w-[44rem]">
          <a href="/" className="text-base font-medium underline underline-offset-4">
            ← {ui.backHome}
          </a>
          <h1 className="h2 mt-6">{text.title}</h1>
          <Ornament className="mt-4" tone="text-champagne" />
          <p className="mt-4 text-base text-petroleo-escuro">{text.updated}</p>
          <p className="mt-4 text-[1.05rem] leading-relaxed text-petroleo-escuro">{text.intro}</p>

          {text.sections.map((s) => (
            <section key={s.h} className="mt-9">
              <h2 className="font-serif text-2xl font-medium text-petroleo">{s.h}</h2>
              {s.p.map((p) => (
                <p key={p} className="mt-3 break-words text-[1.05rem] leading-relaxed text-petroleo-escuro">
                  {p}
                </p>
              ))}
            </section>
          ))}
        </div>
      </main>
      <Footer />
    </>
  );
}

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <LangProvider pageMeta={false}>
      <Page />
    </LangProvider>
  </React.StrictMode>,
);
