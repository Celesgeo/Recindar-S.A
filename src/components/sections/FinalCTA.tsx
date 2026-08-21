import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { siteConfig } from "@/data/site";

export function FinalCTA() {
  return (
    <section className="section-pad">
      <div className="container-wide">
        <Reveal>
          <div className="relative overflow-hidden bg-petrol px-6 py-12 text-white md:px-12 md:py-16">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_85%_20%,rgba(63,155,184,0.22),transparent_35%),radial-gradient(circle_at_10%_80%,rgba(184,146,63,0.16),transparent_30%)]" />
            <div className="relative grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
              <div className="max-w-3xl">
                <p className="eyebrow text-cyan-soft">Contacto comercial</p>
                <h2 className="mt-4 font-display text-3xl md:text-5xl">
                  Hablemos de tus materiales
                </h2>
                <p className="mt-4 text-base leading-relaxed text-white/75 md:text-lg">
                  Si tu empresa genera materiales que necesitan una nueva solución, conversemos. Si
                  buscás productos para construcción e infraestructura, también.
                </p>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <Button href="/contacto" variant="gold" size="lg">
                    Solicitar asesoramiento
                  </Button>
                  <Button href="/productos" variant="secondary" size="lg">
                    Ver productos
                  </Button>
                </div>
              </div>
              {siteConfig.logo ? (
                <Image
                  src={siteConfig.logo}
                  alt={`Logo ${siteConfig.legalName}`}
                  width={88}
                  height={88}
                  className="h-[88px] w-[88px] rounded-full bg-white object-contain p-2"
                />
              ) : null}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
