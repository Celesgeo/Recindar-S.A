import type { SiteConfig } from "@/types";

export const siteConfig: SiteConfig = {
  name: "RECINDAR",
  legalName: "RECINDAR S.A.",
  tagline: "Comprar a RECINDAR es sumar a los ODS de la ONU.",
  description:
    "Empresa argentina de reciclaje industrial y disposición final. Productos reciclados alineados a la Agenda 2030 de la ONU para construcción e infraestructura.",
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
