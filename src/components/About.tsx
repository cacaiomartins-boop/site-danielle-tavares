import { about } from "../data/clinic";
import { Ornament, Wave } from "./Decor";

export default function About() {
  return (
    <section id="sobre" className="section">
      <Wave className="-bottom-4 -left-10 h-[9.375rem] w-[32.5rem] text-forest-800/10" />

      <div className="container-x relative grid items-center gap-12 md:grid-cols-[1.1fr_0.9fr] md:gap-16">
        <div>
          <h2 className="h2">{about.title}</h2>
          <Ornament className="mt-4" />
          <div className="mt-6 max-w-[62ch] space-y-5 text-lg leading-relaxed text-ink/80">
            {about.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>

        {/* Frase do próprio currículo dela */}
        <figure className="relative rounded-[2rem] bg-sand-100 px-8 py-10 md:px-10">
          <span className="absolute -top-5 left-8 font-serif text-[5rem] leading-none text-clay-500/70" aria-hidden="true">
            “
          </span>
          <blockquote className="font-serif text-3xl font-medium italic leading-snug text-forest-800">
            {about.quote}
          </blockquote>
          <figcaption className="mt-5 text-sm font-bold uppercase tracking-[0.14em] text-clay-600">{about.quoteBy}</figcaption>
        </figure>
      </div>
    </section>
  );
}
