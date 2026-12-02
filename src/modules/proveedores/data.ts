import type { IconName } from "../../shared/components/Icon"

// TODO: mover a src/modules/proveedores/services/ cuando exista la API.

export const supplierCoverageZones: Record<number, {
  city: string
  province: string
}[]> = {
  1: [
    { city: "Guayaquil", province: "Guayas" },
    { city: "Milagro", province: "Guayas" },
    { city: "Naranjal", province: "Guayas" },
    { city: "Playas", province: "Guayas" },
    { city: "Daule", province: "Guayas" },
    { city: "Quito", province: "Pichincha" },
    { city: "Cuenca", province: "Azuay" },
  ],
  2: [
    { city: "Guayaquil", province: "Guayas" },
    { city: "Durán", province: "Guayas" },
    { city: "Samborondón", province: "Guayas" },
    { city: "Babahoyo", province: "Los Ríos" },
    { city: "Quevedo", province: "Los Ríos" },
  ],
  3: [
    { city: "Manta", province: "Manabí" },
    { city: "Portoviejo", province: "Manabí" },
    { city: "Chone", province: "Manabí" },
    { city: "Esmeraldas", province: "Esmeraldas" },
    { city: "Atacames", province: "Esmeraldas" },
  ],
  4: [
    { city: "Cuenca", province: "Azuay" },
    { city: "Gualaceo", province: "Azuay" },
    { city: "Azogues", province: "Cañar" },
    { city: "Loja", province: "Loja" },
    { city: "Catamayo", province: "Loja" },
  ],
  5: [
    { city: "Quito", province: "Pichincha" },
    { city: "Cayambe", province: "Pichincha" },
    { city: "Ibarra", province: "Imbabura" },
    { city: "Otavalo", province: "Imbabura" },
    { city: "Tulcán", province: "Carchi" },
  ],
}

export const metrics: {
  label: string
  value: string
  note: string
  trend: string
  icon: IconName
  tone: string
}[] = [
  {
    label: "Total Proveedores",
    value: "128",
    note: "vs. mes anterior",
    trend: "+8.2%",
    icon: "building",
    tone: "blue",
  },
  {
    label: "Técnicos Activos",
    value: "347",
    note: "94% disponibles",
    trend: "+12",
    icon: "users",
    tone: "cyan",
  },
  {
    label: "Equipos en Tránsito",
    value: "42",
    note: "8 llegan hoy",
    trend: "12 rutas",
    icon: "truck",
    tone: "amber",
  },
  {
    label: "Coberturas",
    value: "24",
    note: "provincias activas",
    trend: "100%",
    icon: "layers",
    tone: "violet",
  },
]
