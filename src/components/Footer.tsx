import { useLang } from "../i18n";

export default function Footer() {
  const { clinic, emergency, ui } = useLang().c;
  return (
    <footer className="bg-petroleo py-9 md:py-10">
      <div className="container-x grid gap-6 text-base text-marfim md:grid-cols-3 md:gap-10">
        <div>
          <p className="font-serif text-xl font-medium text-marfim">{clinic.name}</p>
          <p>{clinic.title}</p>
          <p>{clinic.crp}</p>
          <p className="mt-3">{ui.placesLine}</p>
          <p>{ui.whatsappWord} {clinic.whatsappLabel}</p>
          <p>
            <a href={`mailto:${clinic.email}`} className="underline underline-offset-4 hover:text-areia">
              {clinic.email}
            </a>
          </p>
        </div>

        {/* Aviso de emergência: apoio emocional (CVV) separado de emergência médica (SAMU) */}
        <div className="md:col-span-2">
          <p className="font-medium text-marfim">{emergency.title}</p>
          <p className="mt-1">{emergency.emotional}</p>
          <p>{emergency.urgent}</p>
          <p className="mt-4 text-sm text-marfim">
            © {new Date().getFullYear()} {clinic.name} ·{" "}
            <a
              href={clinic.doctoralia}
              target="_blank"
              rel="noreferrer"
              className="underline underline-offset-4 hover:text-areia"
            >
              {ui.doctoraliaProfile}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
