import { RecyclingMark } from "@/components/ui/RecyclingMark";
import { Reveal } from "@/components/ui/Reveal";

const proofs = [
  {
    label: "30+ años",
    text: "Trayectoria industrial con materiales y procesos",
  },
  {
    label: "B2B",
    text: "Soluciones para empresas generadoras",
  },
  {
    label: "Planta",
    text: "Infraestructura real de transformación",
  },
  {
    label: "Productos",
    text: "Materiales para construcción e infraestructura",
  },
];

export function TrustStrip() {
  return (
    <section className="border-y border-white/10 bg-petrol-deep">
      <div className="container-wide flex flex-col gap-8 py-8 lg:flex-row lg:items-center lg:justify-between">
        <Reveal>
          <RecyclingMark size={64} />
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
