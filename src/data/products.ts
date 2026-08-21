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
        alt: "Muestra de Eco Poste redondo de material reciclado REZINDARG",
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
    seoTitle: "Eco Poste Redondo 3 mts reciclado | REZINDARG",
    seoDescription:
      "Eco Poste Redondo 3 mts de material reciclado para infraestructura. REZINDARG Argentina.",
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
        alt: "Detalle de sección de Eco Poste reciclado REZINDARG",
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
    seoTitle: "Eco Poste Redondo 4 mts reciclado | REZINDARG",
    seoDescription:
      "Eco Poste Redondo 4 mts de material reciclado. Fabricación industrial REZINDARG.",
  },
  {
    id: "eco-poste-cuadrado-3m",
    slug: "eco-poste-cuadrado-3m",
    name: "Eco Poste H 3 mts",
    sku: "EPH-300",
    shortDescription:
      "Poste perfil H de 3 mts: canal de encastre para Eco Tablas y otros montajes modulares.",
    description:
      "Eco Poste H de 3 metros en material reciclado. Perfil con canal en H pensado para encastrar Eco Tablas de cerramiento u otros paneles horizontales, sin herrajes visibles en cara. También puede usarse como soporte estructural en montajes de sección cuadrada según proyecto.",
    category: "postes",
    images: [
      {
        src: "/images/products/cerramiento-poste-h-tablas.png",
        alt: "Cerramiento con Eco Poste H y Eco Tablas encastradas",
      },
      {
        src: "/images/products/cerramiento-detalle-encastre-h.png",
        alt: "Detalle del canal H del poste con tablas de cerramiento encastradas",
      },
      {
        src: "/images/products/eco-postes-cuadrados.png",
        alt: "Eco Postes H de material reciclado en planta",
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
      "Encastre de tablas de cerramiento",
      "Cercos y barreras perimetrales modulares",
      "Soportes y montajes de sección cuadrada",
    ],
    advantages: [
      "Perfil H de encastre",
      "Formato 3 mts",
      "Material reciclado",
    ],
    colors: ["Gris industrial"],
    featured: true,
    replacesWood: true,
    seoTitle: "Eco Poste H 3 mts para encastre de tablas | REZINDARG",
    seoDescription:
      "Eco Poste H 3 mts: perfil de encastre para tablas de cerramiento. REZINDARG S.A.",
  },
  {
    id: "eco-tabla-cerramiento",
    slug: "eco-tabla-cerramiento",
    name: "Tabla de cerramiento",
    sku: "ETC-200",
    shortDescription:
      "Tabla de material reciclado para encastrar en Eco Poste H; cerramientos y otros usos.",
    description:
      "Tabla de cerramiento en material reciclado, diseñada para deslizarse en el canal H del Eco Poste H. Uso principal en cercos y barreras perimetrales; también aplicable a divisiones, paneles horizontales y otros montajes según proyecto.",
    category: "tablas",
    images: [
      {
        src: "/images/products/cerramiento-poste-h-tablas.png",
        alt: "Tablas de cerramiento encastradas en postes H",
      },
      {
        src: "/images/products/cerramiento-detalle-encastre-h.png",
        alt: "Detalle de encastre de tabla de cerramiento en poste H",
      },
      {
        src: "/images/products/sistema-encastre-h.png",
        alt: "Sistema de encastre H con tablas",
      },
    ],
    dimensions: {
      length: "según modelo",
      notes: "Compatible con Eco Poste H 3 mts.",
    },
    weight: null,
    composition: "Material reciclado de origen industrial.",
    recycledContent: "Material reciclado",
    technicalProperties: { ...ecoBaseProperties },
    applications: [
      "Cerramientos y cercos modulares",
      "Barreras perimetrales",
      "Divisiones y paneles horizontales",
      "Otros montajes con Eco Poste H",
    ],
    advantages: [
      "Encastre en perfil H",
      "Uso principal en cerramiento",
      "Versátil según proyecto",
      "Material reciclado",
    ],
    colors: ["Gris industrial"],
    featured: true,
    replacesWood: true,
    seoTitle: "Tabla de cerramiento reciclada | REZINDARG",
    seoDescription:
      "Tabla de cerramiento reciclada para encastre en Eco Poste H. REZINDARG S.A.",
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
    seoTitle: "Eco Tabla Maciza reciclada | REZINDARG",
    seoDescription:
      "Eco Tabla Maciza reciclada de aproximadamente 2 mts. REZINDARG Argentina.",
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
    seoTitle: "TEPLAC placa reciclada | REZINDARG",
    seoDescription:
      "TEPLAC: placa reciclada a partir de cartulina y envases multicapa. REZINDARG.",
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
    seoTitle: "Placa Eco Deck reciclada | REZINDARG",
    seoDescription:
      "Placa Eco Deck de material reciclado. REZINDARG Argentina.",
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
