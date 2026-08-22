import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

const chain = ["Materia prima", "Proceso", "Producto"];

export function TechnologyPreview() {
  return (
    <section className="section-pad">
      <div className="container-wide">
        <Reveal>
          <SectionHeading
            eyebrow="Tecnología que transforma"
            title="Infraestructura industrial para convertir materiales recuperados"
            description="Planta, maquinaria y procesos reales. La economía circular nace del sistema productivo."
          />
        </Reveal>

        <div className="mt-10 grid gap-5 lg:grid-cols-[1.2fr_0.8fr]">
          <Reveal>
            <div className="relative min-h-[360px] overflow-hidden bg-petrol md:min-h-[480px]">
              <Image
                src="/images/process/planta-yard-materiales.png"
                alt="Patio de planta con materiales REZINDARG"
                fill
                className="object-cover object-center"
                sizes="(max-width:1024px) 100vw, 60vw"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-petrol-deep/70 to-transparent" />
              <div className="absolute bottom-0 left-0 p-6 text-white md:p-8">
                <p className="text-xs uppercase tracking-[0.18em] text-cyan-soft">Planta</p>
                <h3 className="mt-2 max-w-md font-display text-3xl">Lo transformamos.</h3>
              </div>
            </div>
          </Reveal>

          <div className="grid gap-5">
            <Reveal delay={100}>
              <div className="relative aspect-[16/10] overflow-hidden bg-petrol">
                <Image
                  src="/images/products/eco-postes-redondos-planta.png"
                  alt="Postes fabricados en planta REZINDARG"
                  fill
                  className="object-cover object-center"
                  sizes="(max-width:1024px) 100vw, 40vw"
                />
              </div>
            </Reveal>
            <Reveal delay={180}>
              <div className="relative aspect-[16/10] overflow-hidden bg-petrol">
                <Image
                  src="/images/products/cerramiento-poste-h-tablas.png"
                  alt="Cerramiento con poste H y tablas REZINDARG"
                  fill
                  className="object-cover object-center"
                  sizes="(max-width:1024px) 100vw, 40vw"
                />
              </div>
            </Reveal>
          </div>
        </div>

        <Reveal delay={120}>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            {chain.map((item, index) => (
              <div key={item} className="flex items-center gap-3">
                <span className="border border-[color:var(--color-line)] bg-off px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-petrol">
                  {item}
                </span>
                {index < chain.length - 1 ? (
                  <span className="text-cyan" aria-hidden="true">
                    →
                  </span>
                ) : null}
              </div>
            ))}
          </div>
        </Reveal>

        <div className="mt-8">
          <Button href="/tecnologia" variant="ghost">
            Conocer nuestra tecnología
          </Button>
        </div>
      </div>
    </section>
  );
}
