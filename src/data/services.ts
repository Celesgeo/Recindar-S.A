import type { Service } from "@/types";

export const services: Service[] = [
  {
    id: "disposicion",
    slug: "disposicion-final",
    title: "Disposición final de residuos",
    description:
      "Canal B2B para empresas generadoras: disposición final de residuos industriales con orientación al reciclaje y a la reincorporación productiva.",
    bullets: [
      "Evaluación del tipo de residuo",
      "Orientación sobre volúmenes y frecuencias",
      "Respuesta comercial con criterio técnico",
    ],
  },
  {
    id: "reciclaje",
    slug: "reciclaje-industrial",
    title: "Reciclaje industrial",
    description:
      "Clasificamos y preparamos materiales para su reciclaje, evitando que recursos aprovechables terminen como desperdicio.",
    bullets: [
      "Clasificación y acondicionamiento",
      "Trazabilidad operativa del material",
      "Enfoque en reciclaje real de planta",
    ],
  },
  {
    id: "productos",
    slug: "productos-reciclados",
    title: "Productos reciclados",
    description:
      "Fabricamos soluciones recicladas para construcción e infraestructura: postes, tablas, deck y TEPLAC.",
    bullets: [
      "Línea Eco reciclada",
      "Productos térmicos con flotabilidad",
      "Cotización comercial B2B",
    ],
  },
];
