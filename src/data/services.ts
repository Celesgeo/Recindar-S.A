import type { Service } from "@/types";

export const services: Service[] = [
  {
    id: "disposicion",
    slug: "disposicion-final",
    title: "Gestión de materiales industriales",
    description:
      "Canal B2B para empresas generadoras: evaluación y gestión de materiales provenientes de procesos productivos.",
    bullets: [
      "Evaluación del tipo de material",
      "Orientación sobre volúmenes y frecuencias",
      "Respuesta comercial con criterio técnico",
    ],
  },
  {
    id: "reciclaje",
    slug: "reciclaje-industrial",
    title: "Recuperación y transformación",
    description:
      "Clasificamos y preparamos materiales para su transformación, reincorporándolos al ciclo productivo.",
    bullets: [
      "Clasificación y acondicionamiento",
      "Procesamiento industrial",
      "Enfoque en transformación real de planta",
    ],
  },
  {
    id: "productos",
    slug: "productos-reciclados",
    title: "Productos para construcción",
    description:
      "Fabricamos soluciones a partir de materiales recuperados: postes, tablas, deck y TEPLAC.",
    bullets: [
      "Línea Eco",
      "Aplicaciones en infraestructura",
      "Cotización comercial B2B",
    ],
  },
];
