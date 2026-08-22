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
    title: "Recuperación",
    image: "/images/process/process-shredded-material.jpg",
    alt: "Material industrial recuperado",
  },
  {
    title: "Procesamiento",
    image: "/images/process/tech-shredder-hopper.jpg",
    alt: "Procesamiento industrial de materiales",
  },
  {
    title: "Transformación",
    image: "/images/products/eco-postes-redondos-planta.png",
    alt: "Postes fabricados en planta REZINDARG",
  },
  {
    title: "Nuevo material",
    image: "/images/products/product-plank-teal.jpg",
    alt: "Nuevo material fabricado",
  },
  {
    title: "Nueva aplicación",
    image: "/images/products/product-deck-board.jpg",
    alt: "Producto aplicado en construcción",
  },
];

export function TransformationStory() {
  return (
    <section className="section-pad surface-off">
      <div className="container-wide">
        <Reveal>
          <SectionHeading
            eyebrow="De residuo a recurso"
            title="Un material que termina su función puede ser el comienzo de otra"
            description="Lo que para algunos termina, para nosotros vuelve a empezar."
          />
        </Reveal>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {stages.map((stage, index) => (
            <Reveal key={stage.title} delay={index * 80}>
              <article className="group relative overflow-hidden bg-petrol-deep text-white">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={stage.image}
                    alt={stage.alt}
                    fill
                    className="object-cover transition duration-700 group-hover:scale-105"
                    sizes="(max-width:1024px) 50vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-petrol-deep via-petrol-deep/40 to-transparent" />
                </div>
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <p className="text-xs uppercase tracking-[0.18em] text-cyan-soft">
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <h3 className="mt-2 font-display text-xl md:text-2xl">{stage.title}</h3>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={200}>
          <div className="mt-8 flex items-center gap-3 overflow-x-auto">
            <div className="process-line h-px min-w-[2rem] flex-1" />
            <p className="shrink-0 text-xs uppercase tracking-[0.16em] text-muted">
              Residuo → Recuperación → Procesamiento → Transformación → Material → Aplicación
            </p>
            <div className="process-line h-px min-w-[2rem] flex-1" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
