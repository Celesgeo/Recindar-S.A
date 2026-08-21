import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function SolutionsPreview() {
  return (
    <section className="section-pad">
      <div className="container-wide grid items-center gap-10 lg:grid-cols-2">
        <Reveal>
          <div className="relative aspect-[4/5] overflow-hidden bg-petrol md:aspect-[5/4]">
            <Image
              src="/images/process/process-shredded-material.jpg"
              alt="Material industrial listo para transformación"
              fill
              className="object-cover"
              sizes="(max-width:1024px) 100vw, 50vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-petrol-deep/85 to-transparent" />
            <p className="absolute bottom-5 left-5 right-5 font-display text-2xl text-white md:text-3xl">
              Esto no termina acá.
            </p>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <SectionHeading
            eyebrow="Soluciones para empresas"
            title="Gestioná materiales industriales con REZINDARG"
            description="Recibimos y procesamos determinados materiales provenientes de procesos industriales para transformarlos e incorporarlos nuevamente a un ciclo productivo."
          />
          <ul className="mt-6 space-y-3 text-sm text-muted">
            <li className="border-l-2 border-cyan pl-4">
              Recuperación y procesamiento de materiales de proceso
            </li>
            <li className="border-l-2 border-green pl-4">
              Evaluación caso por caso según tipo y volumen
            </li>
            <li className="border-l-2 border-gold pl-4">
              Relación comercial B2B con foco industrial
            </li>
          </ul>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button href="/soluciones#consulta" variant="primary" size="lg">
              Consultar gestión de residuos
            </Button>
            <Button href="/contacto?motivo=residuos" variant="ghost" size="lg">
              Hablar con un asesor
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
