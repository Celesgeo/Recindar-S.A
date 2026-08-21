export interface OdsGoal {
  id: string;
  number: number;
  shortTitle: string;
  officialTitle: string;
  color: string;
  companyContribution: string;
}

/**
 * Objetivos de Desarrollo Sostenible — referencia institucional secundaria.
 */
export const odsGoals: OdsGoal[] = [
  {
    id: "ods-9",
    number: 9,
    shortTitle: "Industria, innovación e infraestructura",
    officialTitle:
      "Construir infraestructuras resilientes, promover la industrialización inclusiva y sostenible y fomentar la innovación",
    color: "#F36D25",
    companyContribution:
      "Infraestructura industrial de recuperación y fabricación de materiales para obra e infraestructura.",
  },
  {
    id: "ods-11",
    number: 11,
    shortTitle: "Ciudades y comunidades sostenibles",
    officialTitle:
      "Lograr que las ciudades y los asentamientos humanos sean inclusivos, seguros, resilientes y sostenibles",
    color: "#F99D26",
    companyContribution:
      "Materiales recuperados aplicables a construcción, cercos, decks e infraestructura.",
  },
  {
    id: "ods-12",
    number: 12,
    shortTitle: "Producción y consumo responsables",
    officialTitle: "Garantizar modalidades de consumo y producción sostenibles",
    color: "#BF8B2E",
    companyContribution:
      "Recuperación de materiales industriales y reincorporación al ciclo productivo.",
  },
  {
    id: "ods-13",
    number: 13,
    shortTitle: "Acción por el clima",
    officialTitle: "Adoptar medidas urgentes para combatir el cambio climático y sus efectos",
    color: "#3F7E44",
    companyContribution:
      "Valorización de residuos industriales que reduce descarte y presión sobre materias primas vírgenes en usos seleccionados.",
  },
  {
    id: "ods-15",
    number: 15,
    shortTitle: "Vida de ecosistemas terrestres",
    officialTitle:
      "Proteger, restablecer y promover el uso sostenible de los ecosistemas terrestres y gestionar sosteniblemente los bosques",
    color: "#56C02B",
    companyContribution:
      "Productos que pueden reducir la dependencia de madera en determinadas aplicaciones constructivas.",
  },
  {
    id: "ods-8",
    number: 8,
    shortTitle: "Trabajo decente y crecimiento económico",
    officialTitle:
      "Promover el crecimiento económico sostenido, inclusivo y sostenible, el empleo pleno y productivo y el trabajo decente",
    color: "#A21942",
    companyContribution:
      "Actividad industrial consolidada que genera valor a partir de la transformación de materiales.",
  },
  {
    id: "ods-17",
    number: 17,
    shortTitle: "Alianzas para lograr los objetivos",
    officialTitle:
      "Fortalecer los medios de implementación y revitalizar la Alianza Mundial para el Desarrollo Sostenible",
    color: "#19486A",
    companyContribution:
      "Relaciones B2B con industrias generadoras y compradores de materiales recuperados.",
  },
];

export const odsStrategy = {
  agenda: "Agenda 2030",
  organization: "Organización de las Naciones Unidas (ONU)",
  headline: "Contribución a la economía circular",
  subheadline:
    "Las actividades de recuperación y transformación de materiales desarrolladas por REZINDARG pueden contribuir a principios relacionados con producción responsable y economía circular. Estas acciones se relacionan con determinados Objetivos de Desarrollo Sostenible.",
  disclaimer:
    "La referencia a los ODS no implica certificación, patrocinio, alianza ni aval oficial de Naciones Unidas.",
};
