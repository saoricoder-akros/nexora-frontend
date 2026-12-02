import {
  HOURLY_RANGE_LABELS,
  PRIORITY_LABELS,
  type CantonRate,
  type CategoryKey,
  type ProvinceCoverage,
  type RateTier,
  type ServiceProvider,
} from "./types"

/** Construye los 8 tiers de tarifa: 7 rangos horarios + medio día plano. */
export function buildTiers(
  hourlyPrices: ProvinceCoverage["hourlyPrices"],
  halfDayPrice: number,
): RateTier[] {
  const hourly: RateTier[] = hourlyPrices.map((price, i) => ({
    id: `h${i}`,
    label: HOURLY_RANGE_LABELS[i],
    shortLabel: HOURLY_RANGE_LABELS[i],
    price,
    priority: PRIORITY_LABELS[i] ?? "Estándar",
  }))
  return [
    ...hourly,
    {
      id: "halfday",
      label: "Medio día (4h)",
      shortLabel: "Medio día · Jornada parcial",
      price: halfDayPrice,
      priority: "Jornada parcial",
      isHalfDay: true,
    },
  ]
}

function province(
  name: string,
  hourlyPrices: ProvinceCoverage["hourlyPrices"],
  halfDayPrice: number,
  cantons: CantonRate[],
): ProvinceCoverage {
  return { province: name, hourlyPrices, halfDayPrice, cantons }
}

