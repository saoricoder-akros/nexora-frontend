export const serviceCategories = [
  "Técnicos N1 (Cómputo, Redes, POS)",
  "Mantenimientos Preventivos",
] as const

export type ServiceCategory = (typeof serviceCategories)[number]

export const tariffRanges = [
  "Hasta 2 horas",
  "Entre 2 a 4 horas",
  "Entre 4 a 6 horas",
  "Entre 6 a 8 horas",
  "8 a 10 horas",
  "Medio día de trabajo (4 horas)",
] as const

export type TariffRange = (typeof tariffRanges)[number]

export interface Canton {
  id: string
  name: string
  mobilization: number
}

export interface Province {
  id: string
  name: string
  tariffs: Record<ServiceCategory, number[]>
  cantons: Canton[]
}

export interface Provider {
  id: string
  name: string
  ruc: string
  provinces: Province[]
}

export const providers: Provider[] = [
  {
    id: "cuenca-ramirez",
    name: "Cuenca Ramírez Luis Vicente",
    ruc: "1102955125001",
    provinces: [
      {
        id: "loja",
        name: "Loja",
        tariffs: {
          "Técnicos N1 (Cómputo, Redes, POS)": [25, 42, 58, 72, 88, 65],
          "Mantenimientos Preventivos": [30, 48, 66, 82, 98, 72],
        },
        cantons: [
          { id: "loja", name: "Loja", mobilization: 0 },
          { id: "catamayo", name: "Catamayo", mobilization: 15 },
          { id: "calvas", name: "Calvas", mobilization: 35 },
          { id: "espindola", name: "Espíndola", mobilization: 45 },
        ],
      },
      {
        id: "zamora-chinchipe",
        name: "Zamora Chinchipe",
        tariffs: {
          "Técnicos N1 (Cómputo, Redes, POS)": [32, 50, 68, 84, 100, 76],
          "Mantenimientos Preventivos": [38, 57, 76, 94, 112, 84],
        },
        cantons: [
          { id: "zamora", name: "Zamora", mobilization: 0 },
          { id: "yantzaza", name: "Yantzaza", mobilization: 25 },
          { id: "el-pangui", name: "El Pangui", mobilization: 35 },
          { id: "chinchipe", name: "Chinchipe", mobilization: 50 },
        ],
      },
    ],
  },
  {
    id: "akros",
    name: "Akros Soluciones Tecnológicas",
    ruc: "1791251237001",
    provinces: [
      {
        id: "pichincha",
        name: "Pichincha",
        tariffs: {
          "Técnicos N1 (Cómputo, Redes, POS)": [28, 45, 62, 78, 94, 68],
          "Mantenimientos Preventivos": [34, 52, 72, 90, 108, 78],
        },
        cantons: [
          { id: "quito", name: "Quito", mobilization: 0 },
          { id: "cayambe", name: "Cayambe", mobilization: 30 },
          { id: "ruminahui", name: "Rumiñahui", mobilization: 15 },
        ],
      },
      {
        id: "guayas",
        name: "Guayas",
        tariffs: {
          "Técnicos N1 (Cómputo, Redes, POS)": [30, 48, 65, 82, 98, 72],
          "Mantenimientos Preventivos": [36, 55, 74, 92, 110, 82],
        },
        cantons: [
          { id: "guayaquil", name: "Guayaquil", mobilization: 0 },
          { id: "daule", name: "Daule", mobilization: 20 },
          { id: "milagro", name: "Milagro", mobilization: 30 },
          { id: "duran", name: "Durán", mobilization: 15 },
        ],
      },
    ],
  },
]
