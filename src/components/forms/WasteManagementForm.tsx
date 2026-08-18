"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";
import { siteConfig } from "@/data/site";

const fieldClass =
  "focus-ring w-full rounded-[0.55rem] border border-[color:var(--color-line)] bg-white px-3.5 py-3 text-sm text-ink placeholder:text-muted/70";

const labelClass = "mb-1.5 block text-xs font-bold uppercase tracking-[0.12em] text-muted";

type Status = "idle" | "loading" | "success" | "error";

export function WasteManagementForm() {
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    setStatus("loading");
    try {
      await new Promise((resolve) => setTimeout(resolve, 600));
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="border border-green/30 bg-off p-6" role="status">
        <p className="font-display text-2xl text-ink">Consulta recibida</p>
        <p className="mt-3 text-sm leading-relaxed text-muted">
          Gracias. Confirmamos la recepción. Un asesor de {siteConfig.name} se pondrá en contacto a
          la brevedad.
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
          Material / residuo
        </label>
        <input id="tipoResiduo" name="tipoResiduo" required className={fieldClass} />
      </div>
      <div>
        <label htmlFor="volumen" className={labelClass}>
          Cantidad aproximada
        </label>
        <input id="volumen" name="volumen" className={fieldClass} placeholder="Ej: 2 tn / mes" />
      </div>
      <div>
        <label htmlFor="frecuencia" className={labelClass}>
          Frecuencia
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
      {status === "error" ? (
        <p className="md:col-span-2 text-sm text-red-700" role="alert">
          No pudimos registrar la consulta. Intentá nuevamente o escribinos por WhatsApp.
        </p>
      ) : null}
      <div className="md:col-span-2 flex flex-col gap-3 sm:flex-row sm:items-center">
        <Button type="submit" variant="primary" size="lg" disabled={status === "loading"}>
          {status === "loading" ? "Enviando…" : "Solicitar asesoramiento"}
        </Button>
        <Button href="/contacto" variant="ghost" size="lg">
          Hablar con un asesor
        </Button>
      </div>
    </form>
  );
}
