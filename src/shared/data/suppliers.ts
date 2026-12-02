// Datos de proveedores compartidos entre módulos (tabla, tarifas, drawer).
// TODO: reemplazar por llamadas a la API REST (FastAPI) cuando esté disponible.

export const suppliers = [
  {
    id: 1,
    initials: "AS",
    name: "Akros Soluciones Tecnológicas",
    ruc: "1791251237001",
    contact: "Lorena Montalvo",
    email: "lorena@akros.tech",
    phone: "+593 99 526 1840",
    zones: ["Pichincha", "Guayas", "Azuay"],
    status: "Activo",
    presence: "En sitio",
    city: "Quito",
    updated: "Hace 12 min",
  },
  {
    id: 2,
    initials: "MA",
    name: "Megacromático S.A.",
    ruc: "0992844501001",
    contact: "Alex Espinoza",
    email: "alex@megacromatico.ec",
    phone: "+593 98 498 8810",
    zones: ["Guayas", "Los Ríos"],
    status: "Activo",
    presence: "Remoto",
    city: "Guayaquil",
    updated: "Hace 1 h",
  },
  {
    id: 3,
    initials: "ST",
    name: "Servicios Técnicos del Pacífico",
    ruc: "0993198472001",
    contact: "Andrés Rodríguez",
    email: "operaciones@stpacifico.ec",
    phone: "+593 98 720 9046",
    zones: ["Manabí", "Esmeraldas"],
    status: "Activo",
    presence: "En sitio",
    city: "Manta",
    updated: "Ayer",
  },
  {
    id: 4,
    initials: "NT",
    name: "Nexo Tecnología Integral",
    ruc: "0190436628001",
    contact: "Daniela Ruiz",
    email: "daniela@nexoti.ec",
    phone: "+593 96 881 2312",
    zones: ["Azuay", "Loja"],
    status: "Revisión",
    presence: "Remoto",
    city: "Cuenca",
    updated: "12 Oct",
  },
  {
    id: 5,
    initials: "CS",
    name: "Cloud Support Ecuador",
    ruc: "1793150209001",
    contact: "Mateo Salazar",
    email: "mateo@cloudsupport.ec",
    phone: "+593 99 104 8892",
    zones: ["Pichincha", "Imbabura"],
    status: "Activo",
    presence: "En sitio",
    city: "Quito",
    updated: "10 Oct",
  },
]



export const supplierRates: Record<number, {
  range: string
  cost: number
  response: string
}[]> = {
  1: [
    { range: "0–2 horas", cost: 25, response: "Prioridad crítica" },
    { range: "2–4 horas", cost: 50, response: "Prioridad alta" },
    { range: "4–6 horas", cost: 75, response: "Prioridad media" },
    { range: "6–8 horas", cost: 90, response: "Atención programada" },
    { range: "8–10 horas", cost: 110, response: "Atención extendida" },
  ],
  2: [
    { range: "0–2 horas", cost: 30, response: "Prioridad crítica" },
    { range: "2–4 horas", cost: 55, response: "Prioridad alta" },
    { range: "4–6 horas", cost: 80, response: "Prioridad media" },
    { range: "6–8 horas", cost: 95, response: "Atención programada" },
    { range: "8–10 horas", cost: 120, response: "Atención extendida" },
  ],
  3: [
    { range: "0–2 horas", cost: 28, response: "Prioridad crítica" },
    { range: "2–4 horas", cost: 48, response: "Prioridad alta" },
    { range: "4–6 horas", cost: 72, response: "Prioridad media" },
    { range: "6–8 horas", cost: 88, response: "Atención programada" },
    { range: "8–10 horas", cost: 105, response: "Atención extendida" },
  ],
  4: [
    { range: "0–2 horas", cost: 32, response: "Prioridad crítica" },
    { range: "2–4 horas", cost: 58, response: "Prioridad alta" },
    { range: "4–6 horas", cost: 84, response: "Prioridad media" },
    { range: "6–8 horas", cost: 100, response: "Atención programada" },
    { range: "8–10 horas", cost: 125, response: "Atención extendida" },
  ],
  5: [
    { range: "0–2 horas", cost: 27, response: "Prioridad crítica" },
    { range: "2–4 horas", cost: 52, response: "Prioridad alta" },
    { range: "4–6 horas", cost: 78, response: "Prioridad media" },
    { range: "6–8 horas", cost: 92, response: "Atención programada" },
    { range: "8–10 horas", cost: 115, response: "Atención extendida" },
  ],
}

export const mobilizationCosts: Record<number, number> = {
  1: 5,
  2: 8,
  3: 12,
  4: 10,
  5: 7,
}
