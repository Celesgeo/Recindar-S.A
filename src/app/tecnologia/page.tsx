import Image from "next/image";
import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { ProcessFlow } from "@/components/sections/ProcessFlow";
import { ProcessMedia } from "@/components/sections/ProcessMedia";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { createMetadata, breadcrumbSchema } from "@/lib/seo";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = createMetadata({
  title: "Tecnología que transforma",
  description:
    "Infraestructura y procesos industriales de REZINDARG para convertir materiales recuperados en nuevos recursos.",
  path: "/tecnologia",
  image: "/images/products/eco-postes-redondos-planta.png",
});

const infrastructureNotes = [
  {
    title: "Planta",
    text: "Operación en el Parque Industrial La Rioja, con infraestructura para recepción, procesamiento y transformación.",
  },
  {
    title: "Capacidad",
    text: "Procesamos entre 10 y 15 toneladas de material reciclado por día, transformándolo en productos de valor agregado.",
  },
  {
    title: "Maquinaria",
    text: "Rallador industrial de alta capacidad (1500 kg/h) y extrusora automática industrial (800 kg/h) con moldes para distintos productos.",
  },
];

const plantImages = [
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
    src: "/images/products/eco-tabla-maciza.png",
    alt: "Tablas y perfiles transformados en planta",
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
        title="Infraestructura y procesos para convertir materiales recuperados"
        description={`${siteConfig.name} cuenta con infraestructura industrial destinada al procesamiento y transformación de materiales recuperados.`}
        image="/images/products/eco-postes-redondos-planta.png"
        imageAlt="Productos transformados en planta REZINDARG"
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
              title="Infraestructura visible"
              description="Fotografías reales de maquinaria, paneles de control, triturado y líneas de transformación."
            />
          </Reveal>
          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {plantImages.map((image, index) => (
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
