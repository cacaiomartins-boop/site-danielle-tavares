import { about } from "../data/clinic";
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

        {/* Frase do próprio currículo dela */}
        <figure className="relative rounded-[1.5rem] bg-areia/60 px-8 py-9 md:px-10">
          <span className="absolute -top-4 left-8 font-serif text-[4.5rem] leading-none text-champagne" aria-hidden="true">
            “
          </span>
          <blockquote className="font-serif text-[1.9rem] font-medium italic leading-snug text-petroleo">
            {about.quote}
          </blockquote>
          <figcaption className="mt-4 text-sm font-medium uppercase tracking-[0.16em] text-bronze-dark">
            {about.quoteBy}
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
