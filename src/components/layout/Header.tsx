"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { mainNavigation } from "@/data/navigation";
import { siteConfig } from "@/data/site";
import { cn } from "@/lib/utils";

export function Header() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className="site-header fixed inset-x-0 top-0 z-[100]"
      style={{
        background: "#ffffff",
        borderBottom: "3px solid #b8923f",
        boxShadow: "0 8px 24px rgba(7,31,40,0.14)",
      }}
    >
      <div
        className="container-wide flex items-center justify-between gap-4"
        style={{ minHeight: "72px", paddingTop: "12px", paddingBottom: "12px" }}
      >
        <Link
          href="/"
          aria-label={`${siteConfig.legalName} inicio`}
          className="flex items-center gap-3"
          style={{ color: "#071f28", textDecoration: "none" }}
        >
          {siteConfig.logo ? (
            <Image
              src={siteConfig.logo}
              alt=""
              width={48}
              height={48}
              style={{
                width: 48,
                height: 48,
                borderRadius: "999px",
                objectFit: "contain",
                background: "#fff",
              }}
            />
          ) : null}
          <div>
            <div
              style={{
                fontFamily: "var(--font-syne), sans-serif",
                fontSize: "22px",
                fontWeight: 700,
                color: "#071f28",
                lineHeight: 1,
              }}
            >
              {siteConfig.name}
            </div>
            <div
              style={{
                marginTop: "4px",
                fontSize: "10px",
                fontWeight: 700,
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                color: "#9a7a2f",
              }}
            >
              S.A. · Economía circular
            </div>
          </div>
        </Link>

        <nav
          className="site-header-nav hidden lg:flex"
          aria-label="Principal"
          style={{ alignItems: "center", gap: "4px", flexWrap: "wrap", justifyContent: "flex-end" }}
        >
          {mainNavigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              style={{
                color: "#071f28",
                background: "#f3f6f7",
                border: "1px solid #d7e0e5",
                borderRadius: "6px",
                padding: "8px 12px",
                fontSize: "13px",
                fontWeight: 700,
                textDecoration: "none",
                whiteSpace: "nowrap",
              }}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:flex" style={{ alignItems: "center", gap: "8px", flexShrink: 0 }}>
          <Link
            href="/soluciones"
            style={{
              color: "#ffffff",
              background: "#0b2f3c",
              borderRadius: "6px",
              padding: "10px 14px",
              fontSize: "13px",
              fontWeight: 700,
              textDecoration: "none",
              whiteSpace: "nowrap",
            }}
          >
            Disposición final
          </Link>
          <Link
            href="/contacto?motivo=cotizacion"
            style={{
              color: "#071f28",
              background: "#b8923f",
              borderRadius: "6px",
              padding: "10px 14px",
              fontSize: "13px",
              fontWeight: 700,
              textDecoration: "none",
              whiteSpace: "nowrap",
            }}
          >
            Cotizar reciclados
          </Link>
        </div>

        <button
          type="button"
          className="lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          onClick={() => setOpen((value) => !value)}
          style={{
            width: "44px",
            height: "44px",
            border: "2px solid #071f28",
            borderRadius: "8px",
            background: "#ffffff",
            color: "#071f28",
            fontWeight: 700,
          }}
        >
          {open ? "✕" : "☰"}
        </button>
      </div>

      <div
        id="mobile-nav"
        className={cn("lg:hidden", open ? "block" : "hidden")}
        style={{ background: "#ffffff", borderTop: "1px solid #d7e0e5" }}
      >
        <nav className="container-wide" style={{ display: "flex", flexDirection: "column", gap: "8px", padding: "16px 0 20px" }}>
          {mainNavigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              style={{
                color: "#071f28",
                background: "#f3f6f7",
                border: "1px solid #d7e0e5",
                borderRadius: "8px",
                padding: "14px 16px",
                fontSize: "16px",
                fontWeight: 700,
                textDecoration: "none",
              }}
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/soluciones"
            onClick={() => setOpen(false)}
            style={{
              color: "#ffffff",
              background: "#0b2f3c",
              borderRadius: "8px",
              padding: "14px 16px",
              fontSize: "15px",
              fontWeight: 700,
              textDecoration: "none",
              textAlign: "center",
            }}
          >
            Consultar disposición final
          </Link>
          <Link
            href="/contacto?motivo=cotizacion"
            onClick={() => setOpen(false)}
            style={{
              color: "#071f28",
              background: "#b8923f",
              borderRadius: "8px",
              padding: "14px 16px",
              fontSize: "15px",
              fontWeight: 700,
              textDecoration: "none",
              textAlign: "center",
            }}
          >
            Cotizar productos reciclados
          </Link>
          <p style={{ color: "#5b6b74", fontSize: "12px", margin: "4px 0 0" }}>{siteConfig.email}</p>
        </nav>
      </div>
    </header>
  );
}