const providers: ServiceProvider[] = [
  {
    id: 1,
    initials: "CR",
    name: "Cuenca Ramírez Luis Vicente",
    ruc: "RUC 1102955125001",
    baseCity: "Loja",
    coverage: {
      n1: [
        province(
          "Loja",
          [38, 52, 66, 80, 96, 112, 128],
          175,
          [
            { canton: "Loja", mobilization: 0 },
            { canton: "Catamayo", mobilization: 15 },
            { canton: "Calvas", mobilization: 25 },
            { canton: "Espíndola", mobilization: 30 },
            { canton: "Gonzanamá", mobilization: 20 },
            { canton: "Pindal", mobilization: 35 },
            { canton: "Saraguro", mobilization: 18 },
            { canton: "Quilanga", mobilization: 22 },
            { canton: "Macará", mobilization: 28 },
          ],
        ),
        province(
          "Zamora Chinchipe",
          [42, 58, 74, 90, 108, 124, 140],
          195,
          [
            { canton: "Zamora", mobilization: 0 },
            { canton: "Yantzaza", mobilization: 35 },
            { canton: "Paquisha", mobilization: 45 },
            { canton: "Centenario", mobilization: 50 },
            { canton: "El Pangui", mobilization: 40 },
            { canton: "Yacuambi", mobilization: 38 },
            { canton: "Verdun", mobilization: 48 },
          ],
        ),
      ],
      preventivos: [
        province(
          "Loja",
          [30, 42, 54, 66, 80, 94, 108],
          140,
          [
            { canton: "Loja", mobilization: 0 },
            { canton: "Catamayo", mobilization: 12 },
            { canton: "Calvas", mobilization: 20 },
            { canton: "Espíndola", mobilization: 25 },
            { canton: "Gonzanamá", mobilization: 16 },
            { canton: "Pindal", mobilization: 28 },
            { canton: "Saraguro", mobilization: 15 },
            { canton: "Quilanga", mobilization: 18 },
            { canton: "Macará", mobilization: 22 },
          ],
        ),
        province(
          "Zamora Chinchipe",
          [34, 48, 62, 76, 92, 108, 124],
          160,
          [
            { canton: "Zamora", mobilization: 0 },
            { canton: "Yantzaza", mobilization: 28 },
            { canton: "Paquisha", mobilization: 38 },
            { canton: "Centenario", mobilization: 42 },
            { canton: "El Pangui", mobilization: 32 },
            { canton: "Yacuambi", mobilization: 30 },
            { canton: "Verdun", mobilization: 40 },
          ],
        ),
      ],
    },
  },
  {
    id: 2,
    initials: "AS",
    name: "Akros Soluciones Tecnológicas",
    ruc: "RUC 1791251237001",
    baseCity: "Quito",
    coverage: {
      n1: [
        province(
          "Pichincha",
          [45, 62, 78, 95, 115, 132, 150],
          210,
          [
            { canton: "Quito", mobilization: 0 },
            { canton: "Rumiñahui", mobilization: 5 },
            { canton: "Mejía", mobilization: 18 },
            { canton: "Cayambe", mobilization: 20 },
            { canton: "Pedro Vicente Maldonado", mobilization: 30 },
            { canton: "Machachi", mobilization: 22 },
          ],
        ),
        province(
          "Guayas",
          [40, 55, 70, 85, 102, 118, 134],
          185,
          [
            { canton: "Guayaquil", mobilization: 0 },
            { canton: "Durán", mobilization: 10 },
            { canton: "Samborondón", mobilization: 15 },
            { canton: "Daule", mobilization: 20 },
            { canton: "Playas", mobilization: 35 },
            { canton: "Naranjal", mobilization: 40 },
          ],
        ),
      ],
      preventivos: [
        province(
          "Pichincha",
          [36, 50, 64, 78, 95, 110, 125],
          170,
          [
            { canton: "Quito", mobilization: 0 },
            { canton: "Rumiñahui", mobilization: 4 },
            { canton: "Mejía", mobilization: 14 },
            { canton: "Cayambe", mobilization: 16 },
            { canton: "Pedro Vicente Maldonado", mobilization: 24 },
            { canton: "Machachi", mobilization: 18 },
          ],
        ),
        province(
          "Guayas",
          [32, 44, 56, 68, 82, 96, 110],
          150,
          [
            { canton: "Guayaquil", mobilization: 0 },
            { canton: "Durán", mobilization: 8 },
            { canton: "Samborondón", mobilization: 12 },
            { canton: "Daule", mobilization: 16 },
            { canton: "Playas", mobilization: 28 },
            { canton: "Naranjal", mobilization: 32 },
          ],
        ),
      ],
    },
  },
  {
    id: 3,
    initials: "MS",
    name: "Megacromático S.A.",
    ruc: "RUC 0992844501001",
    baseCity: "Cuenca",
    coverage: {
      n1: [
        province(
          "Azuay",
          [36, 50, 64, 78, 94, 110, 126],
          170,
          [
            { canton: "Cuenca", mobilization: 0 },
            { canton: "Gualaceo", mobilization: 15 },
            { canton: "Chordeleg", mobilization: 18 },
            { canton: "San Fernando", mobilization: 25 },
            { canton: "Nabón", mobilization: 30 },
            { canton: "Paute", mobilization: 28 },
          ],
        ),
        province(
          "Cañar",
          [34, 48, 62, 76, 92, 108, 124],
          165,
          [
            { canton: "Azogues", mobilization: 0 },
            { canton: "Cañar", mobilization: 12 },
            { canton: "Biblián", mobilization: 20 },
            { canton: "La Troncal", mobilization: 28 },
            { canton: "Déleg", mobilization: 22 },
          ],
        ),
      ],
      preventivos: [
        province(
          "Azuay",
          [28, 40, 52, 64, 78, 92, 106],
          140,
          [
            { canton: "Cuenca", mobilization: 0 },
            { canton: "Gualaceo", mobilization: 12 },
            { canton: "Chordeleg", mobilization: 15 },
            { canton: "San Fernando", mobilization: 20 },
            { canton: "Nabón", mobilization: 24 },
            { canton: "Paute", mobilization: 22 },
          ],
        ),
        province(
          "Cañar",
          [26, 38, 50, 62, 76, 90, 104],
          135,
          [
            { canton: "Azogues", mobilization: 0 },
            { canton: "Cañar", mobilization: 10 },
            { canton: "Biblián", mobilization: 16 },
            { canton: "La Troncal", mobilization: 22 },
            { canton: "Déleg", mobilization: 18 },
          ],
        ),
      ],
    },
  },
]

export const tarifarioProviders = providers

export function getProviderCoverage(
  providerId: number,
  category: CategoryKey,
): ProvinceCoverage[] {
  return (
    providers.find((p) => p.id === providerId)?.coverage[category] ?? []
  )
}
