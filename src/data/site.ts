import type { SiteConfig } from "@/types";

export const siteConfig: SiteConfig = {
  name: "REZINDAR",
  legalName: "REZINDAR S.A.",
  tagline: "Transformamos materiales. Construimos futuro.",
  description:
    "Empresa argentina de transformación industrial de materiales y economía circular. Más de 30 años recuperando residuos industriales y fabricando soluciones para construcción e infraestructura.",
  url: "https://recindar-sa-production.up.railway.app",
  locale: "es_AR",
  phone: "+54 9 2304 58-1770",
  whatsapp: "5492304581770",
  email: "recindarsa@gmail.com",
  address: {
    locality: "La Rioja",
    region: "La Rioja",
    country: "Argentina",
  },
};

export const categoryLabels: Record<string, string> = {
  postes: "Eco Postes",
  teplac: "TEPLAC",
  deck: "Eco Deck",
  tablas: "Eco Tablas",
  compuestos: "Compuestos",
};
