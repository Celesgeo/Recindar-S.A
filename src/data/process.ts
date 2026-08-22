import type { ProcessStep } from "@/types";

export const processSteps: ProcessStep[] = [
  {
    id: "residuo",
    order: 1,
    title: "Residuo industrial",
    description: "Materiales que salen del circuito productivo de industrias y fábricas.",
    image: "/images/process/process-receiving-yard.jpg",
  },
  {
    id: "recepcion",
    order: 2,
    title: "Recepción",
    description: "Ingreso y acondicionamiento inicial del material en planta.",
    image: "/images/process/process-receiving-yard.jpg",
  },
  {
    id: "clasificacion",
    order: 3,
    title: "Clasificación",
    description: "Separación y evaluación de corrientes recuperables.",
    image: "/images/process/process-shredded-material.jpg",
  },
  {
    id: "procesamiento",
    order: 4,
    title: "Triturado / Procesamiento",
    description: "Reducción y preparación del material con infraestructura industrial.",
    image: "/images/process/tech-shredder-hopper.jpg",
  },
  {
    id: "formulacion",
    order: 5,
    title: "Formulación",
    description: "Preparación de la mezcla para su transformación en nuevo material.",
    image: "/images/products/eco-tabla-maciza.png",
  },
  {
    id: "transformacion",
    order: 6,
    title: "Moldeado / Transformación",
    description: "Conversión del material recuperado en perfiles, placas y productos.",
    image: "/images/products/eco-postes-redondos-planta.png",
  },
  {
    id: "producto",
    order: 7,
    title: "Producto terminado",
    description: "Nuevas soluciones listas para aplicaciones industriales y constructivas.",
    image: "/images/products/product-deck-board.jpg",
  },
  {
    id: "aplicacion",
    order: 8,
    title: "Nueva aplicación",
    description: "El material vuelve al circuito productivo con una nueva vida útil.",
    image: "/images/products/eco-poste-muestra.png",
  },
];

export const mediaShowcase = {
  videos: [
    {
      id: "planta",
      title: "Proceso en planta",
      description: "Cinta de material triturado y operación industrial en planta.",
      poster: "/images/process/video-poster-planta.jpg",
      src: "/videos/proceso-planta.mp4",
      available: true,
    },
    {
      id: "carga",
      title: "Carga de material",
      description: "Alimentación de materia prima en la línea de procesamiento.",
      poster: "/images/process/video-poster-carga.jpg",
      src: "/videos/carga-material.mp4",
      available: true,
    },
    {
      id: "patio",
      title: "Recepción y patio",
      description: "Movimiento de materiales y big bags en el área de trabajo.",
      poster: "/images/process/video-poster-patio.jpg",
      src: "/videos/recepcion-patio.mp4",
      available: true,
    },
  ],
};
