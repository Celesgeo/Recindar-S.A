import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { RecyclingMark } from "@/components/ui/RecyclingMark";

export function Hero() {
  return (
    <section className="relative isolate min-h-[100svh] overflow-hidden bg-petrol-deep text-white">
      <div className="absolute inset-0">
        <Image
          src="/images/hero/hero-plant-interior.jpg"
          alt="Planta industrial de reciclaje RECINDAR"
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
          <div className="mb-8 flex flex-wrap items-center gap-5">
            <RecyclingMark size={72} />
            <p className="max-w-xs text-[0.7rem] uppercase leading-relaxed tracking-[0.18em] text-white/55">
              Reciclaje industrial · Disposición final · Productos reciclados
            </p>
          </div>
          <p className="eyebrow text-cyan-soft">Empresa de reciclaje industrial</p>
          <h1 className="mt-5 max-w-4xl text-balance font-display text-5xl leading-[0.95] md:text-6xl lg:text-[4.6rem]">
            RECICLAMOS RESIDUOS.
            <span className="mt-2 block text-gold-soft">CONSTRUIMOS FUTURO.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/80 md:text-lg">
            Más de 30 años de reciclaje industrial. Disposición final para empresas y productos
            reciclados para la construcción.{" "}
            <span className="text-gold-soft">
              Comprar a RECINDAR es una decisión alineada con los ODS de la ONU.
            </span>
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button href="/productos" variant="gold" size="lg">
              Comprar alineado a la ONU
            </Button>
            <Button href="/soluciones" variant="secondary" size="lg">
              Disposición final para empresas
            </Button>
          </div>
        </Reveal>

        <div className="mt-14 grid max-w-4xl gap-4 border-t border-white/15 pt-6 sm:grid-cols-3">
          {["Agenda 2030 · ONU", "Reciclaje industrial", "Disposición final B2B"].map((item) => (
            <p key={item} className="text-xs uppercase tracking-[0.18em] text-white/60">
              {item}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}
