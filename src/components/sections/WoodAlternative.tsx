import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function WoodAlternative() {
  return (
    <section className="section-pad surface-off">
      <div className="container-wide">
        <Reveal>
          <SectionHeading
            eyebrow="Menos residuos. Más recursos."
            title="Una nueva utilidad para lo que antes se descartaba"
            description="Convertimos materiales recuperados en nuevas soluciones capaces de sustituir materias primas tradicionales en determinadas aplicaciones."
            align="center"
          />
        </Reveal>

        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {[
            {
              title: "Residuo industrial",
              text: "Materiales que salen del proceso productivo y necesitan un destino responsable.",
            },
            {
              title: "Tecnología REZINDARG",
              text: "Infraestructura y procesos para clasificar, procesar y transformar.",
            },
            {
              title: "Nuevo producto",
              text: "Soluciones para construcción e industria, con menor dependencia de materias primas tradicionales.",
            },
          ].map((column, index) => (
            <Reveal key={column.title} delay={index * 100}>
              <article className="h-full border border-[color:var(--color-line)] bg-white p-6">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-gold">
                  0{index + 1}
                </p>
                <h3 className="mt-4 font-display text-2xl text-ink">{column.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{column.text}</p>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={180}>
          <p className="mx-auto mt-10 max-w-3xl text-center text-base text-ink/80">
            Un material que termina su función industrial puede convertirse en el comienzo de otra.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
