import { timeline } from "@/data/timeline";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function CompanyTimeline() {
  return (
    <section className="section-pad">
      <div className="container-wide">
        <Reveal>
          <SectionHeading
            eyebrow="Trayectoria"
            title="Más de 40 años transformando"
            description="Más de cuatro décadas trabajando con materiales, procesos industriales y soluciones que hoy forman parte de una nueva manera de entender los recursos."
          />
        </Reveal>

        <ol className="mt-12 space-y-0 border-l border-[color:var(--color-line)]">
          {timeline.map((event, index) => (
            <Reveal key={event.id} delay={index * 60}>
              <li className="relative grid gap-2 py-6 pl-8 md:grid-cols-[48px_1fr] md:gap-8">
                <span className="absolute -left-[5px] top-8 h-2.5 w-2.5 rounded-full bg-cyan" />
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-gold">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <div>
                  <h3 className="font-display text-xl text-ink">{event.title}</h3>
                  <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">
                    {event.description}
                  </p>
                </div>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
