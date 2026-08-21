import type { Metadata } from "next";
import { Suspense } from "react";
import { PageHero } from "@/components/sections/PageHero";
import { ContactForm } from "@/components/forms/ContactForm";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { siteConfig } from "@/data/site";
import { createMetadata, breadcrumbSchema } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Contacto",
  description:
    "Contactá al equipo comercial de REZINDARG S.A. para cotizaciones de productos o gestión de residuos industriales.",
  path: "/contacto",
});

export default function ContactoPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbSchema([
              { name: "Inicio", path: "/" },
              { name: "Contacto", path: "/contacto" },
            ]),
          ),
        }}
      />
      <PageHero
        eyebrow="Contacto"
        title="Hablemos de tu proyecto o de tus residuos"
        description="Canal comercial para compradores de productos y empresas generadoras de residuos industriales."
        image="/images/hero/hero-industrial-yard.jpg"
      />

      <section className="section-pad">
        <div className="container-wide grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
          <Reveal>
            <SectionHeading
              eyebrow="Comercial"
              title="Estamos para asesorar con criterio industrial"
              description="Indicá si tu consulta es por productos, cotización o gestión de residuos. Respondemos con enfoque B2B."
            />
            <ul className="mt-8 space-y-4 text-sm text-muted">
              <li>
                <span className="block text-xs font-bold uppercase tracking-[0.14em] text-gold">
                  Email
                </span>
                <a className="focus-ring mt-1 inline-block text-ink hover:text-cyan" href={`mailto:${siteConfig.email}`}>
                  {siteConfig.email}
                </a>
              </li>
              <li>
                <span className="block text-xs font-bold uppercase tracking-[0.14em] text-gold">
                  Teléfonos
                </span>
                <a className="focus-ring mt-1 block text-ink hover:text-cyan" href={`tel:${siteConfig.phone}`}>
                  {siteConfig.phone}
                </a>
                {siteConfig.phoneSecondary ? (
                  <a
                    className="focus-ring mt-1 block text-ink hover:text-cyan"
                    href={`tel:${siteConfig.phoneSecondary}`}
                  >
                    {siteConfig.phoneSecondary}
                  </a>
                ) : null}
              </li>
              <li>
                <span className="block text-xs font-bold uppercase tracking-[0.14em] text-gold">
                  Ubicación
                </span>
                <p className="mt-1 text-ink">
                  {siteConfig.address.street}
                  <br />
                  {siteConfig.address.locality}, {siteConfig.address.region},{" "}
                  {siteConfig.address.country}
                </p>
              </li>
            </ul>
          </Reveal>

          <Reveal delay={120}>
            <div className="border border-[color:var(--color-line)] bg-white p-5 md:p-8">
              <Suspense fallback={<p className="text-sm text-muted">Cargando formulario…</p>}>
                <ContactForm />
              </Suspense>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
