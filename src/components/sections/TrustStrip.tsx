import { RecyclingMark } from "@/components/ui/RecyclingMark";
import { Reveal } from "@/components/ui/Reveal";
import { odsGoals } from "@/data/ods";

const proofs = [
  {
    label: "ONU · ODS",
    text: "Compra alineada a la Agenda 2030",
  },
  {
    label: "30+ años",
    text: "Trayectoria industrial en reciclaje",
  },
  {
    label: "B2B",
    text: "Disposición final de residuos industriales",
  },
  {
    label: "Línea Eco",
    text: "Productos reciclados, térmicos y con flotabilidad",
  },
];

export function TrustStrip() {
  return (
    <section className="border-y border-white/10 bg-petrol-deep">
      <div className="container-wide flex flex-col gap-8 py-8 lg:flex-row lg:items-center lg:justify-between">
        <Reveal>
          <div className="flex flex-col gap-4">
            <RecyclingMark size={64} />
            <div className="flex flex-wrap gap-1.5" aria-label="ODS alineados">
              {odsGoals.map((goal) => (
                <span
                  key={goal.id}
                  title={`ODS ${goal.number}: ${goal.shortTitle}`}
                  className="inline-flex h-7 min-w-7 items-center justify-center px-1.5 text-[0.65rem] font-bold text-white"
                  style={{ backgroundColor: goal.color }}
                >
                  {goal.number}
                </span>
              ))}
            </div>
          </div>
        </Reveal>
        <div className="grid flex-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {proofs.map((item, index) => (
            <Reveal key={item.label} delay={index * 60}>
              <div className="border-l border-gold/40 pl-4">
                <p className="font-display text-lg text-white">{item.label}</p>
                <p className="mt-1 text-xs leading-relaxed text-white/60">{item.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
