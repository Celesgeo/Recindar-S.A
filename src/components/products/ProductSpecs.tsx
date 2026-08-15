import type { Product } from "@/types";
import { formatSpecValue } from "@/lib/utils";

export function ProductSpecs({ product }: { product: Product }) {
  const specs = [
    {
      label: "Contenido reciclado",
      value: formatSpecValue(product.technicalProperties.recycledContent ?? product.recycledContent),
    },
    {
      label: "Propiedad térmica",
      value: formatSpecValue(product.technicalProperties.thermalProperties),
    },
    {
      label: "Aislación",
      value: formatSpecValue(product.technicalProperties.insulationProperties),
    },
    {
      label: "Resistencia",
      value: formatSpecValue(product.technicalProperties.mechanicalResistance),
    },
    {
      label: "Resistencia a humedad",
      value: formatSpecValue(product.technicalProperties.waterResistance),
    },
    {
      label: "Flotabilidad",
      value: formatSpecValue(product.technicalProperties.buoyancy),
    },
    {
      label: "Mantenimiento",
      value: formatSpecValue(product.technicalProperties.maintenance),
    },
    {
      label: "Vida útil estimada",
      value: formatSpecValue(product.technicalProperties.estimatedLifespan),
    },
  ];

  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {specs.map((spec) => (
        <div key={spec.label} className="border border-[color:var(--color-line)] bg-off p-4">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-muted">{spec.label}</p>
          <p className="mt-2 text-sm text-ink">{spec.value}</p>
        </div>
      ))}
    </div>
  );
}
