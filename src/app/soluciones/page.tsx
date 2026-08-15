import Image from "next/image";
import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { ProcessFlow } from "@/components/sections/ProcessFlow";
import { UnGoalsStrip } from "@/components/sections/UnGoalsSection";
import { WasteManagementForm } from "@/components/forms/WasteManagementForm";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { RecyclingMarkLight } from "@/components/ui/RecyclingMark";
import { materials } from "@/data/materials";
import { services } from "@/data/services";
import { odsStrategy } from "@/data/ods";
import { createMetadata, breadcrumbSchema } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Disposición final alineada a ODS ONU",
  description:
    "Disposición final de residuos industriales con foco en reciclaje. Contratar a RECINDAR es una decisión alineada con la Agenda 2030 de la ONU.",
  path: "/soluciones",
  image: "/images/process/process-receiving-yard.jpg",
});

export default function SolucionesPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbSchema([
              { name: "Inicio", path: "/" },
              { name: "Soluciones", path: "/soluciones" },
            ]),
          ),
        }}
      />
      <PageHero
        eyebrow="Soluciones para empresas · Agenda 2030"
        title="Disposición final con destino de reciclaje."
        description={`${odsStrategy.purchaseHook} RECINDAR ofrece recepción, clasificación y transformación en materiales reciclados.`}
        image="/images/process/process-receiving-yard.jpg"
        imageAlt="Recepción de residuos industriales para reciclaje"
      />

      <UnGoalsStrip />

      <section className="section-pad">
        <div className="container-wide mb-10">
          <RecyclingMarkLight size={56} />
        </div>
        <div className="container-wide grid gap-8 lg:grid-cols-3">
          {services.map((service, index) => (
            <Reveal key={service.id} delay={index * 80}>
              <article className="h-full border border-[color:var(--color-line)] bg-white p-6 shadow-[0_20px_50px_rgba(7,31,40,0.04)]">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-cyan">
                  0{index + 1}
                </p>
                <h2 className="mt-4 font-display text-2xl">{service.title}</h2>
                <p className="mt-3 text-sm leading-relaxed text-muted">{service.description}</p>
                <ul className="mt-5 space-y-2">
                  {service.bullets.map((bullet) => (
                    <li key={bullet} className="border-l-2 border-gold pl-3 text-sm text-ink/80">
                      {bullet}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section-pad surface-off">
        <div className="container-wide grid gap-10 lg:grid-cols-2 lg:items-center">
          <Reveal>
            <SectionHeading
              eyebrow="Materiales para reciclaje"
              title="Residuos industriales con potencial de reciclaje."
              description="Procesamos distintos tipos de residuos provenientes de procesos industriales. Cada corriente se evalúa caso por caso."
            />
          </Reveal>
          <Reveal delay={100}>
            <div className="grid gap-3 sm:grid-cols-2">
              {materials.map((material) => (
                <div
                  key={material.id}
                  className="border border-[color:var(--color-line)] bg-white p-4"
                >
                  <h3 className="font-display text-lg">{material.name}</h3>
                  <p className="mt-2 text-sm text-muted">{material.description}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <ProcessFlow />

      <section className="section-pad">
        <div className="container-wide grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal>
            <div className="relative min-h-[320px] overflow-hidden bg-petrol">
              <Image
                src="/images/process/process-shredded-material.jpg"
                alt="Material reciclado listo para nuevo ciclo"
                fill
                className="object-cover"
                sizes="(max-width:1024px) 100vw, 40vw"
              />
            </div>
            <SectionHeading
              eyebrow="Consulta B2B · ODS"
              title="Solicitar disposición final"
              description="Completá el formulario. Al elegirnos, tu empresa también elige contribuir a la Agenda 2030."
            />
          </Reveal>
          <Reveal delay={120}>
            <div
              id="consulta"
              className="scroll-mt-28 border border-[color:var(--color-line)] bg-white p-5 shadow-[0_24px_60px_rgba(7,31,40,0.06)] md:p-8"
            >
              <WasteManagementForm />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
