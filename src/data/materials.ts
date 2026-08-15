import type { Material } from "@/types";

export const materials: Material[] = [
  {
    id: "plasticos",
    name: "Plásticos",
    description: "Descartes y restos plásticos recuperables de procesos industriales.",
  },
  {
    id: "carton",
    name: "Cartón y cartulina",
    description: "Fibra celulósica y cartulina recuperadas para nuevos ciclos productivos.",
  },
  {
    id: "aluminio",
    name: "Aluminio",
    description: "Componentes metálicos recuperables presentes en envases y descartes.",
  },
  {
    id: "multicapa",
    name: "Envases multicapa",
    description: "Materiales complejos de packaging industrial susceptibles de valorización.",
  },
  {
    id: "tetra",
    name: "Envases tipo multicapa / Tetra Pak",
    description:
      "Materiales asociados a envases multicapa. Procesamos distintos tipos de residuos provenientes de procesos industriales.",
  },
  {
    id: "otros",
    name: "Otros recuperables",
    description: "Descartes y restos industriales evaluados caso por caso.",
  },
];
