"use client";

import { useMemo, useState } from "react";
import type { Product, ProductCategory } from "@/types";
import { categoryLabels } from "@/data/site";
import { ProductCard } from "@/components/products/ProductCard";
import { cn } from "@/lib/utils";

const filters: Array<"todos" | ProductCategory> = [
  "todos",
  "postes",
  "tablas",
  "deck",
  "teplac",
];

export function ProductCatalog({ products }: { products: Product[] }) {
  const [filter, setFilter] = useState<(typeof filters)[number]>("todos");

  const filtered = useMemo(() => {
    if (filter === "todos") return products;
    return products.filter((product) => product.category === filter);
  }, [filter, products]);

  return (
    <div>
      <div
        className="flex flex-wrap gap-2"
        role="tablist"
        aria-label="Filtrar productos por categoría"
      >
        {filters.map((item) => (
          <button
            key={item}
            type="button"
            role="tab"
            aria-selected={filter === item}
            onClick={() => setFilter(item)}
            className={cn(
              "focus-ring rounded-full border px-4 py-2 text-xs font-bold uppercase tracking-[0.12em] transition",
              filter === item
                ? "border-petrol bg-petrol text-white"
                : "border-[color:var(--color-line)] bg-white text-muted hover:border-cyan hover:text-cyan",
            )}
          >
            {item === "todos" ? "Todos" : categoryLabels[item]}
          </button>
        ))}
      </div>

      <div className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {filtered.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {filtered.length === 0 ? (
        <p className="mt-8 text-sm text-muted">No hay productos en esta categoría por ahora.</p>
      ) : null}
    </div>
  );
}
