import Image from "next/image";
import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { CompanyTimeline } from "@/components/sections/CompanyTimeline";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { createMetadata, breadcrumbSchema } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Empresa",
  description:
    "Más de 30 años transformando materiales. Conocé la trayectoria, infraestructura y valores de REZINDAR S.A.",
  path: "/empresa",
  image: "/images/hero/hero-plant-interior.jpg",
});

const values = [
  {
    title: "Trayectoria",
    text: "Experiencia industrial acumulada durante décadas, no una marca improvisada.",
  },
  {
    title: "Transformación",
    text: "Todo material recuperado debe volver a tener una utilidad.",
  },
  {
    title: "Tecnología",
    text: "Infraestructura real para procesar y fabricar con seriedad industrial.",
  },
  {
    title: "Confianza",
    text: "Comunicación clara, sin exageraciones y con respaldo técnico verificable.",
  },
];

export default function EmpresaPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbSchema([
              { name: "Inicio", path: "/" },
              { name: "Empresa", path: "/empresa" },
            ]),
          ),
        }}
      />
      <PageHero
        eyebrow="Empresa"
        title="Más de 30 años transformando"
        description="REZINDAR no es una startup ambiental nueva. Es una empresa industrial consolidada que convierte trayectoria en capacidad de transformación."
        image="/images/hero/hero-plant-interior.jpg"
        imageAlt="Planta industrial REZINDAR"
      />

      <section className="section-pad">
        <div className="container-wide grid gap-10 lg:grid-cols-2 lg:items-center">
          <Reveal>
            <SectionHeading
              eyebrow="Quiénes somos"
              title="Empresa de transformación industrial de materiales y economía circular"
              description="Durante décadas aprendimos a transformar materiales. Hoy esa experiencia permite darle un nuevo destino a aquello que otros consideran residuo."
            />
            <p className="mt-5 text-base leading-relaxed text-muted">
              En REZINDAR recuperamos materiales provenientes de procesos industriales y los
              transformamos en nuevas soluciones destinadas a volver al circuito productivo. Porque
              construir el futuro también significa aprender a aprovechar mejor lo que ya tenemos.
            </p>
          </Reveal>
          <Reveal delay={120}>
            <div className="relative aspect-[4/5] overflow-hidden bg-petrol md:aspect-[5/4]">
              <Image
                src="/images/process/tech-control-panel.jpg"
                alt="Infraestructura tecnológica en planta REZINDAR"
                fill
                className="object-cover"
                sizes="(max-width:1024px) 100vw, 50vw"
              />
            </div>
          </Reveal>
        </div>
      </section>

      <CompanyTimeline />

      <section className="section-pad surface-off">
        <div className="container-wide">
          <Reveal>
            <SectionHeading
              eyebrow="Valores"
              title="Lo que sostiene nuestra manera de trabajar"
            />
          </Reveal>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value, index) => (
              <Reveal key={value.title} delay={index * 80}>
                <article className="h-full border border-[color:var(--color-line)] bg-white p-5">
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-gold">
                    0{index + 1}
                  </p>
                  <h3 className="mt-4 font-display text-xl">{value.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{value.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <FinalCTA />
    </>
  );
}
