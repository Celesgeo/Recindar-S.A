import Link from "next/link";
import { odsGoals, odsStrategy } from "@/data/ods";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function UnGoalsSection({
  tone = "light",
  showCta = true,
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
            eyebrow={`${odsStrategy.agenda} · ${odsStrategy.organization}`}
            title={odsStrategy.headline}
            description={odsStrategy.subheadline}
          />
        </Reveal>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {odsGoals.map((goal, index) => (
            <Reveal key={goal.id} delay={index * 70}>
              <article
                className={
                  isDark
                    ? "flex h-full flex-col border border-white/12 bg-white/5 p-5"
                    : "flex h-full flex-col border border-[color:var(--color-line)] bg-white p-5 shadow-[0_18px_40px_rgba(7,31,40,0.05)]"
                }
              >
                <div className="flex items-start gap-3">
                  <span
                    className="flex h-12 w-12 shrink-0 items-center justify-center font-display text-lg font-bold text-white"
                    style={{ backgroundColor: goal.color }}
                    aria-hidden="true"
                  >
                    {goal.number}
                  </span>
                  <div>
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
                          ? "mt-1 font-display text-xl text-white"
                          : "mt-1 font-display text-xl text-ink"
                      }
                    >
                      {goal.shortTitle}
                    </h3>
                  </div>
                </div>
                <p
                  className={
                    isDark
                      ? "mt-4 text-sm leading-relaxed text-white/70"
                      : "mt-4 text-sm leading-relaxed text-muted"
                  }
                >
                  {goal.recindarContribution}
                </p>
                <p
                  className={
                    isDark
                      ? "mt-4 border-l-2 border-gold/70 pl-3 text-sm text-white/85"
                      : "mt-4 border-l-2 border-gold pl-3 text-sm text-ink/85"
                  }
                >
                  {goal.purchaseArgument}
                </p>
              </article>
            </Reveal>
          ))}
        </div>

        {showCta ? (
          <Reveal delay={200}>
            <div
              className={
                isDark
                  ? "mt-10 flex flex-col gap-4 border-t border-white/15 pt-8 md:flex-row md:items-center md:justify-between"
                  : "mt-10 flex flex-col gap-4 border-t border-[color:var(--color-line)] pt-8 md:flex-row md:items-center md:justify-between"
              }
            >
              <p
                className={
                  isDark
                    ? "max-w-2xl text-sm leading-relaxed text-white/60"
                    : "max-w-2xl text-sm leading-relaxed text-muted"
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
              </p>
              <div className="flex flex-col gap-3 sm:flex-row">
                <Button href="/productos" variant={isDark ? "gold" : "primary"} size="lg">
                  {odsStrategy.ctaPrimary}
                </Button>
                <Button
                  href="/soluciones"
                  variant={isDark ? "secondary" : "ghost"}
                  size="lg"
                >
                  {odsStrategy.ctaSecondary}
                </Button>
              </div>
            </div>
          </Reveal>
        ) : (
          <Reveal delay={160}>
            <p
              className={
                isDark
                  ? "mt-8 max-w-3xl text-xs leading-relaxed text-white/50"
                  : "mt-8 max-w-3xl text-xs leading-relaxed text-muted"
              }
            >
              {odsStrategy.disclaimer}
            </p>
          </Reveal>
        )}
      </div>
    </section>
  );
}

export function UnGoalsStrip() {
  return (
    <div className="border-y border-[color:var(--color-line)] bg-white">
      <div className="container-wide flex flex-col gap-4 py-5 md:flex-row md:items-center md:justify-between">
        <p className="max-w-2xl text-sm leading-relaxed text-ink/80">
          <span className="font-semibold text-petrol">Estrategia Agenda 2030:</span> comprar
          productos reciclados o contratar disposición final en RECINDAR es una decisión alineada
          con los ODS de la ONU.
        </p>
        <div className="flex flex-wrap gap-2" aria-label="ODS alineados">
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
      </div>
    </div>
  );
}
