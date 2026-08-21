import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { createMetadata } from "@/lib/seo";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = createMetadata({
  title: "Política de privacidad",
  description: "Política de privacidad del sitio web de REZINDARG S.A.",
  path: "/privacidad",
  noIndex: true,
});

export default function PrivacidadPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Política de privacidad"
        description="Cómo tratamos la información enviada a través de formularios y canales de contacto del sitio."
      />
      <section className="section-pad">
        <div className="container-page prose-like max-w-3xl space-y-6 text-sm leading-relaxed text-muted">
          <p>
            {siteConfig.legalName} (“REZINDARG”) trata los datos personales suministrados a través
            de formularios de contacto, consulta comercial y gestión de residuos con la finalidad
            de responder solicitudes, brindar asesoramiento y gestionar relaciones comerciales B2B.
          </p>
          <p>
            Los datos solicitados pueden incluir nombre, cargo, empresa, email, teléfono,
            ubicación y detalles técnicos del material o producto consultado. La información se
            utilizará únicamente para los fines declarados y no se cederá a terceros ajenos a la
            gestión comercial, salvo obligación legal.
          </p>
          <p>
            El titular de los datos puede solicitar acceso, actualización o eliminación
            escribiendo a {siteConfig.email}. Esta política podrá actualizarse para reflejar
            cambios operativos o regulatorios.
          </p>
        </div>
      </section>
    </>
  );
}
