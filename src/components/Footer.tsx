import { useLang } from "../i18n";
import { LeafMark } from "./Decor";

const link = "underline underline-offset-4 hover:text-areia";

// Três colunas, símbolo botânico junto ao nome, linha fina e direitos autorais centralizados (pedido dela em 05/12/2026)
export default function Footer() {
  const { clinic, emergency, ui } = useLang().c;
  return (
    <footer className="bg-petroleo pb-24 pt-12 text-marfim md:pb-10 md:pt-16">
      <div className="container-x grid gap-10 text-base leading-loose md:grid-cols-3 md:gap-14">
        <div>
          <div className="flex items-center gap-3">
            <LeafMark className="h-12 w-8 shrink-0" />
            <p className="font-serif text-2xl font-medium leading-tight">{clinic.name}</p>
          </div>
          <p className="mt-5">{clinic.title}</p>
          <p>{clinic.crp}</p>
          <p className="mt-3">{ui.placesLine}</p>
        </div>

        <div>
          <p className="font-serif text-xl font-medium">{ui.contact}</p>
          <p className="mt-4">
            {ui.whatsappWord} {clinic.whatsappLabel}
          </p>
          <p className="break-words">
            <a href={`mailto:${clinic.email}`} className={link}>
              {clinic.email}
            </a>
          </p>
          {clinic.instagram && (
            <p>
              <a href={clinic.instagram} target="_blank" rel="noreferrer" className={link}>
                {ui.instagram}
              </a>
            </p>
          )}
          <p className="mt-3">
            <a href={clinic.doctoralia} target="_blank" rel="noreferrer" className={link}>
              {ui.doctoraliaProfile}
            </a>
          </p>
        </div>

        {/* Aviso de emergência: apoio emocional (CVV) separado de emergência médica (SAMU) */}
        <div>
          <p className="font-serif text-xl font-medium">{emergency.title}</p>
          <p className="mt-4">{emergency.emotional}</p>
          <p className="mt-3">{emergency.urgent}</p>
        </div>
      </div>

      <div className="container-x">
        <div className="mt-10 border-t border-marfim/30 pt-6 text-center text-sm">
          <p>
            © {new Date().getFullYear()} {clinic.name}
          </p>
          <p className="mt-3">
            <a href="/privacidade.html" className={link}>
              {ui.privacy}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
