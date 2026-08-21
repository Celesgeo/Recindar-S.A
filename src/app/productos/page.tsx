import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { ProductCatalog } from "@/components/products/ProductCatalog";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { products } from "@/data/products";
import { createMetadata, breadcrumbSchema } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Productos",
  description:
    "Productos REZINDARG para construcción e infraestructura: Eco Postes, Eco Tablas, Eco Deck y TEPLAC.",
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
        eyebrow="Productos REZINDARG"
        title="Materiales recuperados para volver a construir"
        description="Eco Postes, Eco Tablas, Placa Eco Deck y TEPLAC: productos desarrollados a partir de materiales transformados en planta."
        image="/images/products/product-deck-board.jpg"
        imageAlt="Productos REZINDARG para construcción"
      />

      <section className="section-pad surface-off">
        <div className="container-wide">
          <ProductCatalog products={products} />
        </div>
      </section>

      <FinalCTA />
    </>
  );
}
