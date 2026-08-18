import type { Product } from "@/types";

/** Propiedades técnicas publicadas solo cuando están validadas. */
const ecoBaseProperties = {
  compositionPercentage: null,
  thermalProperties: null,
  insulationProperties: null,
  waterResistance: null,
  buoyancy: null,
  mechanicalResistance: null,
  recycledContent: "Material reciclado",
  durability: null,
  maintenance: null,
  estimatedLifespan: null,
} as const;

export const products: Product[] = [
  {
    id: "eco-poste-redondo-3m",
    slug: "eco-poste-redondo-3m",
    name: "Eco Poste Redondo 3 mts",
    sku: "EPR-300",
    shortDescription:
      "Poste redondo de material reciclado para infraestructura y construcción.",
    description:
      "Eco Poste Redondo de 3 metros en material reciclado, fabricado mediante transformación industrial. Orientado a cercos, infraestructura y aplicaciones que buscan sustituir madera en usos seleccionados.",
    category: "postes",
    images: [
      {
        src: "/images/products/eco-poste-muestra.png",
        alt: "Muestra de Eco Poste redondo de material reciclado REZINDAR",
      },
      {
        src: "/images/products/eco-poste-redondo-producto.png",
        alt: "Eco Poste redondo reciclado para infraestructura",
      },
    ],
    dimensions: {
      length: "3 mts",
      notes: "Medidas comerciales de referencia. Diámetro y tolerancia se confirman con el área comercial.",
    },
    weight: null,
    composition: "Material reciclado de origen industrial.",
    recycledContent: "Material reciclado",
    technicalProperties: { ...ecoBaseProperties },
    applications: [
      "Cercos e infraestructura",
      "Construcción exterior",
      "Proyectos con especificación de material reciclado",
    ],
    advantages: [
      "Material reciclado",
      "Alternativa a madera en aplicaciones seleccionadas",
    ],
    colors: ["Verde gris industrial", "Moteado reciclado"],
    certifications: [],
    datasheet: null,
    featured: true,
    replacesWood: true,
    seoTitle: "Eco Poste Redondo 3 mts reciclado | REZINDAR",
    seoDescription:
      "Eco Poste Redondo 3 mts de material reciclado para infraestructura. REZINDAR Argentina.",
  },
  {
    id: "eco-poste-redondo-4m",
    slug: "eco-poste-redondo-4m",
    name: "Eco Poste Redondo 4 mts",
    sku: "EPR-400",
    shortDescription:
      "Poste redondo de material reciclado de 4 metros para obras de mayor escala.",
    description:
      "Eco Poste Redondo de 4 metros en material reciclado. Formato extendido para infraestructura y cercos de mayor alcance.",
    category: "postes",
    images: [
      {
        src: "/images/products/eco-poste-redondo-producto.png",
        alt: "Eco Poste redondo reciclado 4 mts",
      },
      {
        src: "/images/products/eco-poste-muestra.png",
        alt: "Detalle de sección de Eco Poste reciclado REZINDAR",
      },
    ],
    dimensions: {
      length: "4 mts",
      notes: "Medidas comerciales de referencia. Diámetro y tolerancia se confirman con el área comercial.",
    },
    weight: null,
    composition: "Material reciclado de origen industrial.",
    recycledContent: "Material reciclado",
    technicalProperties: { ...ecoBaseProperties },
    applications: [
      "Infraestructura de mayor escala",
      "Cercos de mayor altura",
      "Proyectos industriales y rurales",
    ],
    advantages: [
      "Formato 4 mts",
      "Material reciclado",
    ],
    colors: ["Verde gris industrial", "Moteado reciclado"],
    featured: true,
    replacesWood: true,
    seoTitle: "Eco Poste Redondo 4 mts reciclado | REZINDAR",
    seoDescription:
      "Eco Poste Redondo 4 mts de material reciclado. Fabricación industrial REZINDAR.",
  },
  {
    id: "eco-poste-cuadrado-3m",
    slug: "eco-poste-cuadrado-3m",
    name: "Eco Poste Cuadrado 3 mts",
    sku: "EPC-300",
    shortDescription:
      "Poste cuadrado de 3 mts con perfil de encastre H para Eco Tablas en cerramientos modulares.",
    description:
      "Eco Poste Cuadrado de 3 metros en material reciclado. Sección cuadrada con canal de encastre en H para deslizar Eco Tablas sin herrajes visibles en cara. Un solo producto para soportes, cercos y cerramientos modulares.",
    category: "postes",
    images: [
      {
        src: "/images/products/eco-postes-cuadrados.png",
        alt: "Eco Poste Cuadrado 3 mts reciclado",
      },
      {
        src: "/images/products/sistema-encastre-h.png",
        alt: "Eco Poste Cuadrado con sistema de encastre H y Eco Tablas",
      },
    ],
    dimensions: {
      length: "3 mts",
      notes: "Medidas comerciales de referencia. Sección y tolerancia se confirman con el área comercial.",
    },
    weight: null,
    composition: "Material reciclado de origen industrial.",
    recycledContent: "Material reciclado",
    technicalProperties: { ...ecoBaseProperties },
    applications: [
      "Cerramientos modulares con Eco Tablas",
      "Cercos y barreras perimetrales",
      "Soportes y montajes de sección cuadrada",
    ],
    advantages: [
      "Sección cuadrada 3 mts",
      "Encastre en H",
      "Material reciclado",
    ],
    colors: ["Gris azulado industrial"],
    featured: true,
    replacesWood: true,
    seoTitle: "Eco Poste Cuadrado 3 mts con encastre H | REZINDAR",
    seoDescription:
      "Eco Poste Cuadrado 3 mts con encastre H para cerramientos modulares. REZINDAR.",
  },
  {
    id: "eco-tabla-cerramiento",
    slug: "eco-tabla-cerramiento",
    name: "Eco Tabla para cerramiento",
    sku: "ETC-200",
    shortDescription:
      "Tabla horizontal de material reciclado para encastre en Eco Poste Cuadrado 3 mts.",
    description:
      "Eco Tabla para cerramiento en material reciclado. Diseñada para apilarse en el sistema de encastre H del Eco Poste Cuadrado 3 mts, en cercos y barreras exteriores.",
    category: "tablas",
    images: [
      {
        src: "/images/products/sistema-encastre-h.png",
        alt: "Eco Tablas recicladas en sistema de encastre",
      },
      {
        src: "/images/products/eco-tabla-maciza.png",
        alt: "Detalle de tabla reciclada REZINDAR",
      },
    ],
    dimensions: {
      length: "según modelo",
      notes: "Compatible con Eco Poste Cuadrado 3 mts (encastre H).",
    },
    weight: null,
    composition: "Material reciclado de origen industrial.",
    recycledContent: "Material reciclado",
    technicalProperties: { ...ecoBaseProperties },
    applications: [
      "Cerramientos y cercos reciclados",
      "Barreras perimetrales",
      "Sistemas modulares con Eco Poste Cuadrado",
    ],
    advantages: [
      "Encastre en perfil H",
      "Material reciclado",
    ],
    colors: ["Gris verdoso", "Carbón moteado"],
    featured: true,
    replacesWood: true,
    seoTitle: "Eco Tabla reciclada para cerramiento | REZINDAR",
    seoDescription:
      "Eco Tabla reciclada para cerramientos modulares. REZINDAR.",
  },
  {
    id: "eco-tabla-maciza",
    slug: "eco-tabla-maciza",
    name: "Eco Tabla Maciza",
    sku: "ETM-220",
    shortDescription:
      "Tabla maciza de material reciclado de aproximadamente 2 mts.",
    description:
      "Eco Tabla Maciza en material reciclado. Perfil denso orientado a usos constructivos e industriales. Formato de referencia cercano a 2 metros y distintos espesores según modelo.",
    category: "tablas",
    images: [
      {
        src: "/images/products/eco-tabla-maciza.png",
        alt: "Eco Tabla Maciza de material reciclado",
      },
      {
        src: "/images/products/product-plank-teal.jpg",
        alt: "Sección de Eco Tabla Maciza reciclada",
      },
    ],
    dimensions: {
      length: "aprox. 2 mts",
      thickness: "según modelo (incl. aprox. 2\")",
      notes: "Espesores y largos exactos se confirman con el área comercial.",
    },
    weight: null,
    composition: "Material reciclado de origen industrial.",
    recycledContent: "Material reciclado",
    technicalProperties: { ...ecoBaseProperties },
    applications: [
      "Construcción e infraestructura",
      "Usos industriales seleccionados",
      "Proyectos con especificación de material reciclado",
    ],
    advantages: [
      "Perfil macizo reciclado",
      "Formatos versátiles según modelo",
    ],
    colors: ["Teal gris industrial"],
    featured: true,
    replacesWood: true,
    seoTitle: "Eco Tabla Maciza reciclada | REZINDAR",
    seoDescription:
      "Eco Tabla Maciza reciclada de aproximadamente 2 mts. REZINDAR Argentina.",
  },
  {
    id: "teplac",
    slug: "teplac",
    name: "TEPLAC",
    sku: "TP-001",
    shortDescription:
      "Placa reciclada elaborada a partir de cartulina, envases multicapa y refiles.",
    description:
      "TEPLAC es una placa de material reciclado elaborada a partir de cartulina, envases multicapa, refiles y otros componentes recuperados mediante reciclaje industrial. Dimensiones y especificaciones se confirman según pedido comercial.",
    category: "teplac",
    images: [
      {
        src: "/images/products/teplac-real.png",
        alt: "Placas TEPLAC de material reciclado multicapa",
      },
      {
        src: "/images/products/product-teplac-slabs.jpg",
        alt: "Detalle TEPLAC reciclado",
      },
    ],
    dimensions: {
      notes: "Formatos y espesores se confirman según pedido comercial.",
    },
    weight: null,
    composition:
      "Material reciclado a partir de cartulina, envases multicapa, refiles y otros componentes.",
    recycledContent: "Material reciclado",
    technicalProperties: {
      compositionPercentage: null,
      thermalProperties: null,
      insulationProperties: null,
      waterResistance: null,
      buoyancy: null,
      mechanicalResistance: null,
      recycledContent: "Material reciclado",
      durability: null,
      maintenance: null,
      estimatedLifespan: null,
    },
    applications: [
      "Aplicaciones industriales seleccionadas",
      "Desarrollo de materiales reciclados",
      "Proyectos de reciclaje y reincorporación productiva",
    ],
    advantages: [
      "Material reciclado multicapa",
      "Valoriza cartulina y envases complejos",
      "Resultado de reciclaje industrial",
    ],
    featured: true,
    replacesWood: false,
    seoTitle: "TEPLAC placa reciclada | REZINDAR",
    seoDescription:
      "TEPLAC: placa reciclada a partir de cartulina y envases multicapa. REZINDAR.",
  },
  {
    id: "placa-eco-deck",
    slug: "placa-eco-deck",
    name: "Placa Eco Deck",
    sku: "PED-001",
    shortDescription:
      "Placa para deck elaborada con material reciclado.",
    description:
      "Placa Eco Deck en material reciclado, con perfil extruido y superficie antideslizante para solados y decks exteriores.",
    category: "deck",
    images: [
      {
        src: "/images/products/product-deck-board.jpg",
        alt: "Placa Eco Deck reciclada con perfil hueco",
      },
    ],
    dimensions: {
      notes: "Perfiles y medidas según modelo.",
    },
    weight: null,
    composition: "Material reciclado de origen industrial.",
    recycledContent: "Material reciclado",
    technicalProperties: { ...ecoBaseProperties },
    applications: [
      "Decks y solados exteriores",
      "Espacios peatonales",
      "Obra con especificación de material reciclado",
    ],
    advantages: [
      "Material reciclado",
      "Alternativa a madera en decks seleccionados",
    ],
    colors: ["Carbón", "Gris industrial"],
    featured: true,
    replacesWood: true,
    seoTitle: "Placa Eco Deck reciclada | REZINDAR",
    seoDescription:
      "Placa Eco Deck de material reciclado. REZINDAR Argentina.",
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((product) => product.slug === slug);
}

export function getFeaturedProducts(): Product[] {
  return products.filter((product) => product.featured);
}

export function getProductsByCategory(category: string): Product[] {
  return products.filter((product) => product.category === category);
}
