"use client";

import { useEffect, useState } from "react";
import { mediaShowcase } from "@/data/process";
import { cn } from "@/lib/utils";

export function ProcessMedia() {
  const items = mediaShowcase.videos.filter((video) => video.available);
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (items.length < 2) return;
    const timer = window.setInterval(() => {
      setActive((current) => (current + 1) % items.length);
    }, 10000);
    return () => window.clearInterval(timer);
  }, [items.length]);

  if (items.length === 0) return null;

  const current = items[Math.min(active, items.length - 1)];

  return (
    <div className="overflow-hidden border border-[color:var(--color-line)] bg-white">
      <div className="grid lg:grid-cols-[1.15fr_0.85fr]">
        <div className="relative flex aspect-[9/14] max-h-[640px] items-center justify-center bg-petrol-deep sm:aspect-[4/5] lg:aspect-auto lg:min-h-[480px]">
          <video
            key={current.src}
            className="h-full max-h-[640px] w-full object-contain"
            poster={current.poster}
            controls
            playsInline
            preload="metadata"
          >
            <source src={current.src} type="video/mp4" />
          </video>
        </div>

        <div className="flex flex-col justify-between p-5 md:p-6">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-muted">
              Videos de proceso
            </p>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              Secuencias reales de planta, carga de material y operación en patio.
            </p>
            <p className="mt-4 font-display text-2xl text-ink">{current.title}</p>
            <p className="mt-2 text-sm text-muted">{current.description}</p>
          </div>

          <ul className="mt-6 space-y-2">
            {items.map((item, index) => (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => setActive(index)}
                  className={cn(
                    "focus-ring flex w-full items-start gap-3 border px-3 py-3 text-left transition",
                    active === index
                      ? "border-cyan bg-off"
                      : "border-transparent hover:border-[color:var(--color-line)]",
                  )}
                >
                  <span className="mt-0.5 text-xs font-bold text-gold">0{index + 1}</span>
                  <span>
                    <span className="block text-sm font-semibold text-ink">{item.title}</span>
                    <span className="mt-1 block text-xs text-muted">{item.description}</span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
