import { useLang } from "../i18n";

// Faixa logo abaixo do topo. A nota do Doctoralia saiu daqui (orientação do CFP); o link ficou no rodapé.
export default function Trust() {
  const { c } = useLang();
  const { trust, ui } = c;
  return (
    <section aria-label={ui.summaryLabel} className="bg-areia">
      <dl className="container-x grid md:grid-cols-3">
        {trust.map((t) => (
          <div key={t.title} className="py-5 md:px-8 md:py-6 md:first:pl-0 md:last:pr-0">
            <dt className="text-lg font-medium text-petroleo">{t.title}</dt>
            <dd className="mt-1 text-base text-petroleo">{t.text}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
