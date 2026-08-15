"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

const fieldClass =
  "focus-ring w-full rounded-[0.55rem] border border-[color:var(--color-line)] bg-white px-3.5 py-3 text-sm text-ink placeholder:text-muted/70";
const labelClass = "mb-1.5 block text-xs font-bold uppercase tracking-[0.12em] text-muted";

export function ContactForm() {
  const searchParams = useSearchParams();
  const initialMotivo = useMemo(() => {
    const value = searchParams.get("motivo");
    if (value === "cotizacion") return "cotizacion";
    if (value === "residuos") return "residuos";
    return "general";
  }, [searchParams]);

  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="border border-green/30 bg-off p-6">
        <p className="font-display text-2xl text-ink">Mensaje enviado</p>
        <p className="mt-3 text-sm text-muted">
          Recibimos tu consulta. El equipo comercial de RECINDAR responderá a la brevedad.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-4 md:grid-cols-2">
      <div>
        <label htmlFor="contact-nombre" className={labelClass}>
          Nombre y apellido
        </label>
        <input id="contact-nombre" name="nombre" required className={fieldClass} />
      </div>
      <div>
        <label htmlFor="contact-empresa" className={labelClass}>
          Empresa
        </label>
        <input id="contact-empresa" name="empresa" className={fieldClass} />
      </div>
      <div>
        <label htmlFor="contact-email" className={labelClass}>
          Email
        </label>
        <input id="contact-email" name="email" type="email" required className={fieldClass} />
      </div>
      <div>
        <label htmlFor="contact-telefono" className={labelClass}>
          Teléfono
        </label>
        <input id="contact-telefono" name="telefono" type="tel" className={fieldClass} />
      </div>
      <div className="md:col-span-2">
        <label htmlFor="contact-motivo" className={labelClass}>
          Motivo
        </label>
        <select
          id="contact-motivo"
          name="motivo"
          defaultValue={initialMotivo}
          className={cn(fieldClass, "bg-white")}
        >
          <option value="general">Consulta general</option>
          <option value="residuos">Disposición final de residuos</option>
          <option value="cotizacion">Cotizar productos reciclados</option>
          <option value="tecnico">Consulta técnica</option>
        </select>
      </div>
      <div className="md:col-span-2">
        <label htmlFor="contact-mensaje" className={labelClass}>
          Mensaje
        </label>
        <textarea id="contact-mensaje" name="mensaje" rows={5} required className={fieldClass} />
      </div>
      <div className="md:col-span-2">
        <Button type="submit" variant="primary" size="lg">
          Enviar consulta
        </Button>
      </div>
    </form>
  );
}
