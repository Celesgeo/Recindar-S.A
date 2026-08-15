export interface OdsGoal {
  id: string;
  number: number;
  shortTitle: string;
  officialTitle: string;
  color: string;
  recindarContribution: string;
  purchaseArgument: string;
}

/**
 * Objetivos de Desarrollo Sostenible alineados a la operación RECINDAR.
 */
export const odsGoals: OdsGoal[] = [
  {
    id: "ods-9",
    number: 9,
    shortTitle: "Industria, innovación e infraestructura",
    officialTitle:
      "Construir infraestructuras resilientes, promover la industrialización inclusiva y sostenible y fomentar la innovación",
    color: "#F36D25",
    recindarContribution:
      "Infraestructura industrial de reciclaje y fabricación de productos reciclados para obra e infraestructura.",
    purchaseArgument:
      "Elegir productos reciclados RECINDAR fortalece una industrialización más sostenible.",
  },
  {
    id: "ods-11",
    number: 11,
    shortTitle: "Ciudades y comunidades sostenibles",
    officialTitle:
      "Lograr que las ciudades y los asentamientos humanos sean inclusivos, seguros, resilientes y sostenibles",
    color: "#F99D26",
    recindarContribution:
      "Materiales reciclados para construcción, cercos, decks e infraestructura urbana y periurbana.",
    purchaseArgument:
      "Incorporar línea Eco en proyectos ayuda a construir con menor dependencia de materias primas vírgenes.",
  },
  {
    id: "ods-12",
    number: 12,
    shortTitle: "Producción y consumo responsables",
    officialTitle: "Garantizar modalidades de consumo y producción sostenibles",
    color: "#BF8B2E",
    recindarContribution:
      "Disposición final con destino de reciclaje y fabricación de productos a partir de material reciclado.",
    purchaseArgument:
      "Comprar a RECINDAR es optar por producción y consumo responsables en la cadena B2B.",
  },
  {
    id: "ods-13",
    number: 13,
    shortTitle: "Acción por el clima",
    officialTitle: "Adoptar medidas urgentes para combatir el cambio climático y sus efectos",
    color: "#3F7E44",
    recindarContribution:
      "Reciclaje industrial que reduce desperdicio y ofrece alternativas a materias primas de mayor impacto en usos seleccionados.",
    purchaseArgument:
      "Cada decisión de compra puede sumar a una cadena con menor presión sobre recursos naturales.",
  },
  {
    id: "ods-15",
    number: 15,
    shortTitle: "Vida de ecosistemas terrestres",
    officialTitle:
      "Proteger, restablecer y promover el uso sostenible de los ecosistemas terrestres y gestionar sosteniblemente los bosques",
    color: "#56C02B",
    recindarContribution:
      "Productos reciclados pensados para reducir la dependencia de madera en determinadas aplicaciones constructivas.",
    purchaseArgument:
      "Especificar Eco Postes, Eco Tablas o Eco Deck es una decisión alineada con el cuidado de ecosistemas terrestres.",
  },
  {
    id: "ods-8",
    number: 8,
    shortTitle: "Trabajo decente y crecimiento económico",
    officialTitle:
      "Promover el crecimiento económico sostenido, inclusivo y sostenible, el empleo pleno y productivo y el trabajo decente",
    color: "#A21942",
    recindarContribution:
      "Actividad industrial consolidada que genera valor económico a partir del reciclaje y la disposición final responsable.",
    purchaseArgument:
      "Contratar disposición final o comprar productos reciclados sostiene una economía local de transformación.",
  },
{
    id: "ods-17",
    number: 17,
    shortTitle: "Alianzas para lograr los objetivos",
    officialTitle:
      "Fortalecer los medios de implementación y revitalizar la Alianza Mundial para el Desarrollo Sostenible",
    color: "#19486A",
    recindarContribution:
      "Alianzas B2B con industrias generadoras y compradores de materiales reciclados para avanzar juntos en la Agenda 2030.",
    purchaseArgument:
      "Contratar a RECINDAR es construir una alianza comercial que suma a los objetivos globales de la ONU.",
  },
];

export const odsStrategy = {
  agenda: "Agenda 2030",
  organization: "Organización de las Naciones Unidas (ONU)",
  headline: "Comprar a RECINDAR es una decisión alineada con los ODS de la ONU.",
  subheadline:
    "Elegir reciclaje industrial, disposición final responsable y productos reciclados no es solo una compra: es una forma concreta de contribuir a los Objetivos de Desarrollo Sostenible. Cuando tu empresa elige RECINDAR, también elige ayudar al mundo a través de la Agenda 2030.",
  purchaseHook:
    "Cada pedido y cada contrato de disposición final es una decisión comercial que suma a la Agenda 2030 de la ONU.",
  disclaimer:
    "RECINDAR alinea su operación y oferta comercial con los ODS de la Agenda 2030. Esta comunicación expresa contribución estratégica a los objetivos globales; no implica certificación, patrocinio ni alianza oficial de las Naciones Unidas.",
  ctaPrimary: "Comprar alineado a la ONU",
  ctaSecondary: "Disposición final responsable",
};
