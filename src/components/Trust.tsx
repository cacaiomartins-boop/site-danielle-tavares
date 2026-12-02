import { trust } from "../data/clinic";

// Faixa logo abaixo do topo. A nota do Doctoralia saiu daqui (orientação do CFP); o link ficou no rodapé.
export default function Trust() {
  return (
    <section aria-label="Resumo" className="border-y border-champagne/40">
      <dl className="container-x grid divide-y divide-champagne/40 md:grid-cols-3 md:divide-x md:divide-y-0">
        {trust.map((t) => (
          <div key={t.title} className="py-5 md:px-8 md:py-6 md:first:pl-0 md:last:pr-0">
            <dt className="text-lg font-medium text-bronze-dark">{t.title}</dt>
            <dd className="mt-1 text-base text-ink/70">{t.text}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
