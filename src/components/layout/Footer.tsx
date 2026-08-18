import Link from "next/link";
import { footerNavigation } from "@/data/navigation";
import { siteConfig } from "@/data/site";
import { RecyclingMark } from "@/components/ui/RecyclingMark";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-petrol-deep text-white">
      <div className="container-wide section-pad !pb-10 !pt-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="font-display text-2xl tracking-[0.04em]">REZINDAR</p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-white/65">
              Empresa argentina de reciclaje industrial y disposición final de residuos. Fabricamos
              productos reciclados para la construcción.
            </p>
            <p className="mt-5 text-sm text-gold-soft">{siteConfig.tagline}</p>
            <div className="mt-6">
              <RecyclingMark size={58} />
            </div>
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
            </ul>
            <ul className="mt-6 space-y-2">
              {footerNavigation.legal.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="focus-ring text-sm text-white/55 hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-white/45 md:flex-row md:items-center md:justify-between">
          <p>
            © {new Date().getFullYear()} {siteConfig.legalName}. Todos los derechos reservados.
          </p>
          <p>Reciclaje industrial · Valorización de residuos · Materiales para construcción</p>
        </div>
      </div>
    </footer>
  );
}
