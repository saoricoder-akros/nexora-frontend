export interface ComparisonProvider {
  id: string
  name: string
  shortName: string
  initials: string
  mobilization: number
  rates: [number, number, number, number, number]
}

export const comparisonProviders = {
  mega: {
    id: "mega",
    name: "Megacromático S.A.",
    shortName: "Megacromático",
    initials: "MA",
    mobilization: 15,
    rates: [43, 55, 70, 90, 108],
  },
  jaqueline: {
    id: "jaqueline",
    name: "Jaqueline Consuelo Jácome Armas",
    shortName: "Jaqueline Jácome",
    initials: "JJ",
    mobilization: 10,
    rates: [38, 52, 68, 86, 104],
  },
  akros: {
    id: "akros",
    name: "Akros Soluciones Tecnológicas",
    shortName: "Akros Soluciones",
    initials: "AS",
    mobilization: 22,
    rates: [48, 60, 74, 88, 105],
  },
  andres: {
    id: "andres",
    name: "Andrés Raúl Rodríguez Gómez",
    shortName: "Andrés Rodríguez",
    initials: "AR",
    mobilization: 0,
    rates: [40, 54, 69, 85, 101],
  },
  nexo: {
    id: "nexo",
    name: "Nexo Tecnología Integral",
    shortName: "Nexo Tecnología",
    initials: "NT",
    mobilization: 18,
    rates: [42, 57, 72, 89, 106],
  },
  austro: {
    id: "austro",
    name: "Servicios Técnicos del Austro",
    shortName: "Técnicos del Austro",
    initials: "TA",
    mobilization: 12,
    rates: [39, 53, 67, 84, 100],
  },
  galapagos: {
    id: "galapagos",
    name: "Soporte Insular Galápagos",
    shortName: "Soporte Insular",
    initials: "SI",
    mobilization: 35,
    rates: [55, 72, 90, 112, 136],
  },
} satisfies Record<string, ComparisonProvider>

export interface CoverageLocation {
  section: string
  province: string
  canton: string
  providers: ComparisonProvider[]
}

export const geographicCoverageData: CoverageLocation[] = [
  { section: "Sección 1", province: "Guayas", canton: "Empalme", providers: [comparisonProviders.mega, comparisonProviders.jaqueline, comparisonProviders.akros] },
  { section: "Sección 1", province: "Guayas", canton: "Guayaquil", providers: [{ ...comparisonProviders.mega, mobilization: 0 }, { ...comparisonProviders.andres, mobilization: 0 }, comparisonProviders.akros] },
  { section: "Sección 1", province: "Guayas", canton: "Daule", providers: [comparisonProviders.mega, comparisonProviders.jaqueline, comparisonProviders.andres] },
  { section: "Sección 1", province: "Guayas", canton: "Durán", providers: [{ ...comparisonProviders.mega, mobilization: 8 }, comparisonProviders.andres, comparisonProviders.akros] },
  { section: "Sección 1", province: "Guayas", canton: "Milagro", providers: [comparisonProviders.jaqueline, comparisonProviders.andres, comparisonProviders.mega] },
  { section: "Sección 1", province: "Guayas", canton: "Naranjal", providers: [{ ...comparisonProviders.andres, mobilization: 0 }, comparisonProviders.mega, comparisonProviders.jaqueline] },
  { section: "Sección 1", province: "El Oro", canton: "Machala", providers: [comparisonProviders.jaqueline, comparisonProviders.nexo, comparisonProviders.akros] },
  { section: "Sección 1", province: "El Oro", canton: "Santa Rosa", providers: [comparisonProviders.jaqueline, comparisonProviders.nexo] },
  { section: "Sección 1", province: "Manabí", canton: "Manta", providers: [comparisonProviders.mega, comparisonProviders.andres, comparisonProviders.nexo] },
  { section: "Sección 1", province: "Manabí", canton: "Portoviejo", providers: [comparisonProviders.andres, comparisonProviders.nexo] },
  { section: "Sección 1", province: "Santa Elena", canton: "Salinas", providers: [comparisonProviders.mega, comparisonProviders.jaqueline, comparisonProviders.andres] },
  { section: "Sección 2", province: "Pichincha", canton: "Quito", providers: [{ ...comparisonProviders.akros, mobilization: 0 }, comparisonProviders.nexo, comparisonProviders.jaqueline] },
  { section: "Sección 2", province: "Pichincha", canton: "Rumiñahui", providers: [comparisonProviders.akros, comparisonProviders.nexo] },
  { section: "Sección 2", province: "Azuay", canton: "Cuenca", providers: [{ ...comparisonProviders.austro, mobilization: 0 }, comparisonProviders.akros, comparisonProviders.nexo] },
  { section: "Sección 2", province: "Loja", canton: "Loja", providers: [comparisonProviders.austro, comparisonProviders.nexo, comparisonProviders.jaqueline] },
  { section: "Sección 3", province: "Zamora Chinchipe", canton: "Zamora", providers: [comparisonProviders.austro, comparisonProviders.nexo] },
  { section: "Sección 3", province: "Sucumbíos", canton: "Lago Agrio", providers: [comparisonProviders.akros, comparisonProviders.nexo, comparisonProviders.andres] },
  { section: "Galápagos", province: "Galápagos", canton: "Santa Cruz", providers: [comparisonProviders.galapagos, { ...comparisonProviders.akros, mobilization: 45 }] },
  { section: "Galápagos", province: "Galápagos", canton: "San Cristóbal", providers: [comparisonProviders.galapagos] },
]

export const comparisonMetrics = [
  { key: "mobilization", label: "Movilización", color: "#F59E0B" },
  { key: "rate0", label: "0–2h", color: "#2563EB" },
  { key: "rate1", label: "2–4h", color: "#0EA5E9" },
  { key: "rate2", label: "4–6h", color: "#8B5CF6" },
  { key: "rate3", label: "6–8h", color: "#14B8A6" },
  { key: "rate4", label: "8–10h", color: "#64748B" },
] as const

export type ComparisonMetricKey = (typeof comparisonMetrics)[number]["key"]

export const comparisonValue = (
  provider: ComparisonProvider,
  key: ComparisonMetricKey,
) => (key === "mobilization" ? provider.mobilization : provider.rates[Number(key.at(-1))])
