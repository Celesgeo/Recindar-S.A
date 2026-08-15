import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { certifications } from "@/data/certifications";
import { createMetadata, breadcrumbSchema } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Certificaciones y respaldo técnico",
  description:
    "Certificados, homologaciones y documentación técnica de RECINDAR S.A.",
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
              { name: "Certificaciones", path: "/certificaciones" },
            ]),
          ),
        }}
      />
      <PageHero
        eyebrow="Respaldo técnico"
        title="Documentación técnica y certificaciones"
        description="Publicamos certificados y homologaciones únicamente con documentación verificada."
        image="/images/hero/hero-industrial-yard.jpg"
      />

      <section className="section-pad surface-off">
        <div className="container-wide">
          <Reveal>
            <SectionHeading
              eyebrow="Estado"
              title="Documentación en curso de publicación"
              description="Cada ficha incluye organismo, número, fecha, vigencia, productos alcanzados y PDF cuando el documento esté disponible."
            />
          </Reveal>

          <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {certifications.map((cert, index) => (
              <Reveal key={cert.id} delay={index * 80}>
                <article className="flex h-full flex-col border border-[color:var(--color-line)] bg-white p-6">
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-gold">
                    {cert.status === "pending" ? "En preparación" : "Publicado"}
                  </p>
                  <h2 className="mt-4 font-display text-2xl">{cert.name}</h2>
                  <p className="mt-2 text-sm text-muted">Organismo: {cert.organism}</p>
                  <p className="mt-4 flex-1 text-sm leading-relaxed text-ink/80">
                    {cert.description}
                  </p>
                  <dl className="mt-6 grid gap-2 border-t border-[color:var(--color-line)] pt-4 text-sm">
                    <div className="flex justify-between gap-4">
                      <dt className="text-muted">Número</dt>
                      <dd>{cert.number ?? "—"}</dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt className="text-muted">Fecha</dt>
                      <dd>{cert.date ?? "—"}</dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt className="text-muted">Vigencia</dt>
                      <dd>{cert.validity ?? "—"}</dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt className="text-muted">Documento</dt>
                      <dd>{cert.documentUrl ? "Disponible" : "—"}</dd>
                    </div>
                  </dl>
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
