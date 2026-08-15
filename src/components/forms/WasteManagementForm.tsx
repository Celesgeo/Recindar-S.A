"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

const fieldClass =
  "focus-ring w-full rounded-[0.55rem] border border-[color:var(--color-line)] bg-white px-3.5 py-3 text-sm text-ink placeholder:text-muted/70";

const labelClass = "mb-1.5 block text-xs font-bold uppercase tracking-[0.12em] text-muted";

export function WasteManagementForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="border border-green/30 bg-off p-6">
        <p className="font-display text-2xl text-ink">Consulta recibida</p>
        <p className="mt-3 text-sm leading-relaxed text-muted">
          Gracias. Confirmamos la recepción de tu consulta. Un asesor comercial se pondrá en
          contacto a la brevedad.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-4 md:grid-cols-2" noValidate>
      <div>
        <label htmlFor="empresa" className={labelClass}>
          Empresa
        </label>
        <input id="empresa" name="empresa" required className={fieldClass} />
      </div>
      <div>
        <label htmlFor="nombre" className={labelClass}>
          Nombre y apellido
        </label>
        <input id="nombre" name="nombre" required className={fieldClass} />
      </div>
      <div>
        <label htmlFor="cargo" className={labelClass}>
          Cargo
        </label>
        <input id="cargo" name="cargo" className={fieldClass} />
      </div>
      <div>
        <label htmlFor="email" className={labelClass}>
          Email
        </label>
        <input id="email" name="email" type="email" required className={fieldClass} />
      </div>
      <div>
        <label htmlFor="telefono" className={labelClass}>
          Teléfono
        </label>
        <input id="telefono" name="telefono" type="tel" required className={fieldClass} />
      </div>
      <div>
        <label htmlFor="tipoResiduo" className={labelClass}>
          Tipo de residuo
        </label>
        <input id="tipoResiduo" name="tipoResiduo" required className={fieldClass} />
      </div>
      <div>
        <label htmlFor="volumen" className={labelClass}>
          Volumen aproximado
        </label>
        <input id="volumen" name="volumen" className={fieldClass} placeholder="Ej: 2 tn / mes" />
      </div>
      <div>
        <label htmlFor="frecuencia" className={labelClass}>
          Frecuencia de generación
        </label>
        <select id="frecuencia" name="frecuencia" className={cn(fieldClass, "bg-white")}>
          <option value="">Seleccionar</option>
          <option value="semanal">Semanal</option>
          <option value="quincenal">Quincenal</option>
          <option value="mensual">Mensual</option>
          <option value="esporadica">Esporádica</option>
          <option value="continua">Continua</option>
        </select>
      </div>
      <div className="md:col-span-2">
        <label htmlFor="ubicacion" className={labelClass}>
          Ubicación
        </label>
        <input id="ubicacion" name="ubicacion" className={fieldClass} />
      </div>
      <div className="md:col-span-2">
        <label htmlFor="mensaje" className={labelClass}>
          Mensaje
        </label>
        <textarea id="mensaje" name="mensaje" rows={4} className={fieldClass} />
      </div>
      <div className="md:col-span-2">
        <label htmlFor="adjuntos" className={labelClass}>
          Adjuntar fotografías / documentación (opcional)
        </label>
        <input
          id="adjuntos"
          name="adjuntos"
          type="file"
          multiple
          accept="image/*,.pdf"
          className={cn(fieldClass, "file:mr-3 file:border-0 file:bg-off file:px-3 file:py-1")}
        />
      </div>
      <div className="md:col-span-2 flex flex-col gap-3 sm:flex-row sm:items-center">
        <Button type="submit" variant="primary" size="lg">
          Consultar disposición final
        </Button>
        <Button href="/contacto" variant="ghost" size="lg">
          Hablar con un asesor
        </Button>
      </div>
    </form>
  );
}
