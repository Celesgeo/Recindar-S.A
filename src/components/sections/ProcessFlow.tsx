"use client";

import { processSteps } from "@/data/process";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function ProcessFlow() {
  return (
    <section className="section-pad surface-off">
      <div className="container-wide">
        <Reveal>
          <SectionHeading
            eyebrow="Proceso"
            title="De residuo industrial a nueva materia prima"
            description="Una secuencia industrial clara: recepción, clasificación, procesamiento, formulación, transformación y nueva aplicación."
          />
        </Reveal>

        <div className="mt-10 grid gap-3 md:grid-cols-2 xl:grid-cols-4">
          {processSteps.map((step, index) => (
            <Reveal key={step.id} delay={index * 50}>
              <article className="h-full border border-[color:var(--color-line)] bg-white p-5">
                <div className="flex items-center justify-between gap-3">
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-cyan">
                    {String(step.order).padStart(2, "0")}
                  </p>
                  <span className="process-line h-px w-10" />
                </div>
                <h3 className="mt-4 font-display text-xl text-ink">{step.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{step.description}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
