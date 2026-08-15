import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatSpecValue(value?: string | null, fallback = "Consultar"): string {
  if (!value || value.trim().length === 0) return fallback;
  return value;
}
