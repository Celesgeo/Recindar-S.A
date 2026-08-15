import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProcessMedia } from "@/components/sections/ProcessMedia";

export function TechnologyPreview() {
  return (
    <section className="section-pad">
      <div className="container-wide">
        <Reveal>
          <SectionHeading
            eyebrow="Infraestructura"
            title="Tecnología que hace posible la transformación"
            description="De residuo industrial a nueva materia prima. RECINDAR cuenta con infraestructura industrial destinada al procesamiento y transformación de materiales recuperados."
          />
        </Reveal>

        <div className="mt-10 grid gap-5 lg:grid-cols-[1.2fr_0.8fr]">
          <Reveal>
            <div className="relative min-h-[360px] overflow-hidden bg-petrol md:min-h-[480px]">
              <Image
                src="/images/process/process-extrusion-line.jpg"
                alt="Línea industrial de transformación de materiales"
                fill
                className="object-cover"
                sizes="(max-width:1024px) 100vw, 60vw"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-petrol-deep/70 to-transparent" />
              <div className="absolute bottom-0 left-0 p-6 text-white md:p-8">
                <p className="text-xs uppercase tracking-[0.18em] text-cyan-soft">Planta</p>
                <h3 className="mt-2 max-w-md font-display text-3xl">
                  Procesos industriales reales, no promesas genéricas.
                </h3>
              </div>
            </div>
          </Reveal>

          <div className="grid gap-5">
            <Reveal delay={100}>
              <div className="relative aspect-[16/10] overflow-hidden bg-petrol">
                <Image
                  src="/images/process/tech-control-panel.jpg"
                  alt="Panel de control de maquinaria industrial"
                  fill
                  className="object-cover"
                  sizes="(max-width:1024px) 100vw, 40vw"
                />
              </div>
            </Reveal>
            <Reveal delay={180}>
              <div className="relative aspect-[16/10] overflow-hidden bg-petrol">
                <Image
                  src="/images/process/tech-shredder-hopper.jpg"
                  alt="Tolva y sistema de triturado industrial"
                  fill
                  className="object-cover"
                  sizes="(max-width:1024px) 100vw, 40vw"
                />
              </div>
            </Reveal>
          </div>
        </div>

        <div className="mt-10">
          <ProcessMedia />
        </div>

        <div className="mt-8">
          <Button href="/tecnologia" variant="ghost">
            Conocer el proceso productivo
          </Button>
        </div>
      </div>
    </section>
  );
}
