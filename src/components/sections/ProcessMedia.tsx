"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { mediaShowcase } from "@/data/process";
import { cn } from "@/lib/utils";

export function ProcessMedia() {
  const items = mediaShowcase.videos;
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActive((current) => (current + 1) % items.length);
    }, 5500);
    return () => window.clearInterval(timer);
  }, [items.length]);

  const current = items[active];

  return (
    <div className="overflow-hidden border border-[color:var(--color-line)] bg-white">
      <div className="grid lg:grid-cols-[1.3fr_0.7fr]">
        <div className="relative aspect-[16/10] bg-petrol-deep">
          {current.available ? (
            <video
              key={current.src}
              className="h-full w-full object-cover"
              poster={current.poster}
              controls
              playsInline
              preload="metadata"
            >
              <source src={current.src} type="video/mp4" />
            </video>
          ) : (
            <>
              <Image
                src={current.poster}
                alt={current.title}
                fill
                className="ken-burns object-cover"
                sizes="(max-width:1024px) 100vw, 65vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-petrol-deep/80 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 text-white">
                <p className="text-xs uppercase tracking-[0.18em] text-cyan-soft">
                  Secuencia ilustrativa
                </p>
                <p className="mt-2 font-display text-2xl">{current.title}</p>
                <p className="mt-1 max-w-xl text-sm text-white/75">{current.description}</p>
              </div>
            </>
          )}
        </div>

        <div className="flex flex-col justify-between p-5 md:p-6">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-muted">
              Videos de proceso
            </p>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              Visuales preparados para clips de maquinaria y transformación. Mientras se incorporan
              los MP4 finales, el sitio muestra secuencias ilustrativas basadas en la planta real.
            </p>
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
