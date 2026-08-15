import Image from "next/image";
import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { ProcessFlow } from "@/components/sections/ProcessFlow";
import { ProcessMedia } from "@/components/sections/ProcessMedia";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { createMetadata, breadcrumbSchema } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Tecnología",
  description:
    "Infraestructura industrial para procesar y transformar residuos en nuevas materias primas y productos. Tecnología que transforma.",
  path: "/tecnologia",
  image: "/images/process/process-extrusion-line.jpg",
});

const infrastructureNotes = [
  {
    title: "Líneas de procesamiento",
    text: "Equipos destinados a recepción, clasificación y preparación de materiales recuperables.",
  },
  {
    title: "Infraestructura de transformación",
    text: "Capacidad industrial para formular, moldear y convertir residuos en nuevos productos.",
  },
  {
    title: "Maquinaria industrial",
    text: "Componentes preparados para documentar origen, marcas y modelos una vez validados. Incluye referencias a infraestructura de origen chino y líneas tipo Williams sujetas a confirmación.",
  },
];

export default function TecnologiaPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbSchema([
              { name: "Inicio", path: "/" },
              { name: "Tecnología", path: "/tecnologia" },
            ]),
          ),
        }}
      />
      <PageHero
        eyebrow="Tecnología que transforma"
        title="De residuo industrial a nueva materia prima."
        description="RECINDAR cuenta con infraestructura industrial destinada al procesamiento y transformación de materiales recuperados."
        image="/images/process/process-extrusion-line.jpg"
        imageAlt="Línea de transformación industrial"
      />

      <section className="section-pad">
        <div className="container-wide grid gap-5 lg:grid-cols-3">
          {infrastructureNotes.map((item, index) => (
            <Reveal key={item.title} delay={index * 80}>
              <article className="h-full border border-[color:var(--color-line)] bg-white p-6">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-gold">
                  0{index + 1}
                </p>
                <h2 className="mt-4 font-display text-2xl">{item.title}</h2>
                <p className="mt-3 text-sm leading-relaxed text-muted">{item.text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section-pad surface-off">
        <div className="container-wide">
          <Reveal>
            <SectionHeading
              eyebrow="Planta"
              title="Infraestructura visible, procesos medibles"
              description="Fotografías reales de maquinaria, paneles de control, triturado y líneas de transformación."
            />
          </Reveal>
          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {[
              {
                src: "/images/hero/hero-plant-interior.jpg",
                alt: "Interior de planta industrial",
              },
              {
                src: "/images/process/tech-shredder-hopper.jpg",
                alt: "Sistema de triturado",
              },
              {
                src: "/images/process/tech-control-panel.jpg",
                alt: "Panel de control industrial",
              },
              {
                src: "/images/process/process-extrusion-line.jpg",
                alt: "Línea de extrusión y transformación",
              },
            ].map((image, index) => (
              <Reveal key={image.src} delay={index * 70}>
                <div className="relative aspect-[16/10] overflow-hidden bg-petrol">
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    className="object-cover"
                    sizes="(max-width:768px) 100vw, 50vw"
                  />
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-10">
            <ProcessMedia />
          </div>
        </div>
      </section>

      <ProcessFlow />
      <FinalCTA />
    </>
  );
}
