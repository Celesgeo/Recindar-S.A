export type ProductCategory =
  | "postes"
  | "teplac"
  | "deck"
  | "tablas"
  | "compuestos";

export interface ProductImage {
  src: string;
  alt: string;
}

export interface ProductDimensions {
  length?: string;
  width?: string;
  height?: string;
  thickness?: string;
  diameter?: string;
  notes?: string;
}

export interface TechnicalProperties {
  compositionPercentage?: string | null;
  thermalProperties?: string | null;
  insulationProperties?: string | null;
  waterResistance?: string | null;
  buoyancy?: string | null;
  mechanicalResistance?: string | null;
  recycledContent?: string | null;
  durability?: string | null;
  maintenance?: string | null;
  estimatedLifespan?: string | null;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  sku?: string;
  shortDescription: string;
  description: string;
  category: ProductCategory;
  images: ProductImage[];
  dimensions?: ProductDimensions;
  weight?: string | null;
  composition?: string | null;
  recycledContent?: string | null;
  technicalProperties: TechnicalProperties;
  applications: string[];
  advantages: string[];
  colors?: string[];
  certifications?: string[];
  datasheet?: string | null;
  featured?: boolean;
  replacesWood?: boolean;
  seoTitle: string;
  seoDescription: string;
}

export interface Certification {
  id: string;
  name: string;
  organism: string;
  number?: string | null;
  date?: string | null;
  documentUrl?: string | null;
  productsCovered?: string[];
  validity?: string | null;
  status: "pending" | "published";
  description?: string;
}

export interface TimelineEvent {
  id: string;
  title: string;
  description: string;
  year?: string | null;
}

export interface Material {
  id: string;
  name: string;
  description: string;
}

export interface Service {
  id: string;
  slug: string;
  title: string;
  description: string;
  bullets: string[];
}

export interface ProcessStep {
  id: string;
  order: number;
  title: string;
  description: string;
  image?: string;
}

export interface NavItem {
  label: string;
  href: string;
  children?: NavItem[];
}

export interface SiteConfig {
  name: string;
  legalName: string;
  tagline: string;
  description: string;
  url: string;
  locale: string;
  phone: string;
  phoneSecondary?: string;
  whatsapp: string;
  email: string;
  logo?: string;
  address: {
    street?: string;
    locality: string;
    region: string;
    country: string;
  };
}
