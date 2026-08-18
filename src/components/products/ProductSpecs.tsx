import type { Product } from "@/types";
import { hasSpecValue } from "@/lib/utils";

export function ProductSpecs({ product }: { product: Product }) {
  const specs = [
    {
      label: "Contenido reciclado",
      value: product.technicalProperties.recycledContent ?? product.recycledContent,
    },
    {
      label: "Propiedad térmica",
      value: product.technicalProperties.thermalProperties,
    },
    {
      label: "Aislación",
      value: product.technicalProperties.insulationProperties,
    },
    {
      label: "Resistencia",
      value: product.technicalProperties.mechanicalResistance,
    },
    {
      label: "Resistencia a humedad",
      value: product.technicalProperties.waterResistance,
    },
    {
      label: "Flotabilidad",
      value: product.technicalProperties.buoyancy,
    },
    {
      label: "Mantenimiento",
      value: product.technicalProperties.maintenance,
    },
    {
      label: "Vida útil estimada",
      value: product.technicalProperties.estimatedLifespan,
    },
  ].filter((spec) => hasSpecValue(spec.value));

  if (specs.length === 0) {
    return (
      <p className="text-sm leading-relaxed text-muted">
        Las propiedades técnicas detalladas se encuentran disponibles bajo consulta comercial.
      </p>
    );
  }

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
