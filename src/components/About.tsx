import { about, beyond } from "../data/clinic";
import { Ornament } from "./Decor";

export default function About() {
  return (
    <section id="sobre" className="section">
      <div className="container-x relative grid items-center gap-8 md:grid-cols-[1.1fr_0.9fr] md:gap-16">
        <div>
          <h2 className="h2">{about.title}</h2>
          <Ornament className="mt-4" />
          <div className="prose-d mt-6 max-w-[62ch] text-lg">
            {about.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>

        {/* Destaque pedido por ela (último parágrafo do texto "Para além do sofrimento") */}
        <figure className="relative rounded-[1.5rem] bg-petroleo px-8 py-9 text-marfim md:px-10">
          <span className="block font-serif text-[4rem] leading-none text-champagne" aria-hidden="true">
            “
          </span>
          <blockquote className="-mt-3 font-serif text-[1.7rem] font-medium italic leading-snug">
            {beyond.highlight}
          </blockquote>
        </figure>
      </div>
    </section>
  );
}
