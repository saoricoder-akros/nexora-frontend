export type CategoryKey = "n1" | "preventivos"

export interface RateTier {
  id: string
  label: string
  shortLabel: string
  price: number
  priority: string
  isHalfDay?: boolean
}

export interface CantonRate {
  canton: string
  mobilization: number
}

export interface ProvinceCoverage {
  province: string
  /** Precios de los 7 rangos horarios (sin medio día). */
  hourlyPrices: [number, number, number, number, number, number, number]
  /** Tarifa plana de medio día (4h). */
  halfDayPrice: number
  cantons: CantonRate[]
}

export interface ServiceProvider {
  id: number
  initials: string
  name: string
  ruc: string
  baseCity: string
  coverage: Record<CategoryKey, ProvinceCoverage[]>
}

export const CATEGORY_LABELS: Record<CategoryKey, string> = {
  n1: "Técnicos N1 (Cómputo, Redes, POS)",
  preventivos: "Mantenimientos Preventivos",
}

export const HOURLY_RANGE_LABELS = [
  "0–2 horas",
  "2–4 horas",
  "4–6 horas",
  "6–8 horas",
  "8–10 horas",
  "10–12 horas",
  "> 12 horas",
] as const

export const PRIORITY_LABELS = [
  "Prioridad crítica",
  "Prioridad alta",
  "Prioridad media",
  "Atención programada",
  "Atención extendida",
  "Servicio extendido",
  "Sobredemanda",
] as const
