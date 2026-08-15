import Image from "next/image";
import { cn } from "@/lib/utils";

export function RecyclingMark({
  className,
  showCaption = true,
  size = 56,
}: {
  className?: string;
  showCaption?: boolean;
  size?: number;
}) {
  return (
    <figure className={cn("inline-flex items-center gap-3", className)}>
      <Image
        src="/images/brand/logo-reciclado-argentina.png"
        alt="Símbolo de reciclado"
        width={size}
        height={size}
        className="object-contain"
      />
      {showCaption ? (
        <figcaption className="text-[0.65rem] font-bold uppercase leading-tight tracking-[0.16em] text-gold-soft">
          Material
          <span className="block text-white/80">reciclado</span>
          <span className="block text-white/55">Argentina</span>
        </figcaption>
      ) : null}
    </figure>
  );
}

export function RecyclingMarkLight({
  className,
  size = 48,
}: {
  className?: string;
  size?: number;
}) {
  return (
    <figure className={cn("inline-flex items-center gap-3", className)}>
      <Image
        src="/images/brand/logo-reciclado-argentina.png"
        alt="Símbolo de reciclado Argentina"
        width={size}
        height={size}
        className="object-contain"
      />
      <figcaption className="text-[0.65rem] font-bold uppercase leading-tight tracking-[0.16em] text-petrol">
        Material reciclado
        <span className="block text-muted">Argentina</span>
      </figcaption>
    </figure>
  );
}
