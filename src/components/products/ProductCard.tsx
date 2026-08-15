import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/types";
import { categoryLabels } from "@/data/site";

export function ProductCard({ product }: { product: Product }) {
  const isThermal = Boolean(product.technicalProperties.thermalProperties);
  const hasBuoyancy = Boolean(product.technicalProperties.buoyancy);
  const isRecycled = Boolean(
    product.technicalProperties.recycledContent ?? product.recycledContent,
  );

  return (
    <article className="group flex h-full flex-col bg-white shadow-[0_18px_40px_rgba(7,31,40,0.05)] transition duration-300 hover:shadow-[0_24px_55px_rgba(7,31,40,0.1)]">
      <Link
        href={`/productos/${product.slug}`}
        className="focus-ring relative block aspect-[4/3] overflow-hidden"
      >
        <Image
          src={product.images[0]?.src ?? "/images/products/product-plank-teal.jpg"}
          alt={product.images[0]?.alt ?? product.name}
          fill
          className="object-cover transition duration-700 group-hover:scale-105"
          sizes="(max-width:768px) 100vw, (max-width:1280px) 50vw, 33vw"
        />
      </Link>
      <div className="flex flex-1 flex-col p-5">
        <p className="text-xs uppercase tracking-[0.16em] text-cyan">
          {categoryLabels[product.category]}
        </p>
        <h3 className="mt-2 font-display text-xl">
          <Link href={`/productos/${product.slug}`} className="focus-ring">
            {product.name}
          </Link>
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-muted">{product.shortDescription}</p>

        <div className="mt-3 flex flex-wrap gap-2">
          {isRecycled ? (
            <span className="rounded-sm bg-off px-2 py-1 text-[0.65rem] font-bold uppercase tracking-[0.12em] text-petrol">
              Reciclado
            </span>
          ) : null}
          {isThermal ? (
            <span className="rounded-sm bg-off px-2 py-1 text-[0.65rem] font-bold uppercase tracking-[0.12em] text-cyan">
              Térmico
            </span>
          ) : null}
          {hasBuoyancy ? (
            <span className="rounded-sm bg-off px-2 py-1 text-[0.65rem] font-bold uppercase tracking-[0.12em] text-green">
              Flotabilidad
            </span>
          ) : null}
        </div>

        <div className="mt-auto pt-5">
          <Link
            href={`/productos/${product.slug}`}
            className="focus-ring text-sm font-semibold text-petrol hover:text-cyan"
          >
            Ver ficha técnica →
          </Link>
        </div>
      </div>
    </article>
  );
}
