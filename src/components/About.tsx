import { about, beyond } from "../data/clinic";
import { ArchLines, Ornament } from "./Decor";
import { PAL_AREIA, PAL_MARFIM, Sprig, Tree } from "./Foliage";

export default function About() {
  return (
    <section id="sobre" className="section">
      <ArchLines rings={5} className="pointer-events-none absolute -left-16 bottom-0 hidden h-[30rem] w-[22rem] text-areia md:block" />
      <Tree seed={4} palette={PAL_MARFIM} className="-right-8 bottom-0 hidden h-[24rem] w-[17rem] xl:block" />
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
        <figure className="relative rounded-t-[7rem] rounded-b-[1.5rem] bg-areia px-8 pb-9 pt-14 text-petroleo md:px-10">
          <Sprig seed={8} palette={PAL_AREIA} className="-right-5 -top-16 h-[9rem] w-[6rem]" />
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
