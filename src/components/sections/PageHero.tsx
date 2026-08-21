import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";

export function PageHero({
  eyebrow,
  title,
  description,
  image = "/images/hero/hero-industrial-yard.jpg",
  imageAlt = "Infraestructura industrial REZINDARG",
}: {
  eyebrow: string;
  title: string;
  description: string;
  image?: string;
  imageAlt?: string;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-petrol-deep text-white">
      <div className="absolute inset-0">
        <Image src={image} alt={imageAlt} fill priority className="object-cover" sizes="100vw" />
        <div className="absolute inset-0 bg-[linear-gradient(100deg,rgba(7,31,40,0.92)_0%,rgba(7,31,40,0.72)_55%,rgba(7,31,40,0.45)_100%)]" />
      </div>
      <div className="container-wide relative pb-16 pt-36 md:pb-20 md:pt-40">
        <Reveal>
          <p className="eyebrow text-cyan-soft">{eyebrow}</p>
          <h1 className="mt-4 max-w-4xl font-display text-4xl md:text-5xl lg:text-6xl">
            {title}
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/78 md:text-lg">
            {description}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
