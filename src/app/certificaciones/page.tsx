import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { createMetadata, breadcrumbSchema } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Documentación técnica",
  description:
    "Especificaciones y documentación técnica de materiales y productos REZINDARG disponibles para consulta comercial.",
  path: "/certificaciones",
});

export default function CertificacionesPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbSchema([
              { name: "Inicio", path: "/" },
              { name: "Documentación técnica", path: "/certificaciones" },
            ]),
          ),
        }}
      />
      <PageHero
        eyebrow="Respaldo técnico"
        title="Respaldo y documentación técnica"
        description="Las especificaciones y documentación técnica correspondientes a nuestros materiales y productos se encuentran disponibles para consulta comercial."
        image="/images/hero/hero-industrial-yard.jpg"
      />

      <section className="section-pad surface-off">
        <div className="container-wide max-w-3xl">
          <Reveal>
            <SectionHeading
              eyebrow="Consulta comercial"
              title="Información técnica bajo solicitud"
              description="Publicamos certificados, homologaciones y fichas únicamente cuando disponemos de documentación verificada. Mientras tanto, el equipo comercial puede orientarte sobre usos, formatos y disponibilidad."
            />
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button href="/contacto?motivo=tecnico" variant="primary" size="lg">
                Solicitar información técnica
              </Button>
              <Button href="/productos" variant="ghost" size="lg">
                Ver productos
              </Button>
            </div>
          </Reveal>
        </div>
      </section>

      <FinalCTA />
    </>
  );
}
