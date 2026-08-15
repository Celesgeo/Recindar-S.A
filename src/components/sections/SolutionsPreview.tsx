import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { odsStrategy } from "@/data/ods";

export function SolutionsPreview() {
  return (
    <section className="section-pad">
      <div className="container-wide grid items-center gap-10 lg:grid-cols-2">
        <Reveal>
          <div className="relative aspect-[4/5] overflow-hidden bg-petrol md:aspect-[5/4]">
            <Image
              src="/images/process/process-shredded-material.jpg"
              alt="Material industrial listo para reciclaje"
              fill
              className="object-cover"
              sizes="(max-width:1024px) 100vw, 50vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-petrol-deep/85 to-transparent" />
            <p className="absolute bottom-5 left-5 right-5 text-sm text-white/85">
              Disposición final alineada a los ODS 12 y 13: producción responsable y acción por el
              clima.
            </p>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <SectionHeading
            eyebrow="Solución B2B · Agenda 2030"
            title="Disposición final que suma a los objetivos de la ONU"
            description="Si tu empresa genera residuos de proceso, RECINDAR ofrece disposición final orientada al reciclaje. Contratar este servicio es una decisión comercial alineada con la Agenda 2030."
          />
          <ul className="mt-6 space-y-3 text-sm text-muted">
            <li className="border-l-2 border-cyan pl-4">
              Disposición final responsable para generadores industriales
            </li>
            <li className="border-l-2 border-green pl-4">
              Reciclaje de plásticos, cartón, aluminio y multicapa
            </li>
            <li className="border-l-2 border-gold pl-4">
              {odsStrategy.purchaseHook}
            </li>
          </ul>
          <div className="mt-8">
            <Button href="/soluciones" variant="primary" size="lg">
              Consultar disposición final
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
