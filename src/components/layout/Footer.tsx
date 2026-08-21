import Image from "next/image";
import Link from "next/link";
import { footerNavigation } from "@/data/navigation";
import { siteConfig } from "@/data/site";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-petrol-deep text-white">
      <div className="container-wide section-pad !pb-10 !pt-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-3">
              {siteConfig.logo ? (
                <Image
                  src={siteConfig.logo}
                  alt={`Logo ${siteConfig.legalName}`}
                  width={52}
                  height={52}
                  className="h-[52px] w-[52px] rounded-full bg-white object-contain p-1"
                />
              ) : null}
              <p className="font-display text-2xl tracking-[0.04em]">{siteConfig.name}</p>
            </div>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-white/65">
              Gestión de residuos industriales, reciclaje y economía circular. Fabricamos productos
              reciclados para construcción e infraestructura.
            </p>
            <p className="mt-5 text-sm text-gold-soft">{siteConfig.tagline}</p>
          </div>

          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-white/45">
              Empresa
            </p>
            <ul className="mt-4 space-y-2">
              {footerNavigation.empresa.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="focus-ring text-sm text-white/75 transition-colors hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-white/45">
              Soluciones
            </p>
            <ul className="mt-4 space-y-2">
              {footerNavigation.soluciones.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="focus-ring text-sm text-white/75 transition-colors hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-white/45">
              Contacto
            </p>
            <ul className="mt-4 space-y-2 text-sm text-white/75">
              {siteConfig.address.street ? <li>{siteConfig.address.street}</li> : null}
              <li>
                {siteConfig.address.locality}, {siteConfig.address.region}
              </li>
              <li>
                <a className="focus-ring hover:text-white" href={`mailto:${siteConfig.email}`}>
                  {siteConfig.email}
                </a>
              </li>
              <li>
                <a className="focus-ring hover:text-white" href={`tel:${siteConfig.phone}`}>
                  {siteConfig.phone}
                </a>
              </li>
              {siteConfig.phoneSecondary ? (
                <li>
                  <a
                    className="focus-ring hover:text-white"
                    href={`tel:${siteConfig.phoneSecondary}`}
                  >
                    {siteConfig.phoneSecondary}
                  </a>
                </li>
              ) : null}
            </ul>
            <ul className="mt-6 space-y-2">
              {footerNavigation.legal.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="focus-ring text-sm text-white/55 transition-colors hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-6 text-xs text-white/45">
          © {new Date().getFullYear()} {siteConfig.legalName}. Todos los derechos reservados.
        </div>
      </div>
    </footer>
  );
}
