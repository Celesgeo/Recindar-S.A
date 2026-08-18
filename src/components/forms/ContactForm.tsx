"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";
import { siteConfig } from "@/data/site";

const fieldClass =
  "focus-ring w-full rounded-[0.55rem] border border-[color:var(--color-line)] bg-white px-3.5 py-3 text-sm text-ink placeholder:text-muted/70";
const labelClass = "mb-1.5 block text-xs font-bold uppercase tracking-[0.12em] text-muted";

type Status = "idle" | "loading" | "success" | "error";

export function ContactForm() {
  const searchParams = useSearchParams();
  const initialMotivo = useMemo(() => {
    const value = searchParams.get("motivo");
    if (value === "cotizacion") return "cotizacion";
    if (value === "residuos") return "residuos";
    if (value === "tecnico") return "tecnico";
    return "general";
  }, [searchParams]);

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
        <p className="mt-3 text-sm text-muted">
          Recibimos tu mensaje. El equipo comercial de {siteConfig.name} responderá a la brevedad.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-4 md:grid-cols-2" noValidate>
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
          <option value="residuos">Gestión de residuos / materiales</option>
          <option value="cotizacion">Cotizar productos</option>
          <option value="tecnico">Consulta técnica</option>
        </select>
      </div>
      <div className="md:col-span-2">
        <label htmlFor="contact-producto" className={labelClass}>
          Producto (si aplica)
        </label>
        <input id="contact-producto" name="producto" className={fieldClass} />
      </div>
      <div className="md:col-span-2">
        <label htmlFor="contact-mensaje" className={labelClass}>
          Mensaje
        </label>
        <textarea id="contact-mensaje" name="mensaje" rows={5} required className={fieldClass} />
      </div>
      {status === "error" ? (
        <p className="md:col-span-2 text-sm text-red-700" role="alert">
          No pudimos registrar la consulta. Intentá nuevamente o escribinos por WhatsApp.
        </p>
      ) : null}
      <div className="md:col-span-2">
        <Button type="submit" variant="primary" size="lg" disabled={status === "loading"}>
          {status === "loading" ? "Enviando…" : "Solicitar cotización"}
        </Button>
      </div>
    </form>
  );
}
