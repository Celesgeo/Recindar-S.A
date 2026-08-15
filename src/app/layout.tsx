import type { Metadata } from "next";
import { Source_Sans_3, Syne } from "next/font/google";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FloatingActions } from "@/components/layout/FloatingActions";
import { organizationSchema, createMetadata } from "@/lib/seo";
import { siteConfig } from "@/data/site";
import "./globals.css";

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-syne",
  display: "swap",
});

const sourceSans = Source_Sans_3({
  subsets: ["latin"],
  variable: "--font-source",
  display: "swap",
});

export const metadata: Metadata = {
  ...createMetadata({
    title: "RECINDAR S.A. | Reciclaje industrial alineado a los ODS de la ONU",
    description: siteConfig.description,
    path: "/",
  }),
  metadataBase: new URL(siteConfig.url),
  keywords: [
    "reciclaje industrial Argentina",
    "ODS ONU Agenda 2030",
    "productos reciclados alineados ODS",
    "disposición final de residuos industriales",
    "reciclaje industrial La Rioja",
    "material reciclado",
    "postes reciclados",
    "tablas recicladas",
    "deck reciclado",
    "economía circular",
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-AR">
      <body className={`${syne.variable} ${sourceSans.variable} antialiased`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema()) }}
        />
        <Header />
        <main id="contenido-principal">{children}</main>
        <Footer />
        <FloatingActions />
      </body>
    </html>
  );
}
