import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const EMPTY_SPEC_MARKERS = new Set([
  "",
  "a confirmar",
  "consultar",
  "pendiente",
  "—",
  "-",
  "n/a",
  "na",
]);

export function hasSpecValue(value?: string | null): boolean {
  if (value == null) return false;
  const normalized = value.trim().toLowerCase();
  return normalized.length > 0 && !EMPTY_SPEC_MARKERS.has(normalized);
}

export function formatSpecValue(value?: string | null, fallback = "Consultar"): string {
  if (!hasSpecValue(value)) return fallback;
  return value!.trim();
}
