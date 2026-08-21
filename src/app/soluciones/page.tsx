import Image from "next/image";
import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { ProcessFlow } from "@/components/sections/ProcessFlow";
import { WasteManagementForm } from "@/components/forms/WasteManagementForm";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { materials } from "@/data/materials";
import { services } from "@/data/services";
import { createMetadata, breadcrumbSchema } from "@/lib/seo";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = createMetadata({
  title: "Soluciones para empresas",
  description:
    "Gestión y recuperación de materiales industriales. REZINDARG ofrece soluciones B2B para transformar residuos de proceso en nuevos recursos.",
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
        eyebrow="Soluciones para empresas"
        title="Gestionar residuos con REZINDARG"
        description={`${siteConfig.name} ofrece recepción, evaluación y transformación de determinados materiales provenientes de procesos productivos.`}
        image="/images/process/process-receiving-yard.jpg"
        imageAlt="Recepción de materiales industriales"
      />

      <section className="section-pad">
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
              eyebrow="Materiales"
              title="Materiales con potencial de transformación"
              description="Procesamos distintos tipos de materiales provenientes de procesos industriales. Cada corriente se evalúa caso por caso."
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
                alt="Material recuperado listo para nuevo ciclo"
                fill
                className="object-cover"
                sizes="(max-width:1024px) 100vw, 40vw"
              />
            </div>
            <SectionHeading
              eyebrow="Consulta B2B"
              title="Consultar gestión de residuos"
              description="Completá el formulario y un asesor comercial se pondrá en contacto."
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
