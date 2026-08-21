import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { createMetadata } from "@/lib/seo";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = createMetadata({
  title: "Términos de uso",
  description: "Términos de uso del sitio web corporativo de REZINDARG S.A.",
  path: "/terminos",
  noIndex: true,
});

export default function TerminosPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Términos de uso"
        description="Condiciones generales de acceso y utilización del sitio web corporativo."
      />
      <section className="section-pad">
        <div className="container-page max-w-3xl space-y-6 text-sm leading-relaxed text-muted">
          <p>
            El acceso a este sitio implica la aceptación de estos términos. Los contenidos tienen
            carácter informativo y comercial. Las especificaciones técnicas, disponibilidades,
            precios y certificaciones se confirman mediante canal comercial y documentación
            vigente.
          </p>
          <p>
            Queda prohibida la reproducción total o parcial de textos, imágenes, marcas y
            materiales del sitio sin autorización de {siteConfig.legalName}. Las imágenes de
            productos e infraestructura ilustran capacidades industriales y no constituyen por sí
            solas una oferta vinculante.
          </p>
          <p>
            REZINDARG podrá actualizar estos términos y el contenido del sitio sin previo aviso
            para reflejar mejoras, validaciones técnicas o cambios comerciales.
          </p>
        </div>
      </section>
    </>
  );
}
