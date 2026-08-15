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
    image: "/images/process/process-extrusion-line.jpg",
  },
  {
    id: "transformacion",
    order: 6,
    title: "Moldeado / Transformación",
    description: "Conversión del material recuperado en perfiles, placas y productos.",
    image: "/images/process/process-extrusion-line.jpg",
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
    image: "/images/products/product-round-posts.jpg",
  },
];

export const mediaShowcase = {
  videos: [
    {
      id: "planta",
      title: "Planta e infraestructura",
      description: "Recorrido visual por la escala industrial de transformación.",
      poster: "/images/hero/hero-plant-interior.jpg",
      src: "/videos/planta-transformacion.mp4",
      available: false,
    },
    {
      id: "proceso",
      title: "De residuo a producto",
      description: "Secuencia del proceso: recepción, triturado y transformación.",
      poster: "/images/process/process-extrusion-line.jpg",
      src: "/videos/proceso-transformacion.mp4",
      available: false,
    },
    {
      id: "maquinaria",
      title: "Tecnología de procesamiento",
      description: "Maquinaria industrial en operación.",
      poster: "/images/process/tech-shredder-hopper.jpg",
      src: "/videos/maquinaria-procesamiento.mp4",
      available: false,
    },
  ],
};
