import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductGallery } from "@/components/products/ProductGallery";
import { ProductSpecs } from "@/components/products/ProductSpecs";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { getProductBySlug, products } from "@/data/products";
import { categoryLabels } from "@/data/site";
import { breadcrumbSchema, createMetadata, productSchema } from "@/lib/seo";
import { formatSpecValue } from "@/lib/utils";

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return {};

  return createMetadata({
    title: product.seoTitle,
    description: product.seoDescription,
    path: `/productos/${product.slug}`,
    image: product.images[0]?.src,
  });
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbSchema([
              { name: "Inicio", path: "/" },
              { name: "Productos", path: "/productos" },
              { name: product.name, path: `/productos/${product.slug}` },
            ]),
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            productSchema({
              name: product.name,
              description: product.description,
              slug: product.slug,
              image: product.images[0]?.src ?? "/images/products/product-plank-teal.jpg",
              sku: product.sku,
              category: categoryLabels[product.category],
            }),
          ),
        }}
      />

      <section className="section-pad !pt-32">
        <div className="container-wide grid gap-10 lg:grid-cols-2">
          <Reveal>
            <ProductGallery product={product} />
          </Reveal>

          <Reveal delay={100}>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-cyan">
              {categoryLabels[product.category]}
              {product.sku ? ` · ${product.sku}` : ""}
            </p>
            <h1 className="mt-3 font-display text-4xl md:text-5xl">{product.name}</h1>
            <p className="mt-4 text-base leading-relaxed text-muted">{product.description}</p>

            <p className="mt-5 border border-gold/35 bg-off p-4 text-sm leading-relaxed text-ink/85">
              <span className="font-semibold text-petrol">Agenda 2030 · ONU:</span> especificar
              este producto reciclado es una decisión de compra alineada con los Objetivos de
              Desarrollo Sostenible.
            </p>

            {(product.technicalProperties.thermalProperties ||
              product.technicalProperties.buoyancy) && (
              <div className="mt-5 flex flex-wrap gap-2">
                {product.technicalProperties.thermalProperties ? (
                  <span className="border border-cyan/30 bg-off px-3 py-1.5 text-xs font-bold uppercase tracking-[0.12em] text-petrol">
                    {product.technicalProperties.thermalProperties}
                  </span>
                ) : null}
                {product.technicalProperties.buoyancy ? (
                  <span className="border border-green/30 bg-off px-3 py-1.5 text-xs font-bold uppercase tracking-[0.12em] text-green">
                    {product.technicalProperties.buoyancy}
                  </span>
                ) : null}
              </div>
            )}

            {product.replacesWood ? (
              <p className="mt-5 border-l-2 border-gold pl-4 text-sm text-ink/85">
                Una alternativa desarrollada para reducir la dependencia de madera en distintas
                aplicaciones constructivas.
              </p>
            ) : null}

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button href="/contacto?motivo=cotizacion" variant="primary" size="lg">
                Solicitar cotización
              </Button>
              {product.datasheet ? (
                <Button href={product.datasheet} variant="ghost" size="lg">
                  Descargar ficha técnica PDF
                </Button>
              ) : (
                <Button href="/contacto?motivo=tecnico" variant="ghost" size="lg">
                  Solicitar documentación técnica
                </Button>
              )}
            </div>

            <dl className="mt-8 grid gap-4 border-t border-[color:var(--color-line)] pt-6 sm:grid-cols-2">
              <div>
                <dt className="text-xs uppercase tracking-[0.14em] text-muted">Medidas</dt>
                <dd className="mt-1 text-sm text-ink">
                  {[
                    product.dimensions?.length,
                    product.dimensions?.width,
                    product.dimensions?.thickness,
                    product.dimensions?.diameter,
                  ]
                    .filter(Boolean)
                    .join(" · ") || formatSpecValue(null, "A confirmar")}
                </dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-[0.14em] text-muted">Peso</dt>
                <dd className="mt-1 text-sm text-ink">{formatSpecValue(product.weight)}</dd>
              </div>
              <div className="sm:col-span-2">
                <dt className="text-xs uppercase tracking-[0.14em] text-muted">Composición</dt>
                <dd className="mt-1 text-sm text-ink">{formatSpecValue(product.composition)}</dd>
              </div>
            </dl>
          </Reveal>
        </div>
      </section>

      <section className="section-pad surface-off">
        <div className="container-wide grid gap-10 lg:grid-cols-2">
          <div>
            <h2 className="font-display text-3xl">Propiedades técnicas</h2>
            <p className="mt-3 text-sm text-muted">
              Los campos técnicos están preparados. Los valores se publicarán cuando RECINDAR
              aporte especificaciones verificadas.
            </p>
            <div className="mt-6">
              <ProductSpecs product={product} />
            </div>
          </div>

          <div className="grid gap-8">
            <div>
              <h2 className="font-display text-3xl">Aplicaciones</h2>
              <ul className="mt-4 space-y-2">
                {product.applications.map((item) => (
                  <li key={item} className="border-l-2 border-cyan pl-4 text-sm text-ink/85">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="font-display text-3xl">Ventajas</h2>
              <ul className="mt-4 space-y-2">
                {product.advantages.map((item) => (
                  <li key={item} className="border-l-2 border-gold pl-4 text-sm text-ink/85">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <Link
                href="/productos"
                className="focus-ring text-sm font-semibold text-petrol hover:text-cyan"
              >
                ← Volver al catálogo
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
