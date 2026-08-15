import type { NavItem } from "@/types";

export const mainNavigation: NavItem[] = [
  { label: "Empresa", href: "/empresa" },
  { label: "Soluciones", href: "/soluciones" },
  { label: "Productos", href: "/productos" },
  { label: "Tecnología", href: "/tecnologia" },
  { label: "Agenda 2030", href: "/sustentabilidad" },
  { label: "Certificaciones", href: "/certificaciones" },
  { label: "Contacto", href: "/contacto" },
];

export const footerNavigation = {
  empresa: [
    { label: "Historia y trayectoria", href: "/empresa" },
    { label: "Tecnología", href: "/tecnologia" },
    { label: "Agenda 2030 · ONU", href: "/sustentabilidad" },
    { label: "Certificaciones", href: "/certificaciones" },
  ],
  soluciones: [
    { label: "Disposición final", href: "/soluciones" },
    { label: "Línea reciclada ODS", href: "/productos" },
    { label: "Cotizar productos", href: "/contacto?motivo=cotizacion" },
    { label: "Asesoramiento comercial", href: "/contacto" },
  ],
  legal: [
    { label: "Política de privacidad", href: "/privacidad" },
    { label: "Términos de uso", href: "/terminos" },
  ],
};
