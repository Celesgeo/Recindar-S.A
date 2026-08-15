import Image from "next/image";
import Link from "next/link";
import { getFeaturedProducts } from "@/data/products";
import { categoryLabels } from "@/data/site";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { formatSpecValue } from "@/lib/utils";

export function ProductsPreview() {
  const products = getFeaturedProducts().slice(0, 6);

  return (
    <section className="section-pad surface-off">
      <div className="container-wide">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <Reveal>
            <SectionHeading
              eyebrow="Línea reciclada · ODS"
              title="Productos reciclados alineados a la Agenda 2030"
              description="Cada especificación de Eco Postes, Eco Tablas, Eco Deck o TEPLAC es una compra que contribuye a los Objetivos de Desarrollo Sostenible de la ONU."
            />
          </Reveal>
          <Reveal delay={100}>
            <Button href="/productos" variant="ghost">
              Ver catálogo completo
            </Button>
          </Reveal>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {products.map((product, index) => (
            <Reveal key={product.id} delay={index * 80}>
              <article className="group flex h-full flex-col bg-white">
                <Link
                  href={`/productos/${product.slug}`}
                  className="focus-ring relative block aspect-[4/3] overflow-hidden"
                >
                  <Image
                    src={product.images[0]?.src ?? "/images/products/product-plank-teal.jpg"}
                    alt={product.images[0]?.alt ?? product.name}
                    fill
                    className="object-cover transition duration-500 group-hover:scale-105"
                    sizes="(max-width:1280px) 50vw, 25vw"
                  />
                </Link>
                <div className="flex flex-1 flex-col p-5">
                  <p className="text-xs uppercase tracking-[0.16em] text-cyan">
                    {categoryLabels[product.category]}
                  </p>
                  <h3 className="mt-2 font-display text-xl text-ink">
                    <Link href={`/productos/${product.slug}`} className="focus-ring">
                      {product.name}
                    </Link>
                  </h3>
                  <p className="mt-2 text-sm text-muted">{product.applications[0]}</p>
                  <p className="mt-3 text-sm text-ink/80">
                    {formatSpecValue(
                      product.technicalProperties.mechanicalResistance ??
                        product.advantages[0],
                      product.advantages[0],
                    )}
                  </p>
                  <div className="mt-auto pt-5">
                    <Link
                      href={`/productos/${product.slug}`}
                      className="focus-ring text-sm font-semibold text-petrol underline-offset-4 hover:text-cyan hover:underline"
                    >
                      Ver ficha técnica
                    </Link>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
