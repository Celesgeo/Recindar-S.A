"use client";

import Link from "next/link";
import { siteConfig } from "@/data/site";

export function FloatingActions() {
  const whatsappHref = `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(
    "Hola, quiero consultar con RECINDAR S.A.",
  )}`;

  return (
    <div className="fixed bottom-5 right-4 z-40 flex flex-col items-end gap-2 md:bottom-7 md:right-6">
      <Link
        href="/contacto?motivo=cotizacion"
        style={{
          display: "inline-flex",
          borderRadius: "999px",
          background: "#b8923f",
          color: "#071f28",
          padding: "10px 16px",
          fontSize: "11px",
          fontWeight: 800,
          letterSpacing: "0.12em",
          textTransform: "uppercase",
          textDecoration: "none",
          boxShadow: "0 12px 30px rgba(7,31,40,0.25)",
        }}
      >
        Cotizar reciclados
      </Link>
      <Link
        href="/soluciones#consulta"
        style={{
          display: "inline-flex",
          borderRadius: "999px",
          background: "#0b2f3c",
          color: "#ffffff",
          padding: "10px 16px",
          fontSize: "11px",
          fontWeight: 800,
          letterSpacing: "0.12em",
          textTransform: "uppercase",
          textDecoration: "none",
          boxShadow: "0 12px 30px rgba(7,31,40,0.25)",
        }}
      >
        Disposición final
      </Link>
      <a
        href={whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp comercial RECINDAR"
        style={{
          display: "inline-flex",
          width: "48px",
          height: "48px",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: "999px",
          background: "#1f6b4f",
          color: "#ffffff",
          boxShadow: "0 12px 30px rgba(7,31,40,0.28)",
        }}
      >
        <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
          <path d="M20.5 3.5A11 11 0 0 0 3.2 17.7L2 22l4.4-1.2A11 11 0 1 0 20.5 3.5Zm-8.5 17a9 9 0 0 1-4.6-1.3l-.3-.2-2.6.7.7-2.5-.2-.3a9 9 0 1 1 7 3.6Zm5-6.7c-.3-.1-1.6-.8-1.9-.9s-.4-.1-.6.1-.7.9-.8 1-.3.2-.5.1a7.4 7.4 0 0 1-2.2-1.4 8.2 8.2 0 0 1-1.5-1.9c-.2-.3 0-.4.1-.6l.4-.5.1-.3c0-.1 0-.3-.1-.4s-.6-1.4-.8-1.9-.4-.4-.6-.4h-.5c-.2 0-.4.1-.6.3s-.8.8-.8 1.9.8 2.2.9 2.3a9.7 9.7 0 0 0 3.5 3.5c1.4.7 1.8.8 2.4.7.4-.1 1.6-.6 1.8-1.3s.2-1.2.2-1.3-.2-.2-.5-.3Z" />
        </svg>
      </a>
    </div>
  );
}
