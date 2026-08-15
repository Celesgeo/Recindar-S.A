import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

const stages = [
  {
    title: "Residuo industrial",
    image: "/images/process/process-receiving-yard.jpg",
    alt: "Recepción de residuos industriales",
  },
  {
    title: "Proceso industrial",
    image: "/images/process/tech-shredder-hopper.jpg",
    alt: "Procesamiento industrial de materiales",
  },
  {
    title: "Nuevo producto",
    image: "/images/products/product-deck-board.jpg",
    alt: "Producto terminado fabricado con materiales recuperados",
  },
];

export function TransformationStory() {
  return (
    <section className="section-pad surface-off">
      <div className="container-wide">
        <Reveal>
          <SectionHeading
            eyebrow="Transformación"
            title="Un residuo reciclado puede ser el comienzo de algo nuevo"
            description="La basura deja de ser basura cuando se recicla y vuelve a convertirse en materia útil. En RECINDAR, ese cambio ocurre con planta, proceso y trayectoria industrial."
          />
        </Reveal>

        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {stages.map((stage, index) => (
            <Reveal key={stage.title} delay={index * 120}>
              <article className="group relative overflow-hidden bg-petrol-deep text-white">
                <div className="relative aspect-[4/5] overflow-hidden">
                  <Image
                    src={stage.image}
                    alt={stage.alt}
                    fill
                    className="object-cover transition duration-700 group-hover:scale-105"
                    sizes="(max-width:1024px) 100vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-petrol-deep via-petrol-deep/35 to-transparent" />
                </div>
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <p className="text-xs uppercase tracking-[0.18em] text-cyan-soft">
                    Etapa {index + 1}
                  </p>
                  <h3 className="mt-2 font-display text-2xl">{stage.title}</h3>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={200}>
          <div className="mt-8 flex items-center gap-3 overflow-hidden">
            <div className="process-line h-px flex-1" />
            <p className="shrink-0 text-xs uppercase tracking-[0.18em] text-muted">
              Residuo → Reciclaje → Producto
            </p>
            <div className="process-line h-px flex-1" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
