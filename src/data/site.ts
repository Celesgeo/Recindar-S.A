import type { SiteConfig } from "@/types";

export const siteConfig: SiteConfig = {
  name: "REZINDARG",
  legalName: "REZINDARG S.A.",
  tagline: "Gestión de residuos industriales · Reciclaje · Economía circular",
  description:
    "REZINDARG S.A. — empresa argentina especializada en gestión, tratamiento, valorización y trazabilidad de residuos industriales, y en la fabricación de productos reciclados para construcción e infraestructura. Más de 40 años de trayectoria. Parque Industrial La Rioja.",
  url: "https://rezindar-sa-production.up.railway.app",
  locale: "es_AR",
  phone: "+54 230 458-1770",
  phoneSecondary: "+54 380 449-7743",
  whatsapp: "5492304581770",
  email: "clientesrezindarg@gmail.com",
  logo: "/images/brand/logo-rezindarg.png",
  address: {
    street: "Ruta 5 Km 5,5 — Parque Industrial La Rioja",
    locality: "La Rioja",
    region: "La Rioja",
    country: "Argentina",
  },
};

export const categoryLabels: Record<string, string> = {
  postes: "Eco Postes",
  teplac: "TEPLAC",
  deck: "Eco Deck",
  tablas: "Tablas de cerramiento",
  compuestos: "Compuestos",
};
