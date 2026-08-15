import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { RecyclingMark } from "@/components/ui/RecyclingMark";
import { odsGoals, odsStrategy } from "@/data/ods";

export function FinalCTA() {
  return (
    <section className="section-pad">
      <div className="container-wide">
        <Reveal>
          <div className="relative overflow-hidden bg-petrol px-6 py-12 text-white md:px-12 md:py-16">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_85%_20%,rgba(63,155,184,0.22),transparent_35%),radial-gradient(circle_at_10%_80%,rgba(184,146,63,0.16),transparent_30%)]" />
            <div className="relative grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
              <div className="max-w-3xl">
                <p className="eyebrow text-cyan-soft">Agenda 2030 · ONU</p>
                <h2 className="mt-4 font-display text-3xl md:text-5xl">
                  Elegí RECINDAR. Sumá a los objetivos de la ONU.
                </h2>
                <p className="mt-4 text-base leading-relaxed text-white/75 md:text-lg">
                  {odsStrategy.purchaseHook} Reciclaje, disposición final y productos reciclados
                  con impacto medible en la estrategia de sostenibilidad de tu empresa.
                </p>
                <div className="mt-5 flex flex-wrap gap-1.5" aria-label="ODS">
                  {odsGoals.map((goal) => (
                    <span
                      key={goal.id}
                      className="inline-flex h-8 min-w-8 items-center justify-center px-2 text-xs font-bold text-white"
                      style={{ backgroundColor: goal.color }}
                      title={`ODS ${goal.number}`}
                    >
                      {goal.number}
                    </span>
                  ))}
                </div>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <Button href="/productos" variant="gold" size="lg">
                    {odsStrategy.ctaPrimary}
                  </Button>
                  <Button href="/soluciones#consulta" variant="secondary" size="lg">
                    {odsStrategy.ctaSecondary}
                  </Button>
                </div>
              </div>
              <RecyclingMark size={88} />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
