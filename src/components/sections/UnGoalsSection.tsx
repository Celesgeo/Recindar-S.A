import Link from "next/link";
import { odsGoals, odsStrategy } from "@/data/ods";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function UnGoalsSection({
  tone = "light",
  showCta = false,
}: {
  tone?: "light" | "dark";
  showCta?: boolean;
}) {
  const isDark = tone === "dark";

  return (
    <section
      className={
        isDark
          ? "surface-petrol grain relative overflow-hidden section-pad"
          : "section-pad surface-off"
      }
    >
      <div className="container-wide relative">
        <Reveal>
          <SectionHeading
            tone={isDark ? "dark" : "light"}
            eyebrow="Economía circular"
            title={odsStrategy.headline}
            description={odsStrategy.subheadline}
          />
        </Reveal>

        <div className="mt-8 flex flex-wrap gap-2" aria-label="ODS relacionados">
          {odsGoals.map((goal) => (
            <span
              key={goal.id}
              title={`ODS ${goal.number}: ${goal.shortTitle}`}
              className="inline-flex h-9 min-w-9 items-center justify-center px-2 text-xs font-bold text-white"
              style={{ backgroundColor: goal.color }}
            >
              {goal.number}
            </span>
          ))}
        </div>

        <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {odsGoals.slice(0, 3).map((goal, index) => (
            <Reveal key={goal.id} delay={index * 60}>
              <article
                className={
                  isDark
                    ? "border border-white/12 bg-white/5 p-4"
                    : "border border-[color:var(--color-line)] bg-white p-4"
                }
              >
                <p
                  className={
                    isDark
                      ? "text-[0.65rem] font-bold uppercase tracking-[0.14em] text-gold-soft"
                      : "text-[0.65rem] font-bold uppercase tracking-[0.14em] text-gold"
                  }
                >
                  ODS {goal.number}
                </p>
                <h3
                  className={
                    isDark
                      ? "mt-2 font-display text-lg text-white"
                      : "mt-2 font-display text-lg text-ink"
                  }
                >
                  {goal.shortTitle}
                </h3>
                <p
                  className={
                    isDark
                      ? "mt-2 text-sm leading-relaxed text-white/70"
                      : "mt-2 text-sm leading-relaxed text-muted"
                  }
                >
                  {goal.companyContribution}
                </p>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={120}>
          <p
            className={
              isDark
                ? "mt-8 max-w-3xl text-xs leading-relaxed text-white/50"
                : "mt-8 max-w-3xl text-xs leading-relaxed text-muted"
            }
          >
            {odsStrategy.disclaimer}{" "}
            <Link
              href="https://sdgs.un.org/es/goals"
              target="_blank"
              rel="noopener noreferrer"
              className="focus-ring underline underline-offset-4"
            >
              Ver ODS en Naciones Unidas
            </Link>
            {showCta ? (
              <>
                {" · "}
                <Link href="/sustentabilidad" className="focus-ring underline underline-offset-4">
                  Más información
                </Link>
              </>
            ) : null}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
