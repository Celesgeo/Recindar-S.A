import type { NavItem } from "@/types";

export const mainNavigation: NavItem[] = [
  { label: "Empresa", href: "/empresa" },
  { label: "Soluciones", href: "/soluciones" },
  { label: "Productos", href: "/productos" },
  { label: "Tecnología", href: "/tecnologia" },
  { label: "Sustentabilidad", href: "/sustentabilidad" },
  { label: "Documentación", href: "/certificaciones" },
  { label: "Contacto", href: "/contacto" },
];

export const footerNavigation = {
  empresa: [
    { label: "Historia y trayectoria", href: "/empresa" },
    { label: "Tecnología", href: "/tecnologia" },
    { label: "Economía circular", href: "/sustentabilidad" },
    { label: "Documentación técnica", href: "/certificaciones" },
  ],
  soluciones: [
    { label: "Gestión de residuos", href: "/soluciones" },
    { label: "Productos", href: "/productos" },
    { label: "Solicitar cotización", href: "/contacto?motivo=cotizacion" },
    { label: "Hablar con un asesor", href: "/contacto" },
  ],
  legal: [
    { label: "Política de privacidad", href: "/privacidad" },
    { label: "Términos de uso", href: "/terminos" },
  ],
};
