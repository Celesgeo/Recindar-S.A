import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { Reveal } from "@/components/ui/Reveal";

const pillars = [
  {
    title: "RECUPERAMOS",
    text: "Materiales provenientes de procesos industriales que necesitan una nueva solución.",
  },
  {
    title: "TRANSFORMAMOS",
    text: "Procesos industriales reales para convertir lo descartado en recurso utilizable.",
  },
  {
    title: "FABRICAMOS",
    text: "Productos para construcción e infraestructura a partir de materiales recuperados.",
  },
];

export function Pillars() {
  return (
    <section className="surface-petrol grain relative overflow-hidden section-pad">
      <div className="container-wide relative grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-end">
        <Reveal>
          <AnimatedCounter value={40} suffix="+" label="años de trayectoria industrial" />
          <p className="mt-8 max-w-md text-base leading-relaxed text-white/75">
            Más de cuatro décadas trabajando con materiales, procesos y soluciones industriales.
          </p>
          <p className="mt-4 text-sm uppercase tracking-[0.18em] text-gold-soft">
            Transformamos materiales. Construimos futuro.
          </p>
        </Reveal>

        <div className="grid gap-4 sm:grid-cols-3">
          {pillars.map((pillar, index) => (
            <Reveal key={pillar.title} delay={index * 100}>
              <article className="h-full border border-white/12 bg-white/4 p-5 backdrop-blur-[2px]">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-gold-soft">
                  0{index + 1}
                </p>
                <h3 className="mt-4 font-display text-xl text-white">{pillar.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-white/70">{pillar.text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
