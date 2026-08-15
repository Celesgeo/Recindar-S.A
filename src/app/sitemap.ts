import type { MetadataRoute } from "next";
import { products } from "@/data/products";
import { siteConfig } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/empresa",
    "/soluciones",
    "/productos",
    "/tecnologia",
    "/sustentabilidad",
    "/certificaciones",
    "/contacto",
    "/privacidad",
    "/terminos",
  ];

  const productRoutes = products.map((product) => `/productos/${product.slug}`);

  return [...staticRoutes, ...productRoutes].map((path) => ({
    url: `${siteConfig.url}${path}`,
    lastModified: new Date(),
    changeFrequency: path.startsWith("/productos/") ? "weekly" : "monthly",
    priority: path === "" ? 1 : path === "/productos" || path === "/soluciones" ? 0.9 : 0.7,
  }));
}
