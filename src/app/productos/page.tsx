import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { ProductCatalog } from "@/components/products/ProductCatalog";
import { UnGoalsStrip } from "@/components/sections/UnGoalsSection";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { products } from "@/data/products";
import { odsStrategy } from "@/data/ods";
import { createMetadata, breadcrumbSchema } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Productos reciclados alineados a ODS ONU",
  description:
    "Línea Eco RECINDAR: productos reciclados para construcción. Comprar a RECINDAR es una decisión alineada con la Agenda 2030 de la ONU.",
  path: "/productos",
  image: "/images/products/product-deck-board.jpg",
});

export default function ProductosPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbSchema([
              { name: "Inicio", path: "/" },
              { name: "Productos", path: "/productos" },
            ]),
          ),
        }}
      />
      <PageHero
        eyebrow="Línea reciclada · Agenda 2030"
        title="Productos reciclados alineados a los ODS de la ONU"
        description={`${odsStrategy.purchaseHook} Eco Postes, Eco Tablas, Placa Eco Deck y TEPLAC.`}
        image="/images/products/product-deck-board.jpg"
        imageAlt="Productos reciclados RECINDAR alineados a ODS"
      />

      <UnGoalsStrip />

      <section className="section-pad surface-off">
        <div className="container-wide">
          <ProductCatalog products={products} />
        </div>
      </section>

      <FinalCTA />
    </>
  );
}
