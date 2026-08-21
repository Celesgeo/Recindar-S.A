import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

const flow = [
  "Industria",
  "Material descartado",
  "REZINDARG",
  "Transformación",
  "Nuevo recurso",
  "Nueva vida útil",
];

export function CircularEconomy() {
  return (
    <section className="surface-petrol grain relative overflow-hidden section-pad">
      <div className="container-wide relative">
        <Reveal>
          <SectionHeading
            tone="dark"
            eyebrow="Economía circular en acción"
            title="De residuo a recurso"
            description="REZINDARG recupera materiales de procesos industriales y los convierte en recursos capaces de volver al circuito productivo."
          />
        </Reveal>

        <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-6">
          {flow.map((step, index) => (
            <Reveal key={step} delay={index * 70}>
              <div className="relative h-full border border-white/12 bg-white/5 p-4">
                <p className="text-[0.65rem] font-bold uppercase tracking-[0.18em] text-gold-soft">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <p className="mt-4 font-display text-lg text-white">{step}</p>
                {index < flow.length - 1 ? (
                  <span className="absolute -right-2 top-1/2 hidden -translate-y-1/2 text-cyan-soft lg:block">
                    →
                  </span>
                ) : null}
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={200}>
          <p className="mt-10 max-w-3xl text-base leading-relaxed text-white/75">
            La sustentabilidad es consecuencia del proceso industrial: recuperación, transformación y
            fabricación con infraestructura real.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
