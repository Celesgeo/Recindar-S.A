import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { CircularEconomy } from "@/components/sections/CircularEconomy";
import { UnGoalsSection } from "@/components/sections/UnGoalsSection";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { createMetadata, breadcrumbSchema } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Economía circular y sustentabilidad",
  description:
    "La economía circular en REZINDARG es consecuencia del proceso industrial: recuperación, transformación y fabricación de nuevos materiales.",
  path: "/sustentabilidad",
  image: "/images/process/process-shredded-material.jpg",
});

const pillars = [
  {
    title: "Recuperación industrial",
    text: "Reincorporamos materiales de proceso al ciclo productivo mediante transformación real de planta.",
  },
  {
    title: "Gestión B2B",
    text: "Canal comercial para empresas que necesitan una solución seria para materiales industriales.",
  },
  {
    title: "Nuevos recursos",
    text: "Fabricamos productos destinados a construcción e infraestructura a partir de materiales recuperados.",
  },
];

export default function SustentabilidadPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbSchema([
              { name: "Inicio", path: "/" },
              { name: "Sustentabilidad", path: "/sustentabilidad" },
            ]),
          ),
        }}
      />
      <PageHero
        eyebrow="Economía circular"
        title="Contribución a la economía circular"
        description="Las actividades de recuperación y transformación de materiales desarrolladas por REZINDARG pueden contribuir a principios relacionados con producción responsable y economía circular."
        image="/images/process/process-shredded-material.jpg"
        imageAlt="Materiales industriales en proceso de transformación"
      />

      <section className="section-pad">
        <div className="container-wide">
          <Reveal>
            <SectionHeading
              eyebrow="Enfoque"
              title="Sustentabilidad como resultado del proceso"
              description="No es un discurso ambiental genérico: es infraestructura, tecnología y décadas de trabajo con materiales."
            />
          </Reveal>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {pillars.map((item, index) => (
              <Reveal key={item.title} delay={index * 80}>
                <article className="h-full border border-[color:var(--color-line)] bg-white p-6 shadow-[0_18px_40px_rgba(7,31,40,0.05)]">
                  <h2 className="font-display text-2xl">{item.title}</h2>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{item.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CircularEconomy />
      <UnGoalsSection tone="light" showCta />
      <FinalCTA />
    </>
  );
}
