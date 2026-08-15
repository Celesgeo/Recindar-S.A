import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { CircularEconomy } from "@/components/sections/CircularEconomy";
import { WoodAlternative } from "@/components/sections/WoodAlternative";
import { UnGoalsSection, UnGoalsStrip } from "@/components/sections/UnGoalsSection";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { odsStrategy } from "@/data/ods";
import { createMetadata, breadcrumbSchema } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Sustentabilidad y Agenda 2030 ONU",
  description:
    "RECINDAR alinea reciclaje industrial y productos reciclados con los ODS de la ONU. Comprar a RECINDAR es contribuir a la Agenda 2030.",
  path: "/sustentabilidad",
  image: "/images/process/process-shredded-material.jpg",
});

const pillars = [
  {
    title: "Reciclaje industrial",
    text: "Reincorporamos residuos industriales al ciclo productivo mediante reciclaje real de planta.",
  },
  {
    title: "Disposición final responsable",
    text: "Canal B2B para empresas que necesitan una solución seria, alineada a producción y consumo responsables.",
  },
  {
    title: "Compra con impacto global",
    text: "Elegir productos reciclados RECINDAR es una decisión comercial alineada con los ODS de la ONU.",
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
        eyebrow="Agenda 2030 · ONU"
        title={odsStrategy.headline}
        description={odsStrategy.subheadline}
        image="/images/process/process-shredded-material.jpg"
        imageAlt="Reciclaje industrial alineado a los ODS de la ONU"
      />

      <UnGoalsStrip />

      <section className="section-pad">
        <div className="container-wide">
          <Reveal>
            <SectionHeading
              eyebrow="Estrategia de marca"
              title="La sustentabilidad se demuestra con decisiones de compra"
              description="No hablamos de promesas genéricas. Hablamos de reciclaje industrial, disposición final y productos reciclados que permiten a tu empresa contribuir a los objetivos globales de la ONU."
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

      <UnGoalsSection tone="dark" />
      <CircularEconomy />
      <WoodAlternative />
      <FinalCTA />
    </>
  );
}
