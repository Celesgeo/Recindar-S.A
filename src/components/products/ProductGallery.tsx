import Image from "next/image";
import type { Product } from "@/types";

export function ProductGallery({ product }: { product: Product }) {
  return (
    <div className="grid gap-3">
      <div className="relative aspect-[4/3] overflow-hidden bg-petrol">
        <Image
          src={product.images[0]?.src ?? "/images/products/product-plank-teal.jpg"}
          alt={product.images[0]?.alt ?? product.name}
          fill
          priority
          className="object-cover"
          sizes="(max-width:1024px) 100vw, 50vw"
        />
      </div>
      {product.images.length > 1 ? (
        <div className="grid grid-cols-2 gap-3">
          {product.images.slice(1).map((image) => (
            <div key={image.src} className="relative aspect-[4/3] overflow-hidden bg-petrol">
              <Image
                src={image.src}
                alt={image.alt}
                fill
                className="object-cover"
                sizes="(max-width:1024px) 50vw, 25vw"
              />
            </div>
          ))}
        </div>
      ) : null}
    </div>
  );
}
