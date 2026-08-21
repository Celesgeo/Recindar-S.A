import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { siteConfig } from "@/data/site";

export function Hero() {
  return (
    <section className="relative isolate min-h-[100svh] overflow-hidden bg-petrol-deep text-white">
      <div className="absolute inset-0">
        <Image
          src="/images/hero/hero-plant-interior.jpg"
          alt={`Planta industrial de transformación ${siteConfig.name}`}
          fill
          priority
          className="ken-burns object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-[linear-gradient(105deg,rgba(7,31,40,0.94)_0%,rgba(7,31,40,0.72)_42%,rgba(7,31,40,0.38)_100%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(7,31,40,0.55)_0%,transparent_30%,rgba(7,31,40,0.82)_100%)]" />
      </div>

      <div className="container-wide relative flex min-h-[100svh] flex-col justify-end pb-16 pt-32 md:justify-center md:pb-24 md:pt-28">
        <Reveal>
          <div className="mb-8 flex flex-wrap items-center gap-4">
            {siteConfig.logo ? (
              <Image
                src={siteConfig.logo}
                alt={`Logo ${siteConfig.legalName}`}
                width={72}
                height={72}
                className="h-[72px] w-[72px] rounded-full bg-white object-contain p-1.5"
                priority
              />
            ) : null}
            <p className="font-display text-2xl tracking-[0.08em] text-white md:text-3xl">
              {siteConfig.name}
            </p>
          </div>

          <h1 className="max-w-4xl text-balance font-display text-4xl leading-[0.98] md:text-5xl lg:text-[4.2rem]">
            TRANSFORMAMOS LO QUE LA INDUSTRIA DESCARTA.
            <span className="mt-3 block text-[0.72em] font-normal leading-snug text-gold-soft md:mt-4">
              Lo convertimos en nuevos materiales para volver a construir.
            </span>
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/80 md:text-lg">
            Más de 40 años recuperando y transformando materiales industriales en soluciones para
            construcción e infraestructura.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button href="/soluciones" variant="gold" size="lg">
              Soluciones para empresas
            </Button>
            <Button href="/productos" variant="secondary" size="lg">
              Conocer productos
            </Button>
          </div>

          <p className="mt-8 text-xs uppercase tracking-[0.22em] text-white/55">
            Recuperamos · Transformamos · Fabricamos
          </p>
        </Reveal>
      </div>
    </section>
  );
}
