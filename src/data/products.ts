import type { Product } from "@/types";

/** Línea Eco: propiedades térmicas y flotabilidad. */
const ecoThermalBuoyancy = {
  compositionPercentage: null,
  thermalProperties: "Producto térmico",
  insulationProperties: null,
  waterResistance: null,
  buoyancy: "Con flotabilidad",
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
    name: "Eco Poste Redondo 3 m",
    sku: "EPR-300",
    shortDescription:
      "Poste redondo reciclado, térmico y con flotabilidad, para infraestructura y construcción.",
    description:
      "Eco Poste Redondo de 3 metros en material reciclado. Producto térmico con flotabilidad, fabricado mediante reciclaje industrial. Orientado a cercos, infraestructura y aplicaciones que buscan sustituir madera en usos seleccionados.",
    category: "postes",
    images: [
      {
        src: "/images/products/eco-postes-redondos-planta.png",
        alt: "Eco Postes redondos reciclados en planta RECINDAR",
      },
      {
        src: "/images/products/product-round-posts.jpg",
        alt: "Detalle de Eco Poste redondo reciclado",
      },
    ],
    dimensions: {
      length: "3 m",
      notes: "Medidas comerciales de referencia. Confirmar diámetro y tolerancia con el área comercial.",
    },
    weight: null,
    composition: "Material reciclado de origen industrial.",
    recycledContent: "Material reciclado",
    technicalProperties: { ...ecoThermalBuoyancy },
    applications: [
      "Cercos e infraestructura",
      "Construcción exterior",
      "Proyectos con especificación de material reciclado",
    ],
    advantages: [
      "Material reciclado",
      "Producto térmico",
      "Con flotabilidad",
      "Alternativa a madera en aplicaciones seleccionadas",
    ],
    colors: ["Gris industrial", "Moteado reciclado"],
    certifications: [],
    datasheet: null,
    featured: true,
    replacesWood: true,
    seoTitle: "Eco Poste Redondo 3 m reciclado | RECINDAR",
    seoDescription:
      "Eco Poste Redondo 3 m de material reciclado: térmico, con flotabilidad. RECINDAR Argentina.",
  },
  {
    id: "eco-poste-redondo-4m",
    slug: "eco-poste-redondo-4m",
    name: "Eco Poste Redondo 4 m",
    sku: "EPR-400",
    shortDescription:
      "Poste redondo reciclado de 4 metros, térmico y con flotabilidad, para obras de mayor escala.",
    description:
      "Eco Poste Redondo de 4 metros en material reciclado. Formato extendido de la línea térmica con flotabilidad, para infraestructura y cercos de mayor alcance.",
    category: "postes",
    images: [
      {
        src: "/images/products/eco-postes-redondos-planta.png",
        alt: "Producción de Eco Postes redondos reciclados",
      },
    ],
    dimensions: {
      length: "4 m",
      notes: "Medidas comerciales de referencia. Confirmar diámetro y tolerancia con el área comercial.",
    },
    weight: null,
    composition: "Material reciclado de origen industrial.",
    recycledContent: "Material reciclado",
    technicalProperties: { ...ecoThermalBuoyancy },
    applications: [
      "Infraestructura de mayor escala",
      "Cercos de mayor altura",
      "Proyectos industriales y rurales",
    ],
    advantages: [
      "Formato 4 m",
      "Material reciclado",
      "Producto térmico",
      "Con flotabilidad",
    ],
    colors: ["Gris industrial", "Moteado reciclado"],
    featured: true,
    replacesWood: true,
    seoTitle: "Eco Poste Redondo 4 m reciclado | RECINDAR",
    seoDescription:
      "Eco Poste Redondo 4 m reciclado: térmico y con flotabilidad. Fabricación industrial RECINDAR.",
  },
  {
    id: "eco-poste-cuadrado-3m",
    slug: "eco-poste-cuadrado-3m",
    name: "Eco Poste Cuadrado 3 m",
    sku: "EPC-300",
    shortDescription:
      "Poste cuadrado reciclado, térmico y con flotabilidad, para montajes estructurales y cerramientos.",
    description:
      "Eco Poste Cuadrado de 3 metros en material reciclado. Sección rectangular/cuadrada para soportes, cercos y sistemas de montaje. Producto térmico con flotabilidad.",
    category: "postes",
    images: [
      {
        src: "/images/products/eco-postes-cuadrados.png",
        alt: "Eco Postes cuadrados reciclados",
      },
      {
        src: "/images/products/product-plank-teal.jpg",
        alt: "Detalle de Eco Poste reciclado",
      },
    ],
    dimensions: {
      length: "3 m",
      notes: "Medidas comerciales de referencia. Confirmar sección exacta con el área comercial.",
    },
    weight: null,
    composition: "Material reciclado de origen industrial.",
    recycledContent: "Material reciclado",
    technicalProperties: { ...ecoThermalBuoyancy },
    applications: [
      "Soportes y estructuras",
      "Cercos y cerramientos",
      "Montajes de sección cuadrada",
    ],
    advantages: [
      "Sección cuadrada",
      "Material reciclado",
      "Producto térmico",
      "Con flotabilidad",
    ],
    colors: ["Gris azulado industrial"],
    featured: true,
    replacesWood: true,
    seoTitle: "Eco Poste Cuadrado 3 m reciclado | RECINDAR",
    seoDescription:
      "Eco Poste Cuadrado 3 m de material reciclado: térmico, con flotabilidad. RECINDAR.",
  },
  {
    id: "eco-poste-h-encastre",
    slug: "eco-poste-h-encastre",
    name: "Eco Poste H de encastre",
    sku: "EPH-100",
    shortDescription:
      "Perfil H reciclado para encastre rápido de Eco Tablas en cerramientos modulares.",
    description:
      "Eco Poste H de encastre en material reciclado. Canal en H para deslizar Eco Tablas sin herrajes visibles en cara. Producto térmico con flotabilidad para sistemas modulares de cerco y barrera.",
    category: "postes",
    images: [
      {
        src: "/images/products/sistema-encastre-h.png",
        alt: "Eco Poste H reciclado con tablas de encastre",
      },
    ],
    dimensions: {
      notes: "Altura y sección según modelo. Confirmar compatibilidad con Eco Tablas.",
    },
    weight: null,
    composition: "Material reciclado de origen industrial.",
    recycledContent: "Material reciclado",
    technicalProperties: { ...ecoThermalBuoyancy },
    applications: [
      "Cerramientos modulares reciclados",
      "Cercos perimetrales",
      "Sistemas de encastre con Eco Tablas",
    ],
    advantages: [
      "Encastre en H",
      "Material reciclado",
      "Producto térmico",
      "Con flotabilidad",
    ],
    colors: ["Gris industrial"],
    featured: true,
    replacesWood: true,
    seoTitle: "Eco Poste H de encastre reciclado | RECINDAR",
    seoDescription:
      "Eco Poste H reciclado para cerramientos modulares. Térmico y con flotabilidad. RECINDAR.",
  },
  {
    id: "eco-tabla-cerramiento",
    slug: "eco-tabla-cerramiento",
    name: "Eco Tabla para cerramiento",
    sku: "ETC-200",
    shortDescription:
      "Tabla horizontal reciclada para encastre en Eco Poste H. Térmica y con flotabilidad.",
    description:
      "Eco Tabla para cerramiento en material reciclado. Diseñada para apilarse en sistemas de encastre con Eco Poste H. Producto térmico con flotabilidad para cercos y barreras exteriores.",
    category: "tablas",
    images: [
      {
        src: "/images/products/sistema-encastre-h.png",
        alt: "Eco Tablas recicladas en sistema de encastre",
      },
      {
        src: "/images/products/eco-tabla-maciza.png",
        alt: "Detalle de tabla reciclada RECINDAR",
      },
    ],
    dimensions: {
      length: "según modelo",
      notes: "Compatible con Eco Poste H de encastre.",
    },
    weight: null,
    composition: "Material reciclado de origen industrial.",
    recycledContent: "Material reciclado",
    technicalProperties: { ...ecoThermalBuoyancy },
    applications: [
      "Cerramientos y cercos reciclados",
      "Barreras perimetrales",
      "Sistemas modulares con poste H",
    ],
    advantages: [
      "Encastre en perfil H",
      "Material reciclado",
      "Producto térmico",
      "Con flotabilidad",
    ],
    colors: ["Gris verdoso", "Carbón moteado"],
    featured: true,
    replacesWood: true,
    seoTitle: "Eco Tabla reciclada para cerramiento | RECINDAR",
    seoDescription:
      "Eco Tabla reciclada para cerramientos modulares. Térmica y con flotabilidad. RECINDAR.",
  },
  {
    id: "eco-tabla-maciza",
    slug: "eco-tabla-maciza",
    name: "Eco Tabla Maciza",
    sku: "ETM-220",
    shortDescription:
      "Tabla maciza reciclada de aproximadamente 2 m, térmica y con flotabilidad.",
    description:
      "Eco Tabla Maciza en material reciclado. Perfil denso con núcleo compuesto, orientada a usos constructivos e industriales. Formato de referencia cercano a 2 metros y distintos espesores según modelo. Producto térmico con flotabilidad.",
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
      length: "aprox. 2 m",
      thickness: "según modelo (incl. aprox. 2\")",
      notes: "Espesores y largos exactos sujetos a confirmación comercial.",
    },
    weight: null,
    composition: "Material reciclado de origen industrial.",
    recycledContent: "Material reciclado",
    technicalProperties: { ...ecoThermalBuoyancy },
    applications: [
      "Construcción e infraestructura",
      "Usos industriales seleccionados",
      "Proyectos con especificación de material reciclado",
    ],
    advantages: [
      "Perfil macizo reciclado",
      "Producto térmico",
      "Con flotabilidad",
      "Formatos versátiles según modelo",
    ],
    colors: ["Teal gris industrial"],
    featured: true,
    replacesWood: true,
    seoTitle: "Eco Tabla Maciza reciclada | RECINDAR",
    seoDescription:
      "Eco Tabla Maciza reciclada ~2 m: térmica y con flotabilidad. RECINDAR Argentina.",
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
      notes: "Formatos y espesores sujetos a confirmación comercial.",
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
    seoTitle: "TEPLAC placa reciclada | RECINDAR",
    seoDescription:
      "TEPLAC: placa reciclada a partir de cartulina y envases multicapa. RECINDAR.",
  },
  {
    id: "placa-eco-deck",
    slug: "placa-eco-deck",
    name: "Placa Eco Deck",
    sku: "PED-001",
    shortDescription:
      "Placa para deck reciclada, térmica y con flotabilidad.",
    description:
      "Placa Eco Deck en material reciclado, con perfil extruido y superficie antideslizante. Producto térmico con flotabilidad para solados y decks exteriores.",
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
    technicalProperties: { ...ecoThermalBuoyancy },
    applications: [
      "Decks y solados exteriores",
      "Espacios peatonales",
      "Obra con especificación de material reciclado",
    ],
    advantages: [
      "Material reciclado",
      "Producto térmico",
      "Con flotabilidad",
      "Alternativa a madera en decks seleccionados",
    ],
    colors: ["Carbón", "Gris industrial"],
    featured: true,
    replacesWood: true,
    seoTitle: "Placa Eco Deck reciclada | RECINDAR",
    seoDescription:
      "Placa Eco Deck reciclada: térmica y con flotabilidad. RECINDAR Argentina.",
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
