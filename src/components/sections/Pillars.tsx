import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { Reveal } from "@/components/ui/Reveal";

const pillars = [
  {
    title: "RECICLAMOS",
    text: "Reciclaje industrial de residuos de proceso: el material vuelve a tener utilidad productiva.",
  },
  {
    title: "ALINEAMOS",
    text: "Cada contrato y cada compra suman a los ODS de la Agenda 2030 de la ONU.",
  },
  {
    title: "FABRICAMOS",
    text: "Productos reciclados para construcción e infraestructura: térmicos y con flotabilidad.",
  },
];

export function Pillars() {
  return (
    <section className="surface-petrol grain relative overflow-hidden section-pad">
      <div className="container-wide relative grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-end">
        <Reveal>
          <AnimatedCounter value={30} suffix="+" label="años de trayectoria industrial" />
          <p className="mt-8 max-w-md text-base leading-relaxed text-white/75">
            Durante décadas perfeccionamos el reciclaje industrial. Hoy esa trayectoria sostiene
            disposición final para empresas, productos reciclados y una estrategia comercial
            alineada a los ODS de la ONU.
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
