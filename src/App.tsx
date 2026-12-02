import { useMemo, useState, type ReactNode } from "react"
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Pie,
  PieChart,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts"

type IconName = "building" | "users" | "map" | "dollar" | "store" | "box" | "search" | "bell" | "plus" | "chevron" | "check" | "truck" | "layers" | "logout" | "whatsapp" | "phone" | "mail" | "note" | "more" | "copy" | "download" | "eye" | "upload" | "file" | "cards" | "table" | "external" | "barHorizontal" | "barStack" | "donut"

const iconPaths: Record<IconName, ReactNode> = {
  building: (
    <>
      <path d="M3 21h18" />
      <path d="M6 21V7l6-4 6 4v14" />
      <path d="M9 10h.01M15 10h.01M9 14h.01M15 14h.01M10 21v-3h4v3" />
    </>
  ),
  users: (
    <>
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
    </>
  ),
  map: (
    <>
      <path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3Z" />
      <path d="M9 3v15M15 6v15" />
    </>
  ),
  dollar: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8M12 6v12" />
    </>
  ),
  store: (
    <>
      <path d="M3 9l2-5h14l2 5" />
      <path d="M5 13v8h14v-8M9 21v-6h6v6" />
      <path d="M3 9a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0" />
    </>
  ),
  box: (
    <>
      <path d="m21 8-9 5-9-5 9-5Z" />
      <path d="m3 8 9 5 9-5v8l-9 5-9-5Z" />
      <path d="M12 13v8" />
    </>
  ),
  search: (
    <>
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-4-4" />
    </>
  ),
  bell: (
    <>
      <path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4" />
    </>
  ),
  plus: (
    <>
      <path d="M12 5v14M5 12h14" />
    </>
  ),
  chevron: <path d="m9 18 6-6-6-6" />,
  check: <path d="m5 12 4 4L19 6" />,
  truck: (
    <>
      <path d="M3 6h11v10H3zM14 10h4l3 3v3h-7z" />
      <circle cx="7" cy="18" r="2" />
      <circle cx="18" cy="18" r="2" />
    </>
  ),
  layers: (
    <>
      <path d="m12 2 9 5-9 5-9-5Z" />
      <path d="m3 12 9 5 9-5M3 17l9 5 9-5" />
    </>
  ),
  logout: (
    <>
      <path d="M10 17l5-5-5-5M15 12H3" />
      <path d="M14 3h7v18h-7" />
    </>
  ),
  whatsapp: (
    <>
      <path d="M21 11.5a8.5 8.5 0 0 1-12.6 7.45L3 21l2.05-5.4A8.5 8.5 0 1 1 21 11.5Z" />
      <path d="M8.2 7.8c.6 4 3.9 7.1 7.8 7.9" />
    </>
  ),
  phone: (
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.2 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.9.33 1.78.62 2.63a2 2 0 0 1-.45 2.11L8 9.73a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.85.3 1.73.5 2.63.62A2 2 0 0 1 22 16.92Z" />
  ),
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </>
  ),
  note: (
    <>
      <path d="M4 3h16v18H4z" />
      <path d="M8 8h8M8 12h8M8 16h5" />
    </>
  ),
  more: (
    <>
      <circle cx="5" cy="12" r="1" />
      <circle cx="12" cy="12" r="1" />
      <circle cx="19" cy="12" r="1" />
    </>
  ),
  copy: (
    <>
      <rect x="9" y="9" width="11" height="11" rx="2" />
      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
    </>
  ),
  download: (
    <>
      <path d="M12 3v12M7 10l5 5 5-5" />
      <path d="M5 21h14" />
    </>
  ),
  eye: (
    <>
      <path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12Z" />
      <circle cx="12" cy="12" r="2.5" />
    </>
  ),
  upload: (
    <>
      <path d="M12 16V4M7 9l5-5 5 5" />
      <path d="M4 15v5h16v-5" />
    </>
  ),
  file: (
    <>
      <path d="M6 2h8l4 4v16H6z" />
      <path d="M14 2v5h5M9 13h6M9 17h6" />
    </>
  ),
  cards: (
    <>
      <rect x="3" y="4" width="8" height="7" rx="1" />
      <rect x="13" y="4" width="8" height="7" rx="1" />
      <rect x="3" y="13" width="8" height="7" rx="1" />
      <rect x="13" y="13" width="8" height="7" rx="1" />
    </>
  ),
  table: (
    <>
      <rect x="3" y="4" width="18" height="16" rx="1" />
      <path d="M3 9h18M3 14h18M9 4v16" />
    </>
  ),
  external: (
    <>
      <path d="M14 3h7v7M10 14 21 3" />
      <path d="M21 14v5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5" />
    </>
  ),
  barHorizontal: (
    <>
      <path d="M4 5v14M4 19h17" />
      <path d="M7 8h10M7 12h14M7 16h7" />
    </>
  ),
  barStack: (
    <>
      <path d="M4 5v14M4 19h17" />
      <path d="M7 8h5M12 8h6M7 12h8M15 12h6M7 16h4M11 16h5" />
    </>
  ),
  donut: (
    <>
      <path d="M12 3a9 9 0 1 1-9 9" />
      <path d="M3 8a5 5 0 0 1 5-5" />
      <circle cx="12" cy="12" r="4" />
    </>
  ),
}

function Icon({ name, size = 18 }: { name: IconName; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {iconPaths[name]}
    </svg>
  )
}

function Button({
  children,
  variant = "primary",
  onClick,
  ariaLabel,
}: {
  children: ReactNode
  variant?: "primary" | "secondary" | "ghost" | "icon"
  onClick?: () => void
  ariaLabel?: string
}) {
  return (
    <button
      type="button"
      className={`button button-${variant}`}
      onClick={onClick}
      aria-label={ariaLabel}
    >
      {children}
    </button>
  )
}

function TextField({
  value,
  onChange,
  placeholder,
  compact = false,
}: {
  value: string
  onChange: (value: string) => void
  placeholder: string
  compact?: boolean
}) {
  return (
    <label className={`text-field ${compact ? "text-field-compact" : ""}`}>
      <Icon name="search" size={17} />
      <input
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
      />
    </label>
  )
}

function SelectField({
  value,
  onChange,
  options,
}: {
  value: string
  onChange: (value: string) => void
  options: string[]
}) {
  return (
    <label className="select-field">
      <select value={value} onChange={(event) => onChange(event.target.value)}>
        {options.map((option) => (
          <option key={option}>{option}</option>
        ))}
      </select>
      <span className="select-chevron">
        <Icon name="chevron" size={15} />
      </span>
    </label>
  )
}

type ViewName = "Proveedores" | "Técnicos & Remotos" | "Zonas de Cobertura" | "Tarifas" | "Agencias" | "Inventario de Equipos"

const navItems: { label: ViewName; icon: IconName }[] = [
  { label: "Proveedores", icon: "building" },
  { label: "Técnicos & Remotos", icon: "users" },
  { label: "Zonas de Cobertura", icon: "map" },
  { label: "Tarifas", icon: "dollar" },
  { label: "Agencias", icon: "store" },
  { label: "Inventario de Equipos", icon: "box" },
]

const suppliers = [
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

const supplierCoverageZones: Record<number, {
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

const agencyClients = [
  { name: "Todas las Agencias", count: 420, op: "" },
  { name: "Banco Pichincha", count: 286, op: "20353" },
  {
    name: "Banco General Rumiñahui",
    count: 54,
    op: "20929-17406",
  },
  { name: "Diners Club", count: 46, op: "17751" },
  { name: "Banco de Loja", count: 34, op: "21127" },
]

const agencies = [
  {
    id: 1,
    name: "24 DE MAYO",
    bank: "Banco Pichincha",
    bankShort: "BP",
    op: "20353",
    address: "Calle García Moreno SN y Av. 24 de Mayo",
    reference: "Frente al Bulevar, edificio esquinero",
    region: "Región Norte",
    province: "Pichincha",
    canton: "Quito",
    type: "Soporte Comercial",
    coverage: "Dentro de Cobertura",
  },
  {
    id: 2,
    name: "AGENCIA CUMBAYÁ",
    bank: "Banco Pichincha",
    bankShort: "BP",
    op: "20353",
    address: "Av. Interoceánica y Chimborazo, C.C. Paseo San Francisco",
    reference: "Planta baja, acceso occidental",
    region: "Región Norte",
    province: "Pichincha",
    canton: "Quito",
    type: "Soporte Comercial",
    coverage: "Dentro de Cobertura",
  },
  {
    id: 3,
    name: "CENTRO GUAYAQUIL",
    bank: "Banco Pichincha",
    bankShort: "BP",
    op: "20353",
    address: "P. Icaza 200 y Pichincha",
    reference: "Junto a la Plaza de la Administración",
    region: "Costa",
    province: "Guayas",
    canton: "Guayaquil",
    type: "Agencia Principal",
    coverage: "Dentro de Cobertura",
  },
  {
    id: 4,
    name: "SAN CRISTÓBAL",
    bank: "Banco Pichincha",
    bankShort: "BP",
    op: "20353",
    address: "Av. Quito y Alsacio Northia",
    reference: "A dos cuadras del malecón",
    region: "Costa",
    province: "Galápagos",
    canton: "San Cristóbal",
    type: "Punto de Atención",
    coverage: "Fuera de Cobertura",
  },
  {
    id: 5,
    name: "MATRIZ QUITO",
    bank: "Banco General Rumiñahui",
    bankShort: "BGR",
    op: "20929-17406",
    address: "Av. República E7-12 y Pradera",
    reference: "Edificio BGR, recepción principal",
    region: "Región Norte",
    province: "Pichincha",
    canton: "Quito",
    type: "Agencia Principal",
    coverage: "Dentro de Cobertura",
  },
  {
    id: 6,
    name: "DINERS CLUB MANTA",
    bank: "Diners Club",
    bankShort: "DC",
    op: "17751",
    address: "Av. Flavio Reyes y Calle 29",
    reference: "Diagonal al Mall del Pacífico",
    region: "Costa",
    province: "Manabí",
    canton: "Manta",
    type: "Soporte Comercial",
    coverage: "Dentro de Cobertura",
  },
  {
    id: 7,
    name: "AGENCIA LOJA CENTRO",
    bank: "Banco de Loja",
    bankShort: "BL",
    op: "21127",
    address: "Bolívar 158-27 y Rocafuerte",
    reference: "Edificio matriz, centro histórico",
    region: "Región Sur",
    province: "Loja",
    canton: "Loja",
    type: "Agencia Principal",
    coverage: "Dentro de Cobertura",
  },
  {
    id: 8,
    name: "VENTANILLA LAGO AGRIO",
    bank: "Banco Pichincha",
    bankShort: "BP",
    op: "20353",
    address: "Av. Quito y Vicente Narváez",
    reference: "Frente al parque central",
    region: "Región Norte",
    province: "Sucumbíos",
    canton: "Lago Agrio",
    type: "Punto de Atención",
    coverage: "Fuera de Cobertura",
  },
]

const technicians = [
  {
    id: 1,
    initials: "AE",
    name: "Alex Mauricio Espinoza Camuez",
    ci: "1719363697",
    specialty: "Infraestructura & soporte de campo",
    mode: "Campo",
    hierarchy: "Principal",
    allocationClass: "Primario",
    permitStatus: "Apto BP",
    phone: "+593 98 498 8810",
    email: "alex.espinoza@megacromatico.ec",
    contractor: "TERCERO - MEGACROMATICO",
    contractorName: "Megacromático S.A.",
    contractorType: "Terceros / Megacromático",
    coordinator: "Roberto Sevilla",
    city: "Quito / Pichincha",
    province: "Pichincha",
    coverage: "Pichincha, Imbabura, Santo Domingo",
    note: "Herramientas: Cuenta con kit completo de herramientas",
  },
  {
    id: 2,
    initials: "AS",
    name: "Andrés Fernando Sevilla Noboa",
    ci: "1850075472",
    specialty: "Hardware y periféricos",
    mode: "Campo",
    hierarchy: "Solo Apoyo",
    allocationClass: "Último Recurso",
    permitStatus: "Apto BP",
    phone: "+593 97 889 0800",
    email: "andres.sevilla@megacromatico.ec",
    contractor: "TERCERO - MEGACROMATICO",
    contractorName: "Megacromático S.A.",
    contractorType: "Terceros / Megacromático",
    coordinator: "Roberto Sevilla",
    city: "Latacunga / Cotopaxi",
    province: "Cotopaxi",
    coverage: "Cotopaxi, Pichincha",
    note: "Nota: Puede dar soporte con supervisión de Roberto Sevilla",
  },
  {
    id: 3,
    initials: "AR",
    name: "Andrés Raúl Rodríguez",
    ci: "0928456731",
    specialty: "Soporte de aplicaciones",
    mode: "Campo",
    hierarchy: "Principal",
    allocationClass: "Primario",
    permitStatus: "Apto BP",
    phone: "+593 98 720 9046",
    email: "andres.rodriguez@akros.ec",
    contractor: "AKROS PROPIO",
    contractorName: "Akros Soluciones Tecnológicas",
    contractorType: "Akros Propio",
    coordinator: "Lorena Montalvo",
    city: "Guayaquil / Guayas",
    province: "Guayas",
    coverage: "Guayas, Los Ríos, El Oro",
    note: "Herramientas: Kit de diagnóstico y certificador de red",
  },
  {
    id: 4,
    initials: "AF",
    name: "Angelo David Fuentes",
    ci: "2100478812",
    specialty: "Cajeros y dispositivos",
    mode: "Campo",
    hierarchy: "Solo Apoyo",
    allocationClass: "Último Recurso",
    permitStatus: "Sin Permiso BP",
    phone: "+593 98 498 8810",
    email: "angelo.fuentes@megacromatico.ec",
    contractor: "TERCERO - MEGACROMATICO",
    contractorName: "Megacromático S.A.",
    contractorType: "Terceros / Megacromático",
    coordinator: "Carlos Calderón",
    city: "Lago Agrio / Sucumbíos",
    province: "Sucumbíos",
    coverage: "Sucumbíos, Orellana, Napo",
    note: "Nota: Requiere coordinación previa para traslados interprovinciales",
  },
  {
    id: 5,
    initials: "AJ",
    name: "Angie Jesleny Ortiz Trujillo",
    ci: "2000098451",
    specialty: "Soporte POS & comunicaciones",
    mode: "Campo",
    hierarchy: "Principal",
    allocationClass: "Primario",
    permitStatus: "Sin Permiso BP",
    phone: "+593 99 966 9651",
    email: "angie.ortiz@akros.ec",
    contractor: "AKROS PROPIO",
    contractorName: "Akros Soluciones Tecnológicas",
    contractorType: "Akros Propio",
    coordinator: "Lorena Montalvo",
    city: "Puerto Ayora / Galápagos",
    province: "Galápagos",
    coverage: "Santa Cruz, San Cristóbal, Isabela",
    note: "Herramientas: Kit completo y stock de repuestos críticos",
  },
  {
    id: 6,
    initials: "AM",
    name: "Ale Morocho",
    ci: "1718426530",
    specialty: "Networking & Routing",
    mode: "Remoto",
    hierarchy: "Principal",
    allocationClass: "Primario",
    permitStatus: "Apto BP",
    phone: "+593 99 612 4580",
    email: "ale.morocho@teuno.com",
    contractor: "TEUNO",
    contractorName: "Teuno Networking",
    contractorType: "Teuno",
    coordinator: "Diana Diaz",
    city: "Quito / Pichincha",
    province: "Pichincha",
    coverage: "Mesa nacional · Nivel 2",
    note: "Especialidad: Routing BGP, switching y enlaces WAN",
  },
  {
    id: 7,
    initials: "AL",
    name: "Alexis Lascano",
    ci: "1720034681",
    specialty: "Networking & Routing",
    mode: "Remoto",
    hierarchy: "Principal",
    allocationClass: "Primario",
    permitStatus: "Apto BP",
    phone: "+593 98 413 7620",
    email: "alexis.lascano@teuno.com",
    contractor: "TEUNO",
    contractorName: "Teuno Networking",
    contractorType: "Teuno",
    coordinator: "Diana Diaz",
    city: "Quito / Pichincha",
    province: "Pichincha",
    coverage: "Mesa nacional · Nivel 2",
    note: "Especialidad: Firewalls, VPN y troubleshooting avanzado",
  },
  {
    id: 8,
    initials: "AC",
    name: "Alvaro Chisaguano",
    ci: "1719547203",
    specialty: "Networking & Routing",
    mode: "Remoto",
    hierarchy: "Solo Apoyo",
    allocationClass: "Último Recurso",
    permitStatus: "Apto BP",
    phone: "+593 96 785 2140",
    email: "alvaro.chisaguano@teuno.com",
    contractor: "TEUNO",
    contractorName: "Teuno Networking",
    contractorType: "Teuno",
    coordinator: "Diana Diaz",
    city: "Quito / Pichincha",
    province: "Pichincha",
    coverage: "Mesa nacional · Nivel 1",
    note: "Especialidad: Monitoreo, diagnóstico y escalamiento de red",
  },
]

const supplierRates: Record<number, {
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

const mobilizationCosts: Record<number, number> = {
  1: 5,
  2: 8,
  3: 12,
  4: 10,
  5: 7,
}

const metrics: {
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

const coverageZoneData = [
  {
    zone: "Zona Norte",
    technicians: ["Andrés Sevilla", "María José Paz"],
    baseRate: 78,
    surcharge: 12,
    totalRate: 90,
    billed: 12600,
    margin: 38,
    visits: 140,
    status: "Margen óptimo",
    tone: "good",
    color: "#2563EB",
  },
  {
    zone: "Zona Centro",
    technicians: ["María José Paz", "Diego Mena"],
    baseRate: 76,
    surcharge: 7,
    totalRate: 83,
    billed: 14940,
    margin: 42,
    visits: 180,
    status: "Margen óptimo",
    tone: "good",
    color: "#0EA5E9",
  },
  {
    zone: "Zona Sur",
    technicians: ["Carlos Cedeño", "Diego Torres"],
    baseRate: 82,
    surcharge: 24,
    totalRate: 106,
    billed: 11660,
    margin: 26,
    visits: 110,
    status: "Margen controlado",
    tone: "medium",
    color: "#14B8A6",
  },
  {
    zone: "Valles",
    technicians: ["Andrés Sevilla", "Paola Ruiz"],
    baseRate: 80,
    surcharge: 18,
    totalRate: 98,
    billed: 12740,
    margin: 31,
    visits: 130,
    status: "Margen saludable",
    tone: "good",
    color: "#8B5CF6",
  },
  {
    zone: "Periferia",
    technicians: ["Carlos Cedeño", "Paola Ruiz"],
    baseRate: 84,
    surcharge: 35,
    totalRate: 119,
    billed: 9520,
    margin: 18,
    visits: 80,
    status: "Alto costo de traslado",
    tone: "risk",
    color: "#F59E0B",
  },
  {
    zone: "Costa Rural",
    technicians: ["Carlos Cedeño"],
    baseRate: 86,
    surcharge: 42,
    totalRate: 128,
    billed: 7680,
    margin: 14,
    visits: 60,
    status: "Alto costo de traslado",
    tone: "risk",
    color: "#EF4444",
  },
  {
    zone: "Austro Urbano",
    technicians: ["Diego Torres"],
    baseRate: 79,
    surcharge: 16,
    totalRate: 95,
    billed: 8550,
    margin: 34,
    visits: 90,
    status: "Margen saludable",
    tone: "good",
    color: "#06B6D4",
  },
]

const principalCoverageZones = coverageZoneData.slice(0, 5).map((item) => item.zone)
const coverageTechnicians = Array.from(
  new Set(coverageZoneData.flatMap((item) => item.technicians)),
).sort()

function CoverageTooltip({
  active,
  payload,
}: {
  active?: boolean
  payload?: Array<{ payload?: (typeof coverageZoneData)[number] }>
}) {
  const zone = payload?.[0]?.payload
  if (!active || !zone) return null

  return (
    <div className="coverage-tooltip">
      <div className="coverage-tooltip-head">
        <span className="coverage-tooltip-dot" style={{ background: zone.color }} />
        <strong>{zone.zone}</strong>
        <span className={`coverage-health coverage-health-${zone.tone}`}>
          {zone.status}
        </span>
      </div>
      <div className="coverage-tooltip-techs">
        <Icon name="users" size={13} />
        {zone.technicians.join(" · ")}
      </div>
      <div className="coverage-tooltip-grid">
        <span>Tarifa base<strong>${zone.baseRate}</strong></span>
        <span>Recargo zona<strong>${zone.surcharge}</strong></span>
        <span>Total por visita<strong>${zone.totalRate}</strong></span>
        <span>Total facturado<strong>${zone.billed.toLocaleString("en-US")}</strong></span>
      </div>
      <div className="coverage-tooltip-margin">
        <span>Rentabilidad estimada</span>
        <strong>{zone.margin}%</strong>
      </div>
    </div>
  )
}

function Badge({
  children,
  tone = "green",
}: {
  children: ReactNode
  tone?: "green" | "blue" | "amber" | "slate"
}) {
  return (
    <span className={`badge badge-${tone}`}>
      {tone === "green" && <span className="badge-dot" />}
      {children}
    </span>
  )
}

function InventoryField({
  label,
  children,
  hint,
}: {
  label: string
  children: ReactNode
  hint?: ReactNode
}) {
  return (
    <label className="inventory-field">
      <span className="inventory-field-label">
        {label}
        {hint}
      </span>
      {children}
    </label>
  )
}

export default function App() {
  const [activeView, setActiveView] =
    useState<ViewName>("Zonas de Cobertura")
  const [role, setRole] = useState("Coordinador / Admin")
  const [query, setQuery] = useState("")
  const [tableQuery, setTableQuery] = useState("")
  const [city, setCity] = useState("Todas las ciudades")
  const [selectedId, setSelectedId] = useState(1)
  const [drawerOpen, setDrawerOpen] = useState(true)
  const [coverageQuery, setCoverageQuery] = useState("")
  const [technicianMode, setTechnicianMode] = useState("Campo")
  const [technicianQuery, setTechnicianQuery] = useState("")
  const [technicianProvince, setTechnicianProvince] = useState(
    "Todas las provincias",
  )
  const [technicianHierarchy, setTechnicianHierarchy] = useState("Todos")
  const [technicianContractor, setTechnicianContractor] = useState(
    "Todos los contratistas",
  )
  const [technicianRestriction, setTechnicianRestriction] = useState(
    "Filtrar por restricción: Todos",
  )
  const [directoryView, setDirectoryView] = useState<"cards" | "table">("cards")
  const [copiedKey, setCopiedKey] = useState("")
  const [previewOpen, setPreviewOpen] = useState(false)
  const [permitFile, setPermitFile] = useState({
    name: "Permiso_Nacional_Acceso_Octubre_2026_v3.pdf",
    meta: "Última versión subida: 24 Oct 2026, 09:30 AM por B. Rodríguez",
    detail: "2.4 MB • 14 páginas",
  })
  const [rateSupplierId, setRateSupplierId] = useState(1)
  const [selectedRateIndex, setSelectedRateIndex] = useState(0)
  const [includeMobilization, setIncludeMobilization] = useState("Sí")
  const [serviceCount, setServiceCount] = useState(1)
  const [agencyClient, setAgencyClient] = useState("Banco Pichincha")
  const [agencyQuery, setAgencyQuery] = useState("")
  const [agencyProvince, setAgencyProvince] = useState("Todas las Provincias")
  const [agencyRegion, setAgencyRegion] = useState("Todas las regiones")
  const [agencyCoverage, setAgencyCoverage] = useState("Cobertura: Todas")
  const [selectedAgencyId, setSelectedAgencyId] = useState<number | null>(null)
  const [inventoryTab, setInventoryTab] = useState("Registrar Entrada de Equipos")
  const [entryType, setEntryType] = useState("Contingencia Regional - TEUNO")
  const [requiresSerial, setRequiresSerial] = useState(true)
  const [requiresBankCode, setRequiresBankCode] = useState(true)
  const [inventoryForm, setInventoryForm] = useState({
    logisticsCase: "GR-TEU-2026-0841",
    ticket: "AKR-48219",
    owner: "TEUNO - Cliente",
    receptionDate: "2026-10-28",
    region: "Región Norte",
    technician: "Andrés Sevilla - Cotopaxi",
    equipmentType: "Router",
    brand: "Cisco",
    model: "ISR 4331",
    quantity: "1",
    location: "Maleta Técnica / Custodia",
    status: "En Custodia - Contingencia",
    serial: "SN-9832749",
    locality: "Latacunga / Cotopaxi",
    bankCode: "BP-CTG-00984",
  })
  const [selectedCoverageZones, setSelectedCoverageZones] = useState(
    principalCoverageZones,
  )
  const [coverageTechnician, setCoverageTechnician] = useState(
    "Todos los técnicos",
  )
  const [coverageMetric, setCoverageMetric] = useState<
    "total" | "breakdown" | "profitability"
  >("total")
  const [coverageChart, setCoverageChart] = useState<
    "ranking" | "composition" | "volume"
  >("ranking")

  const filtered = useMemo(
    () =>
      suppliers.filter((supplier) => {
        const matchesText = `${supplier.name} ${supplier.ruc}`
          .toLowerCase()
          .includes(tableQuery.toLowerCase())
        const matchesCity =
          city === "Todas las ciudades" || supplier.city === city
        return matchesText && matchesCity
      }),
    [tableQuery, city],
  )

  const supplier =
    suppliers.find((item) => item.id === selectedId) ?? suppliers[0]
  const filteredCoverageZones = (
    supplierCoverageZones[supplier.id] ?? []
  ).filter((zone) =>
    `${zone.city} ${zone.province}`
      .toLowerCase()
      .includes(coverageQuery.toLowerCase()),
  )
  const visibleNavItems = navItems.filter(
    (item) =>
      role !== "Técnico" ||
      !["Tarifas", "Zonas de Cobertura"].includes(item.label),
  )
  const filteredTechnicians = technicians.filter(
    (technician) =>
      technician.mode === technicianMode &&
      `${technician.name} ${technician.ci} ${technician.phone} ${technician.coordinator}`
        .toLowerCase()
        .includes(technicianQuery.toLowerCase()) &&
      (technicianProvince === "Todas las provincias" ||
        technician.province === technicianProvince) &&
      (technicianHierarchy === "Todos" ||
        technician.hierarchy === technicianHierarchy) &&
      (technicianContractor === "Todos los contratistas" ||
        technician.contractorType === technicianContractor) &&
      (technicianRestriction === "Filtrar por restricción: Todos" ||
        (technicianRestriction === "Apto Banco Pichincha" &&
          technician.permitStatus === "Apto BP") ||
        (technicianRestriction === "Solo Primarios" &&
          technician.allocationClass === "Primario") ||
        (technicianRestriction === "Último Recurso" &&
          technician.allocationClass === "Último Recurso")),
  )
  const currentRateSupplier =
    suppliers.find((item) => item.id === rateSupplierId) ?? suppliers[0]
  const currentRates = supplierRates[rateSupplierId]
  const supportSubtotal = currentRates[selectedRateIndex].cost * serviceCount
  const mobilizationTotal =
    includeMobilization === "Sí"
      ? mobilizationCosts[rateSupplierId] * serviceCount
      : 0
  const supportTotal = supportSubtotal + mobilizationTotal
  const filteredAgencies = agencies.filter((agency) => {
    const searchTarget =
      `${agency.name} ${agency.address} ${agency.reference} ${agency.op} ${agency.canton}`.toLowerCase()
    const matchesClient =
      agencyClient === "Todas las Agencias" || agency.bank === agencyClient
    const matchesSearch = searchTarget.includes(agencyQuery.toLowerCase())
    const matchesProvince =
      agencyProvince === "Todas las Provincias" ||
      agency.province === agencyProvince
    const matchesRegion =
      agencyRegion === "Todas las regiones" || agency.region === agencyRegion
    const matchesCoverage =
      agencyCoverage === "Cobertura: Todas" ||
      (agencyCoverage === "Dentro de Zona" &&
        agency.coverage === "Dentro de Cobertura") ||
      (agencyCoverage === "Fuera de Zona" &&
        agency.coverage === "Fuera de Cobertura")
    return (
      matchesClient &&
      matchesSearch &&
      matchesProvince &&
      matchesRegion &&
      matchesCoverage
    )
  })
  const selectedAgency =
    agencies.find((agency) => agency.id === selectedAgencyId) ?? null
  const visibleCoverageData = useMemo(
    () =>
      coverageZoneData
        .filter(
          (item) =>
            selectedCoverageZones.includes(item.zone) &&
            (coverageTechnician === "Todos los técnicos" ||
              item.technicians.includes(coverageTechnician)),
        )
        .sort((a, b) => {
          if (coverageChart === "volume") return b.billed - a.billed
          if (coverageMetric === "profitability") return b.margin - a.margin
          return b.totalRate - a.totalRate
        }),
    [
      selectedCoverageZones,
      coverageTechnician,
      coverageMetric,
      coverageChart,
    ],
  )
  const coverageTotals = useMemo(() => {
    const visits = visibleCoverageData.reduce((sum, item) => sum + item.visits, 0)
    const billed = visibleCoverageData.reduce((sum, item) => sum + item.billed, 0)
    const averageRate = visibleCoverageData.length
      ? visibleCoverageData.reduce((sum, item) => sum + item.totalRate, 0) /
        visibleCoverageData.length
      : 0
    const averageMargin = visibleCoverageData.length
      ? visibleCoverageData.reduce((sum, item) => sum + item.margin, 0) /
        visibleCoverageData.length
      : 0
    return { visits, billed, averageRate, averageMargin }
  }, [visibleCoverageData])

  const changeRole = (nextRole: string) => {
    setRole(nextRole)
    if (
      nextRole === "Técnico" &&
      ["Tarifas", "Zonas de Cobertura"].includes(activeView)
    ) {
      setActiveView("Técnicos & Remotos")
    }
  }

  const copyText = async (key: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value)
    } catch {
      const temporaryField = document.createElement("textarea")
      temporaryField.value = value
      document.body.appendChild(temporaryField)
      temporaryField.select()
      document.execCommand("copy")
      temporaryField.remove()
    }
    setCopiedKey(key)
    window.setTimeout(() => setCopiedKey(""), 1500)
  }

  const copyControl = (key: string, value: string, label: string) => (
    <button
      type="button"
      className={`copy-control ${copiedKey === key ? "copied" : ""}`}
      onClick={() => copyText(key, value)}
      aria-label={`Copiar ${label}`}
    >
      <Icon name={copiedKey === key ? "check" : "copy"} size={13} />
      <span>{copiedKey === key ? "¡Copiado!" : `Copiar ${label}`}</span>
    </button>
  )

  const updateInventoryField = (
    field: keyof typeof inventoryForm,
    value: string,
  ) => {
    setInventoryForm((current) => ({ ...current, [field]: value }))
  }

  const toggleCoverageZone = (zone: string) => {
    setSelectedCoverageZones((current) => {
      if (current.includes(zone)) return current.filter((item) => item !== zone)
      if (current.length >= 5) return current
      return [...current, zone]
    })
  }

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <span className="brand-mark">
            <span />
            <span />
            <span />
          </span>
          <span className="brand-word">NEXORA</span>
        </div>
        <label className="role-switcher">
          <div className="role-avatar">BR</div>
          <div className="role-select-copy">
            <span className="eyebrow">ROL ACTUAL</span>
            <select
              value={role}
              onChange={(event) => changeRole(event.target.value)}
              aria-label="Seleccionar rol actual"
            >
              <option>Coordinador / Admin</option>
              <option>Técnico</option>
            </select>
          </div>
          <Icon name="chevron" size={14} />
        </label>
        <nav className="side-nav" aria-label="Navegación principal">
          <span className="nav-section">GESTIÓN OPERATIVA</span>
          {visibleNavItems.map((item) => (
            <button
              key={item.label}
              type="button"
              className={`nav-item ${
                activeView === item.label ? "active" : ""
              }`}
              onClick={() => setActiveView(item.label)}
            >
              <Icon name={item.icon} />
              <span>{item.label}</span>
              {activeView === item.label && <span className="active-rail" />}
            </button>
          ))}
        </nav>
        <div className="sidebar-help">
          <span className="help-icon">?</span>
          <div>
            <strong>¿Necesitas ayuda?</strong>
            <span>Centro de soporte</span>
          </div>
          <Icon name="chevron" size={14} />
        </div>
        <div className="sidebar-profile">
          <div className="profile-avatar">BR</div>
          <div className="profile-copy">
            <strong>Betty Rodríguez</strong>
            <span>betty@nexora.ec</span>
          </div>
          <Button variant="icon" ariaLabel="Cerrar sesión">
            <Icon name="logout" size={18} />
          </Button>
        </div>
      </aside>

      <main className="main-shell">
        <header className="topbar">
          <div className="view-heading">
            <span>Operaciones</span>
            <strong>
              {activeView === "Proveedores"
                ? "Directorio de Proveedores"
                : activeView}
            </strong>
          </div>
          <div className="topbar-actions">
            <TextField
              value={query}
              onChange={setQuery}
              placeholder="Buscar proveedor, técnico, ticket..."
            />
            <button
              type="button"
              className="notification"
              aria-label="Notificaciones"
            >
              <Icon name="bell" size={20} />
              <span />
            </button>
            <Button>
              <Icon name="plus" size={17} />
              Nuevo Registro
            </Button>
          </div>
        </header>

        {activeView === "Proveedores" && (
          <section className="content">
            <div className="page-intro">
              <div>
                <span className="page-kicker">DIRECTORIO OPERATIVO</span>
                <p className="page-title">Proveedores & Logística</p>
                <p className="page-subtitle">
                  Administra la red operativa, coberturas y acuerdos de
                  servicio.
                </p>
              </div>
              <div className="synced">
                <span>
                  <Icon name="check" size={12} />
                </span>
                Sincronizado hace 4 min
              </div>
            </div>

            <div className="metric-grid">
              {metrics.map((metric) => (
                <article className="metric-card" key={metric.label}>
                  <div className={`metric-icon metric-${metric.tone}`}>
                    <Icon name={metric.icon} size={20} />
                  </div>
                  <div className="metric-copy">
                    <span>{metric.label}</span>
                    <strong>{metric.value}</strong>
                  </div>
                  <div className="metric-meta">
                    <Badge
                      tone={
                        metric.tone === "amber"
                          ? "amber"
                          : metric.tone === "blue"
                            ? "green"
                            : "blue"
                      }
                    >
                      {metric.trend}
                    </Badge>
                    <span>{metric.note}</span>
                  </div>
                </article>
              ))}
            </div>

            <div className={`workspace ${drawerOpen ? "" : "drawer-closed"}`}>
              <section className="directory-card">
                <div className="directory-head">
                  <div>
                    <p className="section-title">Red de proveedores</p>
                    <span>
                      {filtered.length} de {suppliers.length} proveedores
                    </span>
                  </div>
                  <Button variant="secondary">
                    <Icon name="more" size={17} />
                    Exportar
                  </Button>
                </div>
                <div className="filterbar">
                  <TextField
                    compact
                    value={tableQuery}
                    onChange={setTableQuery}
                    placeholder="Buscar por nombre o RUC"
                  />
                  <SelectField
                    value={city}
                    onChange={setCity}
                    options={[
                      "Todas las ciudades",
                      "Quito",
                      "Guayaquil",
                      "Manta",
                      "Cuenca",
                    ]}
                  />
                  <div className="filter-divider" />
                  <Button variant="ghost">
                    <span className="status-dot" />
                    Activo
                  </Button>
                  <Button variant="ghost">
                    <span className="onsite-dot" />
                    En sitio
                  </Button>
                </div>

                <div className="table-wrap">
                  <table>
                    <thead>
                      <tr>
                        <th>Proveedor</th>
                        <th>Contacto</th>
                        <th>Cobertura asignada</th>
                        <th>Estado</th>
                        <th>Actualización</th>
                        <th />
                      </tr>
                    </thead>
                    <tbody>
                      {filtered.map((item) => (
                        <tr
                          key={item.id}
                          className={
                            selectedId === item.id ? "selected-row" : ""
                          }
                        >
                          <td>
                            <div className="supplier-cell">
                              <span
                                className={`supplier-avatar avatar-${item.id}`}
                              >
                                {item.initials}
                              </span>
                              <div>
                                <strong>{item.name}</strong>
                                <span>RUC {item.ruc}</span>
                              </div>
                            </div>
                          </td>
                          <td>
                            <div className="contact-cell">
                              <strong>{item.contact}</strong>
                              <span>{item.email}</span>
                            </div>
                          </td>
                          <td>
                            <div className="zone-list">
                              {item.zones.slice(0, 2).map((zone) => (
                                <Badge key={zone} tone="slate">
                                  {zone}
                                </Badge>
                              ))}
                              {item.zones.length > 2 && (
                                <span className="zone-more">
                                  +{item.zones.length - 2}
                                </span>
                              )}
                            </div>
                          </td>
                          <td>
                            <div className="state-cell">
                              <Badge
                                tone={
                                  item.status === "Activo" ? "green" : "amber"
                                }
                              >
                                {item.status}
                              </Badge>
                              <span>{item.presence}</span>
                            </div>
                          </td>
                          <td>
                            <span className="updated">{item.updated}</span>
                          </td>
                          <td>
                            <Button
                              variant="secondary"
                              onClick={() => {
                                setSelectedId(item.id)
                                setDrawerOpen(true)
                                setCoverageQuery("")
                              }}
                            >
                              Ver detalle
                            </Button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  {filtered.length === 0 && (
                    <div className="empty-state">
                      No encontramos proveedores con esos filtros.
                    </div>
                  )}
                </div>
                <div className="pagination">
                  <span>
                    Mostrando 1–{filtered.length} de {suppliers.length}
                  </span>
                  <div>
                    <Button variant="secondary">Anterior</Button>
                    <span className="page-active">1</span>
                    <Button variant="secondary">Siguiente</Button>
                  </div>
                </div>
              </section>

              {drawerOpen && (
                <aside className="detail-drawer">
                  <div className="drawer-top">
                    <div>
                      <span className="drawer-label">
                        DETALLE DEL PROVEEDOR
                      </span>
                      <span className="drawer-id">
                        ID-{String(supplier.id).padStart(4, "0")}
                      </span>
                    </div>
                    <Button
                      variant="icon"
                      ariaLabel="Cerrar detalle"
                      onClick={() => setDrawerOpen(false)}
                    >
                      ×
                    </Button>
                  </div>
                  <div className="supplier-profile">
                    <span
                      className={`supplier-avatar supplier-avatar-large avatar-${supplier.id}`}
                    >
                      {supplier.initials}
                    </span>
                    <div>
                      <Badge tone="green">Proveedor verificado</Badge>
                      <p>{supplier.name}</p>
                      <span>RUC {supplier.ruc}</span>
                    </div>
                  </div>
                  <div className="quick-actions">
                    <Button variant="secondary">
                      <Icon name="whatsapp" size={18} />
                      WhatsApp
                    </Button>
                    <Button variant="secondary">
                      <Icon name="phone" size={18} />
                      Llamar
                    </Button>
                    <Button variant="secondary">
                      <Icon name="mail" size={18} />
                      Email
                    </Button>
                  </div>
                  <div className="drawer-section contact-details">
                    <div className="drawer-section-title">
                      <span>Contacto y operación</span>
                      <Badge tone="slate">Datos principales</Badge>
                    </div>
                    <div className="detail-grid">
                      <span>
                        Coordinador
                        <strong className="detail-copy-value">
                          {supplier.contact}
                          {copyControl(
                            `supplier-contact-${supplier.id}`,
                            supplier.contact,
                            "coordinador",
                          )}
                        </strong>
                      </span>
                      <span>
                        Teléfono
                        <strong className="detail-copy-value">
                          {supplier.phone}
                          {copyControl(
                            `supplier-phone-${supplier.id}`,
                            supplier.phone,
                            "teléfono",
                          )}
                        </strong>
                      </span>
                      <span>
                        Email
                        <strong className="detail-copy-value">
                          {supplier.email}
                          {copyControl(
                            `supplier-email-${supplier.id}`,
                            supplier.email,
                            "email",
                          )}
                        </strong>
                      </span>
                      <span>
                        Ciudad base
                        <strong className="detail-copy-value">
                          {supplier.city}, Ecuador
                          {copyControl(
                            `supplier-city-${supplier.id}`,
                            `${supplier.city}, Ecuador`,
                            "ciudad",
                          )}
                        </strong>
                      </span>
                    </div>
                  </div>
                  <div className="drawer-section rates">
                    <div className="drawer-section-title">
                      <span>Tarifario vigente</span>
                      <Badge tone="blue">2025</Badge>
                    </div>
                    <div className="rate-table">
                      <div className="rate-head">
                        <span>Rango de atención</span>
                        <span>Tarifa</span>
                      </div>
                      <div>
                        <span>0–2 horas</span>
                        <strong>$25.00</strong>
                      </div>
                      <div>
                        <span>2–4 horas</span>
                        <strong>$50.00</strong>
                      </div>
                      <div>
                        <span>4–6 horas</span>
                        <strong>$75.00</strong>
                      </div>
                      <div className="mobilization">
                        <span>Movilización urbana</span>
                        <strong>$5.00</strong>
                      </div>
                    </div>
                    <Button variant="ghost">
                      Ver tarifario completo <Icon name="chevron" size={14} />
                    </Button>
                  </div>
                  <div className="drawer-section coverage-section">
                    <div className="drawer-section-title">
                      <span>Zonas de Cobertura Autorizadas</span>
                      <Badge tone="blue">
                        {supplierCoverageZones[supplier.id]?.length ?? 0} zonas
                      </Badge>
                    </div>
                    <TextField
                      compact
                      value={coverageQuery}
                      onChange={setCoverageQuery}
                      placeholder="Buscar zona o cantón..."
                    />
                    <div className="coverage-list">
                      {filteredCoverageZones.map((zone) => (
                        <div
                          className="coverage-list-item"
                          key={`${zone.city}-${zone.province}`}
                        >
                          <span className="coverage-pin">
                            <Icon name="map" size={15} />
                          </span>
                          <div>
                            <strong>{zone.city}</strong>
                            <span>{zone.province}</span>
                          </div>
                          <Icon name="check" size={14} />
                        </div>
                      ))}
                      {filteredCoverageZones.length === 0 && (
                        <div className="coverage-empty">
                          No se encontraron zonas con ese criterio.
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="drawer-section notes">
                    <div className="drawer-section-title">
                      <span>Notas del coordinador</span>
                      <Icon name="note" size={16} />
                    </div>
                    <div className="note-box">
                      Proveedor prioritario para atenciones en agencias
                      críticas. Confirmar disponibilidad antes de asignar
                      visitas fuera del perímetro urbano.
                      <span>Actualizado por Betty · 08 Oct, 2025</span>
                    </div>
                  </div>
                  <div className="drawer-footer">
                    <Button variant="secondary">Ver perfil completo</Button>
                    <Button>Asignar servicio</Button>
                  </div>
                </aside>
              )}
            </div>
          </section>
        )}

        {activeView === "Técnicos & Remotos" && (
          <section className="content module-content field-operations">
            <div className="page-intro">
              <div>
                <span className="page-kicker">OPERACIONES DE CAMPO</span>
                <p className="page-title">
                  Gestión de Técnicos & Soporte Remoto
                </p>
                <p className="page-subtitle">
                  Control de cuadrillas de campo, contratistas terceros y
                  soporte especializado Teuno.
                </p>
              </div>
              <div className="consultative-mode">
                <span>
                  <Icon name="eye" size={15} />
                </span>
                Modo consulta operativa
              </div>
            </div>

            <div className="field-metrics">
              <article>
                <span className="summary-icon summary-navy">
                  <Icon name="users" size={18} />
                </span>
                <div>
                  <span>Total Personal</span>
                  <strong>128</strong>
                  <small>81 Terceros activos · 47 Akros/Teuno</small>
                </div>
              </article>
              <article>
                <span className="summary-icon summary-green">
                  <Icon name="check" size={17} />
                </span>
                <div>
                  <span>Disponibles en Campo</span>
                  <strong>42</strong>
                  <small>33% del personal operativo</small>
                </div>
              </article>
              <article>
                <span className="summary-icon summary-blue">
                  <Icon name="map" size={17} />
                </span>
                <div>
                  <span>En Sitio / Asignados</span>
                  <strong>18</strong>
                  <small>7 servicios críticos</small>
                </div>
              </article>
              <article>
                <span className="summary-icon summary-violet">
                  <Icon name="users" size={17} />
                </span>
                <div>
                  <span>Soporte Remoto Teuno</span>
                  <strong>12</strong>
                  <small>Mesa Networking activa</small>
                </div>
              </article>
            </div>

            <section className="permit-manager">
              <div className="permit-heading">
                <div>
                  <span className="permit-title-icon">
                    <Icon name="file" size={18} />
                  </span>
                  <div>
                    <p className="section-title">
                      Permisos Mensuales de Acceso
                    </p>
                    <span>
                      Documentación vigente para ingreso de personal técnico
                    </span>
                  </div>
                </div>
                <Badge tone="green">
                  Permisos Vigentes: Banco Pichincha / Teuno
                </Badge>
              </div>
              <div className="permit-body">
                <div className="latest-permit">
                  <span className="pdf-badge">
                    <Icon name="file" size={22} />
                    <small>PDF</small>
                  </span>
                  <div className="permit-file-copy">
                    <div>
                      <strong>{permitFile.name}</strong>
                      <Badge tone="green">Vigente</Badge>
                    </div>
                    <span>{permitFile.meta}</span>
                    <small>{permitFile.detail}</small>
                  </div>
                  <div className="permit-actions">
                    <Button
                      variant="secondary"
                      onClick={() =>
                        window.alert(`Descarga preparada: ${permitFile.name}`)
                      }
                    >
                      <Icon name="download" size={15} />
                      Descargar Última Versión
                    </Button>
                    <Button
                      variant="ghost"
                      onClick={() => setPreviewOpen(true)}
                    >
                      <Icon name="eye" size={15} />
                      Ver Previa
                    </Button>
                  </div>
                </div>
                <label className="permit-upload">
                  <input
                    type="file"
                    accept="application/pdf"
                    onChange={(event) => {
                      const file = event.target.files?.[0]
                      if (!file) return
                      setPermitFile({
                        name: file.name,
                        meta: "Nueva versión lista para revisión · subida por B. Rodríguez",
                        detail: `${(file.size / 1024 / 1024).toFixed(1)} MB • PDF`,
                      })
                    }}
                  />
                  <span className="upload-icon">
                    <Icon name="upload" size={20} />
                  </span>
                  <div>
                    <strong>
                      Arrastra y suelta el nuevo PDF de permisos o{" "}
                      <u>haz clic para examinar</u>
                    </strong>
                    <span>
                      Al subir un nuevo documento, se archivará automáticamente
                      la versión anterior y se notificará a los coordinadores.
                    </span>
                  </div>
                  <span
                    className="history-link"
                    role="button"
                    tabIndex={0}
                    onClick={(event) => {
                      event.preventDefault()
                      window.alert(
                        "Historial disponible: v1 · 02 Oct, v2 · 16 Oct, v3 · 24 Oct 2026",
                      )
                    }}
                    onKeyDown={(event) => {
                      if (event.key === "Enter" || event.key === " ") {
                        event.preventDefault()
                        window.alert(
                          "Historial disponible: v1 · 02 Oct, v2 · 16 Oct, v3 · 24 Oct 2026",
                        )
                      }
                    }}
                  >
                    Ver historial de versiones anteriores (v1, v2...)
                  </span>
                </label>
              </div>
            </section>

            <section className="field-directory">
              <div className="field-tabs-row">
                <div className="field-tabs" role="tablist">
                  {[
                    {
                      value: "Campo",
                      label: "Técnicos de Campo (Terceros & Propios)",
                      count: 81,
                    },
                    {
                      value: "Remoto",
                      label: "Mesa Remota (Teuno Networking)",
                      count: 12,
                    },
                  ].map((tab) => (
                    <button
                      type="button"
                      role="tab"
                      aria-selected={technicianMode === tab.value}
                      className={technicianMode === tab.value ? "active" : ""}
                      onClick={() => {
                        setTechnicianMode(tab.value)
                        setTechnicianProvince("Todas las provincias")
                        setTechnicianHierarchy("Todos")
                        setTechnicianContractor("Todos los contratistas")
                        setTechnicianRestriction(
                          "Filtrar por restricción: Todos",
                        )
                      }}
                      key={tab.value}
                    >
                      {tab.label}
                      <span>{tab.count}</span>
                    </button>
                  ))}
                </div>
                <div className="directory-view-tools">
                  <span className="directory-updated">
                    <i />
                    Matriz actualizada hace 6 min
                  </span>
                  <div className="view-switcher" aria-label="Cambiar vista">
                    <button
                      type="button"
                      className={directoryView === "cards" ? "active" : ""}
                      onClick={() => setDirectoryView("cards")}
                      aria-label="Vista Tarjetas"
                    >
                      <Icon name="cards" size={14} />
                      <span>Tarjetas</span>
                    </button>
                    <button
                      type="button"
                      className={directoryView === "table" ? "active" : ""}
                      onClick={() => setDirectoryView("table")}
                      aria-label="Vista Tabla Compacta"
                    >
                      <Icon name="table" size={14} />
                      <span>Tabla</span>
                    </button>
                  </div>
                </div>
              </div>

              <div className="field-filterbar">
                <TextField
                  compact
                  value={technicianQuery}
                  onChange={setTechnicianQuery}
                  placeholder="Buscar por técnico, CI, teléfono o coordinador..."
                />
                <SelectField
                  value={technicianProvince}
                  onChange={setTechnicianProvince}
                  options={[
                    "Todas las provincias",
                    "Pichincha",
                    "Guayas",
                    "Cotopaxi",
                    "Sucumbíos",
                    "Galápagos",
                  ]}
                />
                <SelectField
                  value={technicianHierarchy}
                  onChange={setTechnicianHierarchy}
                  options={["Todos", "Principal", "Solo Apoyo"]}
                />
                <SelectField
                  value={technicianContractor}
                  onChange={setTechnicianContractor}
                  options={
                    technicianMode === "Remoto"
                      ? ["Todos los contratistas", "Teuno"]
                      : [
                          "Todos los contratistas",
                          "Akros Propio",
                          "Terceros / Megacromático",
                        ]
                  }
                />
                <SelectField
                  value={technicianRestriction}
                  onChange={setTechnicianRestriction}
                  options={[
                    "Filtrar por restricción: Todos",
                    "Apto Banco Pichincha",
                    "Solo Primarios",
                    "Último Recurso",
                  ]}
                />
              </div>

              {technicianMode === "Remoto" && (
                <div className="remote-banner">
                  <span className="remote-banner-icon">
                    <Icon name="layers" size={19} />
                  </span>
                  <div>
                    <strong>Mesa especializada Teuno Networking</strong>
                    <span>
                      Escalamiento nacional para conectividad, routing y
                      comunicaciones.
                    </span>
                  </div>
                  <div>
                    <span>Coordinadora Teuno</span>
                    <strong>Diana Diaz</strong>
                  </div>
                  <Badge tone="blue">SLA operativo</Badge>
                </div>
              )}

              {directoryView === "cards" && (
                <div className="dispatch-grid">
                  {filteredTechnicians.map((technician) => (
                    <article className="dispatch-card" key={technician.id}>
                      <div className="dispatch-card-head">
                        <span
                          className={`supplier-avatar dispatch-avatar avatar-${Math.min(technician.id, 5)}`}
                        >
                          {technician.initials}
                        </span>
                        <div className="dispatch-identity">
                          <strong>
                            {technician.name}
                            {copyControl(
                              `name-${technician.id}`,
                              technician.name,
                              "nombre",
                            )}
                          </strong>
                          <span>
                            C.I. {technician.ci}
                            {copyControl(
                              `ci-${technician.id}`,
                              technician.ci,
                              "cédula",
                            )}
                          </span>
                        </div>
                        <div className="dispatch-badges">
                          <span
                            className={`hierarchy-badge ${
                              technician.hierarchy === "Principal"
                                ? "principal"
                                : ""
                            }`}
                          >
                            {technician.hierarchy}
                          </span>
                          {technician.allocationClass === "Último Recurso" && (
                            <span className="operational-badge contingency">
                              Último Recurso / Contingencia
                            </span>
                          )}
                          {technician.permitStatus === "Sin Permiso BP" && (
                            <span className="operational-badge no-permit">
                              Nuevo Ingreso - Sin Permiso BP
                            </span>
                          )}
                        </div>
                      </div>

                      <div className="dispatch-company">
                        <span
                          className={`company-tag ${
                            technician.contractor === "TEUNO"
                              ? "teuno"
                              : technician.contractor === "AKROS PROPIO"
                                ? "akros"
                                : ""
                          }`}
                        >
                          {technician.contractorName}
                          {copyControl(
                            `company-${technician.id}`,
                            technician.contractorName,
                            "contratista",
                          )}
                        </span>
                        <span>
                          <Icon name="users" size={13} />
                          {technician.contractor === "TEUNO"
                            ? "Coordinador Teuno:"
                            : "Supervisado por:"}{" "}
                          <strong>{technician.coordinator}</strong>
                        </span>
                      </div>

                      <div className="dispatch-details">
                        <div>
                          <Icon name="map" size={16} />
                          <span>
                            Ciudad base<strong>{technician.city}</strong>
                          </span>
                        </div>
                        <div>
                          <Icon name="layers" size={16} />
                          <span>
                            {technician.mode === "Remoto"
                              ? "Especialidad"
                              : "Provincias"}{" "}
                            {technician.mode === "Remoto" ? (
                              <strong>{technician.specialty}</strong>
                            ) : (
                              <strong className="coverage-pills">
                                {technician.coverage
                                  .split(", ")
                                  .map((province) => (
                                    <i key={province}>{province}</i>
                                  ))}
                              </strong>
                            )}
                          </span>
                        </div>
                      </div>

                      <div
                        className={`tooling-note ${
                          technician.note.startsWith("Nota")
                            ? "supervision"
                            : ""
                        }`}
                      >
                        <Icon
                          name={
                            technician.note.startsWith("Nota") ? "note" : "box"
                          }
                          size={15}
                        />
                        <span>{technician.note}</span>
                      </div>

                      {technician.permitStatus === "Sin Permiso BP" && (
                        <div className="bank-permit-warning">
                          <span>!</span>
                          <strong>
                            No asignar a agencias del Banco Pichincha (Requiere
                            trámite de permisos mensuales)
                          </strong>
                        </div>
                      )}

                      <div className="dispatch-actions">
                        <div className="phone-copy">
                          <a
                            href={`tel:${technician.phone.replace(/\s/g, "")}`}
                          >
                            <Icon name="phone" size={15} />
                            {technician.phone}
                          </a>
                          {copyControl(
                            `phone-${technician.id}`,
                            technician.phone,
                            "teléfono",
                          )}
                        </div>
                        <Button
                          variant="icon"
                          ariaLabel="Contactar por WhatsApp"
                          onClick={() =>
                            window.open(
                              `https://wa.me/${technician.phone.replace(/\D/g, "")}`,
                              "_blank",
                              "noopener,noreferrer",
                            )
                          }
                        >
                          <Icon name="whatsapp" size={17} />
                        </Button>
                        <Button
                          variant="icon"
                          ariaLabel="Enviar correo"
                          onClick={() => {
                            window.location.href = `mailto:${technician.email}`
                          }}
                        >
                          <Icon name="mail" size={17} />
                        </Button>
                        <Button
                          variant="secondary"
                          onClick={() =>
                            copyText(
                              `billing-${technician.id}`,
                              `Nombre: ${technician.name}\nCédula: ${technician.ci}\nProveedor/Razón Social: ${technician.contractorName}\nCiudad: ${technician.city}`,
                            )
                          }
                        >
                          <Icon
                            name={
                              copiedKey === `billing-${technician.id}`
                                ? "check"
                                : "copy"
                            }
                            size={14}
                          />
                          {copiedKey === `billing-${technician.id}`
                            ? "¡Ficha copiada!"
                            : "Copiar Ficha Facturación"}
                        </Button>
                      </div>
                    </article>
                  ))}
                </div>
              )}

              {directoryView === "table" && (
                <div className="compact-directory-table">
                  <table>
                    <thead>
                      <tr>
                        <th>Técnico / Cédula</th>
                        <th>Contratista</th>
                        <th>Ciudad / Cobertura</th>
                        <th>Supervisor</th>
                        <th>Clasificación operativa</th>
                        <th>Contacto</th>
                        <th />
                      </tr>
                    </thead>
                    <tbody>
                      {filteredTechnicians.map((technician) => (
                        <tr key={technician.id}>
                          <td>
                            <div className="compact-primary">
                              <strong>
                                {technician.name}
                                {copyControl(
                                  `table-name-${technician.id}`,
                                  technician.name,
                                  "nombre",
                                )}
                              </strong>
                              <span>
                                C.I. {technician.ci}
                                {copyControl(
                                  `table-ci-${technician.id}`,
                                  technician.ci,
                                  "cédula",
                                )}
                              </span>
                            </div>
                          </td>
                          <td>
                            <span className="compact-company">
                              {technician.contractorName}
                            </span>
                          </td>
                          <td>
                            <div className="compact-primary">
                              <strong>{technician.city}</strong>
                              <span>{technician.coverage}</span>
                            </div>
                          </td>
                          <td>{technician.coordinator}</td>
                          <td>
                            <div className="table-operational-tags">
                              <span
                                className={`hierarchy-badge ${
                                  technician.hierarchy === "Principal"
                                    ? "principal"
                                    : ""
                                }`}
                              >
                                {technician.hierarchy}
                              </span>
                              {technician.allocationClass ===
                                "Último Recurso" && (
                                <span className="operational-badge contingency">
                                  Último Recurso
                                </span>
                              )}
                              {technician.permitStatus === "Sin Permiso BP" && (
                                <span className="operational-badge no-permit">
                                  Sin Permiso BP
                                </span>
                              )}
                            </div>
                          </td>
                          <td>
                            <div className="table-contact">
                              <a
                                href={`https://wa.me/${technician.phone.replace(/\D/g, "")}`}
                                target="_blank"
                                rel="noreferrer"
                              >
                                <Icon name="whatsapp" size={15} />
                              </a>
                              <a href={`tel:${technician.phone}`}>
                                <Icon name="phone" size={15} />
                              </a>
                              <a href={`mailto:${technician.email}`}>
                                <Icon name="mail" size={15} />
                              </a>
                            </div>
                          </td>
                          <td>
                            <Button
                              variant="secondary"
                              onClick={() =>
                                copyText(
                                  `table-billing-${technician.id}`,
                                  `Nombre: ${technician.name}\nCédula: ${technician.ci}\nProveedor/Razón Social: ${technician.contractorName}\nCiudad: ${technician.city}`,
                                )
                              }
                            >
                              <Icon name="copy" size={13} />
                              Copiar ficha
                            </Button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
              {filteredTechnicians.length === 0 && (
                <div className="empty-state">
                  No encontramos técnicos con esos criterios.
                </div>
              )}
              <div className="dispatch-footer">
                <span>
                  Mostrando {filteredTechnicians.length} registros de{" "}
                  {technicianMode === "Campo" ? 81 : 12}
                </span>
                <span>Disponibilidad sincronizada con matriz de despacho</span>
              </div>
            </section>
          </section>
        )}

        {activeView === "Zonas de Cobertura" && (
          <section className="content module-content coverage-analysis">
            <div className="page-intro">
              <div>
                <span className="page-kicker">INTELIGENCIA OPERATIVA</span>
                <p className="page-title">
                  Análisis de Tarifas por Zona de Cobertura
                </p>
                <p className="page-subtitle">
                  Compara el costo operativo, recargos por traslado y margen de
                  ganancia entre distintas zonas geográficas y sus técnicos
                  asignados.
                </p>
              </div>
              <div className="coverage-updated">
                <span><i /> Datos actualizados</span>
                <strong>Hoy, 10:42</strong>
              </div>
            </div>

            <section className="coverage-controls-card">
              <div className="coverage-control-head">
                <div>
                  <span className="coverage-control-icon">
                    <Icon name="map" size={17} />
                  </span>
                  <div>
                    <strong>Configura tu análisis</strong>
                    <span>Selecciona hasta 5 zonas para compararlas</span>
                  </div>
                </div>
                <button
                  type="button"
                  className="select-principal-zones"
                  onClick={() => setSelectedCoverageZones(principalCoverageZones)}
                >
                  <Icon name="check" size={13} />
                  Ver todas las zonas principales
                </button>
              </div>

              <div className="coverage-filter-row">
                <div className="coverage-zone-filter">
                  <span className="coverage-filter-label">
                    ZONAS DE COBERTURA
                    <small>{selectedCoverageZones.length}/5 seleccionadas</small>
                  </span>
                  <div className="coverage-zone-chips">
                    {coverageZoneData.map((item) => {
                      const selected = selectedCoverageZones.includes(item.zone)
                      const disabled = !selected && selectedCoverageZones.length >= 5
                      return (
                        <button
                          key={item.zone}
                          type="button"
                          className={selected ? "selected" : ""}
                          disabled={disabled}
                          onClick={() => toggleCoverageZone(item.zone)}
                          title={disabled ? "Puedes comparar hasta 5 zonas" : item.zone}
                        >
                          <span style={{ background: item.color }} />
                          {item.zone}
                          {selected && <Icon name="check" size={11} />}
                        </button>
                      )
                    })}
                  </div>
                </div>
                <label className="coverage-technician-filter">
                  <span className="coverage-filter-label">TÉCNICO ASIGNADO</span>
                  <span className="coverage-select-wrap">
                    <Icon name="users" size={15} />
                    <select
                      value={coverageTechnician}
                      onChange={(event) => setCoverageTechnician(event.target.value)}
                    >
                      <option>Todos los técnicos</option>
                      {coverageTechnicians.map((technician) => (
                        <option key={technician}>{technician}</option>
                      ))}
                    </select>
                    <Icon name="chevron" size={13} />
                  </span>
                </label>
              </div>

              <div className="coverage-view-controls">
                <div className="coverage-metric-control">
                  <span className="coverage-filter-label">MÉTRICA DE TARIFA</span>
                  <div className="coverage-segmented">
                    {[
                      ["total", "Tarifa Total por Visita", "$"],
                      ["breakdown", "Servicio vs. Traslado", "$"],
                      ["profitability", "Rentabilidad por Zona", "%"],
                    ].map(([value, label, unit]) => (
                      <button
                        key={value}
                        type="button"
                        className={coverageMetric === value ? "active" : ""}
                        onClick={() =>
                          setCoverageMetric(
                            value as "total" | "breakdown" | "profitability",
                          )
                        }
                      >
                        <span>{label}</span>
                        <small>{unit}</small>
                      </button>
                    ))}
                  </div>
                </div>
                <div className="coverage-chart-control">
                  <span className="coverage-filter-label">TIPO DE GRÁFICO</span>
                  <div className="coverage-chart-options">
                    {[
                      ["ranking", "barHorizontal", "Ranking por zona"],
                      ["composition", "barStack", "Composición de tarifa"],
                      ["volume", "donut", "Volumen de atención"],
                    ].map(([value, icon, label]) => (
                      <button
                        key={value}
                        type="button"
                        className={coverageChart === value ? "active" : ""}
                        onClick={() =>
                          setCoverageChart(
                            value as "ranking" | "composition" | "volume",
                          )
                        }
                      >
                        <Icon name={icon as IconName} size={16} />
                        <span>{label}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            {visibleCoverageData.length ? (
              <>
                <div className="coverage-kpis">
                  <article>
                    <span className="coverage-kpi-icon blue"><Icon name="dollar" size={18} /></span>
                    <div><span>Tarifa promedio</span><strong>${coverageTotals.averageRate.toFixed(0)}</strong><small>por visita técnica</small></div>
                  </article>
                  <article>
                    <span className="coverage-kpi-icon green"><Icon name="layers" size={18} /></span>
                    <div><span>Margen promedio</span><strong>{coverageTotals.averageMargin.toFixed(1)}%</strong><small>en zonas seleccionadas</small></div>
                  </article>
                  <article>
                    <span className="coverage-kpi-icon violet"><Icon name="users" size={18} /></span>
                    <div><span>Atenciones</span><strong>{coverageTotals.visits}</strong><small>últimos 30 días</small></div>
                  </article>
                  <article>
                    <span className="coverage-kpi-icon amber"><Icon name="truck" size={18} /></span>
                    <div><span>Facturación analizada</span><strong>${(coverageTotals.billed / 1000).toFixed(1)}K</strong><small>muestra operativa</small></div>
                  </article>
                </div>

                <div className="coverage-analysis-grid">
                  <section className="coverage-chart-card">
                    <div className="coverage-chart-head">
                      <div>
                        <span>COMPARATIVO GEOGRÁFICO</span>
                        <h2>
                          {coverageChart === "ranking"
                            ? coverageMetric === "profitability"
                              ? "Ranking de rentabilidad por zona"
                              : "Ranking de tarifa total por visita"
                            : coverageChart === "composition"
                              ? "Composición de tarifa por zona"
                              : "Participación en la facturación total"}
                        </h2>
                      </div>
                      {coverageChart !== "volume" && (
                        <div className="coverage-standard-legend">
                          <i />
                          {coverageMetric === "profitability" && coverageChart === "ranking"
                            ? "Margen objetivo (30%)"
                            : "Tarifa estándar de cobertura ($95)"}
                        </div>
                      )}
                    </div>

                    <div className={`coverage-chart-area chart-${coverageChart}`}>
                      {coverageChart === "ranking" && (
                        <ResponsiveContainer width="100%" height="100%">
                          <BarChart
                            data={visibleCoverageData}
                            layout="vertical"
                            margin={{ top: 12, right: 38, bottom: 8, left: 16 }}
                          >
                            <CartesianGrid stroke="#E2E8F0" strokeDasharray="3 4" horizontal={false} />
                            <XAxis
                              type="number"
                              tick={{ fill: "#94A3B8", fontSize: 9 }}
                              axisLine={false}
                              tickLine={false}
                              tickFormatter={(value) =>
                                coverageMetric === "profitability" ? `${value}%` : `$${value}`
                              }
                              domain={[0, coverageMetric === "profitability" ? 50 : 140]}
                            />
                            <YAxis
                              type="category"
                              dataKey="zone"
                              width={92}
                              tick={{ fill: "#334155", fontSize: 9, fontWeight: 600 }}
                              axisLine={false}
                              tickLine={false}
                            />
                            <Tooltip cursor={{ fill: "#F8FAFC" }} content={<CoverageTooltip />} />
                            <ReferenceLine
                              x={coverageMetric === "profitability" ? 30 : 95}
                              stroke={coverageMetric === "profitability" ? "#16A34A" : "#F59E0B"}
                              strokeDasharray="5 5"
                              strokeWidth={1.5}
                            />
                            <Bar
                              dataKey={coverageMetric === "profitability" ? "margin" : "totalRate"}
                              radius={[0, 6, 6, 0]}
                              barSize={24}
                            >
                              {visibleCoverageData.map((item) => (
                                <Cell
                                  key={item.zone}
                                  fill={
                                    coverageMetric === "profitability"
                                      ? item.margin >= 30
                                        ? "#16A34A"
                                        : item.margin >= 20
                                          ? "#F59E0B"
                                          : "#EF4444"
                                      : item.color
                                  }
                                />
                              ))}
                            </Bar>
                          </BarChart>
                        </ResponsiveContainer>
                      )}

                      {coverageChart === "composition" && (
                        <ResponsiveContainer width="100%" height="100%">
                          <BarChart
                            data={visibleCoverageData}
                            layout="vertical"
                            margin={{ top: 12, right: 38, bottom: 8, left: 16 }}
                          >
                            <CartesianGrid stroke="#E2E8F0" strokeDasharray="3 4" horizontal={false} />
                            <XAxis
                              type="number"
                              domain={[0, 140]}
                              tick={{ fill: "#94A3B8", fontSize: 9 }}
                              axisLine={false}
                              tickLine={false}
                              tickFormatter={(value) => `$${value}`}
                            />
                            <YAxis
                              type="category"
                              dataKey="zone"
                              width={92}
                              tick={{ fill: "#334155", fontSize: 9, fontWeight: 600 }}
                              axisLine={false}
                              tickLine={false}
                            />
                            <Tooltip cursor={{ fill: "#F8FAFC" }} content={<CoverageTooltip />} />
                            <Legend
                              iconType="circle"
                              iconSize={7}
                              wrapperStyle={{ fontSize: 9, color: "#64748B" }}
                              formatter={(value) => value === "baseRate" ? "Tarifa base" : "Recargo por traslado"}
                            />
                            <ReferenceLine x={95} stroke="#F59E0B" strokeDasharray="5 5" strokeWidth={1.5} />
                            <Bar dataKey="baseRate" stackId="rate" fill="#2563EB" barSize={24} radius={[5, 0, 0, 5]} />
                            <Bar dataKey="surcharge" stackId="rate" fill="#F59E0B" barSize={24} radius={[0, 5, 5, 0]} />
                          </BarChart>
                        </ResponsiveContainer>
                      )}

                      {coverageChart === "volume" && (
                        <div className="coverage-donut-layout">
                          <div className="coverage-donut-chart">
                            <ResponsiveContainer width="100%" height="100%">
                              <PieChart>
                                <Tooltip content={<CoverageTooltip />} />
                                <Pie
                                  data={visibleCoverageData}
                                  dataKey="billed"
                                  nameKey="zone"
                                  innerRadius={78}
                                  outerRadius={116}
                                  paddingAngle={3}
                                  stroke="none"
                                >
                                  {visibleCoverageData.map((item) => (
                                    <Cell key={item.zone} fill={item.color} />
                                  ))}
                                </Pie>
                              </PieChart>
                            </ResponsiveContainer>
                            <div className="coverage-donut-total">
                              <span>Facturación total</span>
                              <strong>${(coverageTotals.billed / 1000).toFixed(1)}K</strong>
                              <small>últimos 30 días</small>
                            </div>
                          </div>
                          <div className="coverage-donut-legend">
                            {visibleCoverageData.map((item) => (
                              <div key={item.zone}>
                                <i style={{ background: item.color }} />
                                <span>{item.zone}<small>{item.visits} atenciones</small></span>
                                <strong>
                                  {((item.billed / coverageTotals.billed) * 100).toFixed(1)}%
                                </strong>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                    <div className="coverage-chart-foot">
                      <span>
                        <Icon name="eye" size={13} />
                        Pasa el cursor sobre una zona para ver el detalle operativo.
                      </span>
                      <span>{visibleCoverageData.length} zonas comparadas</span>
                    </div>
                  </section>

                  <aside className="coverage-insights-card">
                    <div className="coverage-insights-head">
                      <span className="coverage-insight-icon"><Icon name="note" size={17} /></span>
                      <div>
                        <span>LECTURA EJECUTIVA</span>
                        <h2>Hallazgos del análisis</h2>
                      </div>
                    </div>
                    <div className="coverage-insight-alert">
                      <span>!</span>
                      <div>
                        <strong>Atención en costos de traslado</strong>
                        <p>
                          {visibleCoverageData.filter((item) => item.totalRate > 95).length} zonas
                          superan la tarifa estándar de $95 por visita.
                        </p>
                      </div>
                    </div>
                    <div className="coverage-insight-list">
                      {[...visibleCoverageData]
                        .sort((a, b) => b.totalRate - a.totalRate)
                        .slice(0, 3)
                        .map((item, index) => (
                          <article key={item.zone}>
                            <span className="coverage-rank">{index + 1}</span>
                            <div>
                              <strong>{item.zone}</strong>
                              <span>{item.technicians.join(" · ")}</span>
                              <div className="coverage-mini-bar">
                                <i style={{ width: `${(item.totalRate / 140) * 100}%`, background: item.color }} />
                              </div>
                            </div>
                            <span className="coverage-zone-value">
                              ${item.totalRate}
                              <small>{item.margin}% margen</small>
                            </span>
                          </article>
                        ))}
                    </div>
                    <div className="coverage-recommendation">
                      <span><Icon name="check" size={13} /></span>
                      <p>
                        <strong>Recomendación</strong>
                        Revisa rutas compartidas en zonas con recargos mayores a
                        $25 para proteger el margen operativo.
                      </p>
                    </div>
                  </aside>
                </div>
              </>
            ) : (
              <div className="coverage-empty-state">
                <span><Icon name="map" size={24} /></span>
                <strong>No hay zonas para comparar</strong>
                <p>
                  Selecciona al menos una zona de cobertura o cambia el filtro de
                  técnico para visualizar tarifas y rentabilidad.
                </p>
                <Button onClick={() => {
                  setSelectedCoverageZones(principalCoverageZones)
                  setCoverageTechnician("Todos los técnicos")
                }}>
                  <Icon name="plus" size={15} />
                  Ver zonas principales
                </Button>
              </div>
            )}
          </section>
        )}

        {activeView === "Tarifas" && (
          <section className="content module-content">
            <div className="page-intro">
              <div>
                <span className="page-kicker">ACUERDOS DE SERVICIO</span>
                <p className="page-title">Tarifas & Costos</p>
                <p className="page-subtitle">
                  Revisa la matriz vigente y estima costos antes de asignar un
                  servicio.
                </p>
              </div>
              <div className="synced">
                <span>
                  <Icon name="check" size={12} />
                </span>
                Tarifario vigente · 2025
              </div>
            </div>

            <div className="rates-layout">
              <section className="module-card rate-matrix-card">
                <div className="module-card-head">
                  <div>
                    <p className="section-title">Matriz de costos</p>
                    <span>Valores de soporte técnico por rango horario</span>
                  </div>
                  <label className="provider-picker">
                    <span>Proveedor</span>
                    <SelectField
                      value={currentRateSupplier.name}
                      onChange={(name) => {
                        const nextSupplier =
                          suppliers.find((item) => item.name === name) ??
                          suppliers[0]
                        setRateSupplierId(nextSupplier.id)
                        setSelectedRateIndex(0)
                      }}
                      options={suppliers.map((item) => item.name)}
                    />
                  </label>
                </div>
                <div className="selected-provider">
                  <span
                    className={`supplier-avatar avatar-${currentRateSupplier.id}`}
                  >
                    {currentRateSupplier.initials}
                  </span>
                  <div>
                    <strong>{currentRateSupplier.name}</strong>
                    <span>
                      RUC {currentRateSupplier.ruc} · {currentRateSupplier.city}
                    </span>
                  </div>
                  <Badge tone="green">Convenio activo</Badge>
                </div>
                <div className="rate-matrix">
                  <div className="rate-matrix-head">
                    <span>Rango de atención</span>
                    <span>Nivel de servicio</span>
                    <span>Tarifa base</span>
                  </div>
                  {currentRates.map((rate, index) => (
                    <button
                      type="button"
                      className={selectedRateIndex === index ? "selected" : ""}
                      onClick={() => setSelectedRateIndex(index)}
                      key={rate.range}
                    >
                      <span>
                        <i>
                          <Icon name="check" size={12} />
                        </i>
                        {rate.range}
                      </span>
                      <Badge tone={index < 2 ? "blue" : "slate"}>
                        {rate.response}
                      </Badge>
                      <strong>${rate.cost.toFixed(2)}</strong>
                    </button>
                  ))}
                  <div className="mobilization-row">
                    <span>
                      <Icon name="truck" size={17} />
                      Movilización urbana
                    </span>
                    <span>Por visita técnica</span>
                    <strong>
                      ${mobilizationCosts[rateSupplierId].toFixed(2)}
                    </strong>
                  </div>
                </div>
              </section>

              <aside className="cost-calculator">
                <div className="calculator-head">
                  <span className="metric-icon metric-blue">
                    <Icon name="dollar" size={20} />
                  </span>
                  <div>
                    <p className="section-title">Calculadora rápida</p>
                    <span>Estimación referencial</span>
                  </div>
                </div>
                <div className="calculator-field">
                  <span>Rango de soporte</span>
                  <SelectField
                    value={currentRates[selectedRateIndex].range}
                    onChange={(range) =>
                      setSelectedRateIndex(
                        currentRates.findIndex((item) => item.range === range),
                      )
                    }
                    options={currentRates.map((item) => item.range)}
                  />
                </div>
                <div className="calculator-row">
                  <label className="calculator-field">
                    <span>N.º de servicios</span>
                    <input
                      type="number"
                      min="1"
                      max="20"
                      value={serviceCount}
                      onChange={(event) =>
                        setServiceCount(
                          Math.max(1, Number(event.target.value) || 1),
                        )
                      }
                    />
                  </label>
                  <div className="calculator-field">
                    <span>Movilización</span>
                    <SelectField
                      value={includeMobilization}
                      onChange={setIncludeMobilization}
                      options={["Sí", "No"]}
                    />
                  </div>
                </div>
                <div className="cost-breakdown">
                  <span>
                    Soporte técnico
                    <strong>${supportSubtotal.toFixed(2)}</strong>
                  </span>
                  <span>
                    Movilización
                    <strong>${mobilizationTotal.toFixed(2)}</strong>
                  </span>
                  <div>
                    <span>
                      Total estimado<small>Incluye costos operativos</small>
                    </span>
                    <strong>${supportTotal.toFixed(2)}</strong>
                  </div>
                </div>
                <Button>
                  <Icon name="plus" size={16} />
                  Crear solicitud con esta tarifa
                </Button>
                <p className="calculator-note">
                  El valor final puede variar según cobertura, horario y
                  condiciones del servicio.
                </p>
              </aside>
            </div>
          </section>
        )}

        {activeView === "Agencias" && (
          <section className="content module-content agency-module">
            <div className="page-intro">
              <div>
                <span className="page-kicker">INFRAESTRUCTURA CORPORATIVA</span>
                <p className="page-title">
                  Directorio de Agencias & Puntos de Atención
                </p>
                <p className="page-subtitle">
                  Consulta de infraestructura bancaria, zonas de cobertura y
                  códigos de operación (OP).
                </p>
              </div>
              <div className="consultative-mode">
                <span>
                  <Icon name="eye" size={15} />
                </span>
                Directorio consultivo
              </div>
            </div>

            <div className="agency-client-tabs" role="tablist">
              {agencyClients.map((client) => (
                <button
                  type="button"
                  role="tab"
                  aria-selected={agencyClient === client.name}
                  className={agencyClient === client.name ? "active" : ""}
                  onClick={() => {
                    setAgencyClient(client.name)
                    setSelectedAgencyId(null)
                  }}
                  key={client.name}
                >
                  <span>{client.name}</span>
                  {client.op ? <small>OP: {client.op}</small> : null}
                  {client.name === "Todas las Agencias" && (
                    <strong>{client.count}</strong>
                  )}
                </button>
              ))}
            </div>

            <section className="agency-directory-card">
              <div className="agency-filterbar">
                <TextField
                  compact
                  value={agencyQuery}
                  onChange={setAgencyQuery}
                  placeholder="Buscar agencia por nombre, dirección, código OP o cantón..."
                />
                <SelectField
                  value={agencyProvince}
                  onChange={setAgencyProvince}
                  options={[
                    "Todas las Provincias",
                    "Pichincha",
                    "Guayas",
                    "Galápagos",
                    "Sucumbíos",
                    "Manabí",
                    "Loja",
                  ]}
                />
                <SelectField
                  value={agencyRegion}
                  onChange={setAgencyRegion}
                  options={[
                    "Todas las regiones",
                    "Región Norte",
                    "Región Sur",
                    "Costa",
                    "Sierra",
                  ]}
                />
                <SelectField
                  value={agencyCoverage}
                  onChange={setAgencyCoverage}
                  options={[
                    "Cobertura: Todas",
                    "Dentro de Zona",
                    "Fuera de Zona",
                  ]}
                />
              </div>

              <div
                className={`agency-master-detail ${
                  selectedAgency ? "with-detail" : ""
                }`}
              >
                <div className="agency-table-panel">
                  <div className="agency-table-meta">
                    <div>
                      <strong>Agencias registradas</strong>
                      <span>
                        {filteredAgencies.length} resultados visibles ·{" "}
                        {agencyClient}
                      </span>
                    </div>
                    <Badge tone="slate">Información operativa</Badge>
                  </div>
                  <div className="agency-table-wrap">
                    <table className="agency-table">
                      <thead>
                        <tr>
                          <th>Agencia & Entidad</th>
                          <th>Dirección & Referencia</th>
                          <th>Región / Provincia</th>
                          <th>Tipo de Agencia</th>
                          <th>Cobertura</th>
                          <th>Código OP</th>
                          <th>Acciones</th>
                        </tr>
                      </thead>
                      <tbody>
                        {filteredAgencies.map((agency) => (
                          <tr
                            key={agency.id}
                            className={
                              selectedAgencyId === agency.id
                                ? "selected-row"
                                : ""
                            }
                          >
                            <td>
                              <div className="agency-name-cell">
                                <span
                                  className={`bank-logo bank-${agency.bankShort.toLowerCase()}`}
                                >
                                  {agency.bankShort}
                                </span>
                                <div>
                                  <strong>{agency.name}</strong>
                                  <span>{agency.bank}</span>
                                </div>
                              </div>
                            </td>
                            <td>
                              <div className="agency-address-cell">
                                <strong>
                                  {agency.address}
                                  {copyControl(
                                    `agency-address-${agency.id}`,
                                    `${agency.address} - ${agency.reference}`,
                                    "dirección",
                                  )}
                                </strong>
                                <span>{agency.reference}</span>
                              </div>
                            </td>
                            <td>
                              <div className="agency-pill-stack">
                                <span>{agency.region}</span>
                                <span>{agency.province}</span>
                              </div>
                            </td>
                            <td>
                              <Badge tone="blue">{agency.type}</Badge>
                            </td>
                            <td>
                              <span
                                className={`coverage-status ${
                                  agency.coverage === "Fuera de Cobertura"
                                    ? "outside"
                                    : ""
                                }`}
                              >
                                {agency.coverage}
                              </span>
                            </td>
                            <td>
                              <span className="op-code">
                                OP-{agency.op}
                                {copyControl(
                                  `agency-op-${agency.id}`,
                                  `OP-${agency.op}`,
                                  "código OP",
                                )}
                              </span>
                            </td>
                            <td>
                              <div className="agency-row-actions">
                                <Button
                                  variant="secondary"
                                  onClick={() => setSelectedAgencyId(agency.id)}
                                >
                                  Ver Ficha
                                </Button>
                                <Button
                                  variant="ghost"
                                  ariaLabel="Ver agencia en el mapa"
                                  onClick={() =>
                                    window.open(
                                      `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                                        `${agency.address}, ${agency.canton}, Ecuador`,
                                      )}`,
                                      "_blank",
                                      "noopener,noreferrer",
                                    )
                                  }
                                >
                                  <Icon name="external" size={15} />
                                  Ver Mapa
                                </Button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                    {filteredAgencies.length === 0 && (
                      <div className="empty-state">
                        No encontramos agencias con los filtros seleccionados.
                      </div>
                    )}
                  </div>
                  <div className="agency-table-footer">
                    <span>
                      Directorio sincronizado con la matriz corporativa
                    </span>
                    <span>Actualizado hace 8 min</span>
                  </div>
                </div>

                {selectedAgency && (
                  <aside className="agency-detail-drawer">
                    <div className="agency-drawer-head">
                      <span>FICHA DE AGENCIA</span>
                      <Button
                        variant="icon"
                        ariaLabel="Cerrar ficha"
                        onClick={() => setSelectedAgencyId(null)}
                      >
                        ×
                      </Button>
                    </div>
                    <div className="agency-profile">
                      <span
                        className={`bank-logo bank-logo-large bank-${selectedAgency.bankShort.toLowerCase()}`}
                      >
                        {selectedAgency.bankShort}
                      </span>
                      <div>
                        <Badge tone="green">Agencia operativa</Badge>
                        <p>{selectedAgency.name}</p>
                        <span>{selectedAgency.bank}</span>
                      </div>
                    </div>
                    <div className="agency-op-banner">
                      <span>
                        Código de operación activo
                        <strong>OP-{selectedAgency.op}</strong>
                      </span>
                      {copyControl(
                        `drawer-agency-op-${selectedAgency.id}`,
                        `OP-${selectedAgency.op}`,
                        "código OP",
                      )}
                    </div>
                    <div className="agency-detail-section">
                      <span className="agency-detail-label">
                        Ubicación física
                      </span>
                      <div className="agency-location">
                        <span>
                          <Icon name="map" size={17} />
                        </span>
                        <div>
                          <strong>{selectedAgency.address}</strong>
                          <small>{selectedAgency.reference}</small>
                        </div>
                      </div>
                      <div className="agency-location-tags">
                        <Badge tone="slate">{selectedAgency.canton}</Badge>
                        <Badge tone="blue">{selectedAgency.province}</Badge>
                        <span>{selectedAgency.region}</span>
                      </div>
                    </div>
                    <div className="agency-detail-section">
                      <span className="agency-detail-label">
                        Clasificación operativa
                      </span>
                      <div className="agency-classification">
                        <span>
                          Tipo<strong>{selectedAgency.type}</strong>
                        </span>
                        <span>
                          Cobertura
                          <strong>{selectedAgency.coverage}</strong>
                        </span>
                      </div>
                    </div>
                    <div className="agency-operational-alert">
                      <span>i</span>
                      <p>
                        Para reportar inconsistencias en dirección o
                        geolocalización, contacte al equipo de TI.
                      </p>
                    </div>
                    <div className="agency-drawer-actions">
                      <Button
                        variant="secondary"
                        onClick={() =>
                          copyText(
                            `agency-report-${selectedAgency.id}`,
                            `Agencia: ${selectedAgency.name}\nEntidad: ${selectedAgency.bank}\nCódigo: OP-${selectedAgency.op}\nDirección: ${selectedAgency.address}\nReferencia: ${selectedAgency.reference}\nCantón/Provincia: ${selectedAgency.canton} / ${selectedAgency.province}`,
                          )
                        }
                      >
                        <Icon
                          name={
                            copiedKey === `agency-report-${selectedAgency.id}`
                              ? "check"
                              : "copy"
                          }
                          size={14}
                        />
                        {copiedKey === `agency-report-${selectedAgency.id}`
                          ? "¡Ficha copiada!"
                          : "Copiar Ficha Completa para Reporte"}
                      </Button>
                      <Button
                        onClick={() =>
                          window.open(
                            `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                              `${selectedAgency.address}, ${selectedAgency.canton}, Ecuador`,
                            )}`,
                            "_blank",
                            "noopener,noreferrer",
                          )
                        }
                      >
                        <Icon name="external" size={15} />
                        Abrir Ubicación
                      </Button>
                    </div>
                  </aside>
                )}
              </div>
            </section>
          </section>
        )}

        {activeView === "Inventario de Equipos" && (
          <section className="content module-content inventory-module">
            <div className="page-intro inventory-intro">
              <div>
                <span className="page-kicker">CONTROL DE ACTIVOS & LOGÍSTICA</span>
                <p className="page-title">Inventario & Entrada de Equipos</p>
                <p className="page-subtitle">
                  Registra ingresos de bodega y hardware de contingencia enviado
                  por TEUNO a técnicos regionales.
                </p>
              </div>
              <div className="inventory-session">
                <span><i /> Sesión de registro activa</span>
                <strong>2 equipos en lote</strong>
              </div>
            </div>

            <nav className="inventory-tabs" aria-label="Secciones de inventario">
              {[
                ["Registrar Entrada de Equipos", ""],
                ["Stock Contingencia Regional (Teuno)", "36"],
                ["Historial de Inventario & Kardex", "1,420"],
                ["Salidas & Despachos", "18"],
              ].map(([label, count]) => (
                <button
                  key={label}
                  type="button"
                  className={inventoryTab === label ? "active" : ""}
                  onClick={() => setInventoryTab(label)}
                >
                  <span>{label}</span>
                  {count && <strong>{count}</strong>}
                </button>
              ))}
            </nav>

            <div className="inventory-metrics">
              {[
                ["box", "Equipos Recibidos Hoy", "84", "Registrados desde 08:00", "blue"],
                ["layers", "Stock Contingencia (En Campo)", "36", "Custodia regional TEUNO", "violet"],
                ["note", "Pendientes por Serie", "12", "Requieren validación", "amber"],
                ["truck", "Salidas en Tránsito", "7", "Con guía de despacho", "cyan"],
              ].map(([icon, label, value, note, tone]) => (
                <article key={label}>
                  <span className={`inventory-metric-icon inventory-${tone}`}>
                    <Icon name={icon as IconName} size={18} />
                  </span>
                  <div>
                    <span>{label}</span>
                    <strong>{value}</strong>
                    <small>{note}</small>
                  </div>
                  {tone === "violet" && <i className="inventory-purple-badge">TEUNO</i>}
                </article>
              ))}
            </div>

            {inventoryTab === "Registrar Entrada de Equipos" ? (
              <div className="inventory-workspace">
                <div className="inventory-form-column">
                  <section className="inventory-card reception-card">
                    <div className="inventory-card-heading">
                      <span className="inventory-card-number">01</span>
                      <div>
                        <h2>Datos de Recepción & Logística</h2>
                        <p>Origen, propiedad y responsable de custodia</p>
                      </div>
                    </div>
                    <div className="entry-type-switcher" role="group" aria-label="Tipo de entrada">
                      {["Ingreso Bodega Central", "Contingencia Regional - TEUNO"].map((type) => (
                        <button
                          key={type}
                          type="button"
                          className={entryType === type ? "active" : ""}
                          onClick={() => setEntryType(type)}
                        >
                          <Icon name={type.includes("TEUNO") ? "map" : "building"} size={15} />
                          {type}
                          {type.includes("TEUNO") && <span>TEUNO</span>}
                        </button>
                      ))}
                    </div>
                    <div className="inventory-form-grid">
                      <InventoryField label="Caso Logística / Guía Remisión">
                        <input
                          value={inventoryForm.logisticsCase}
                          onChange={(event) => updateInventoryField("logisticsCase", event.target.value)}
                        />
                      </InventoryField>
                      <InventoryField label="Ticket AKR">
                        <span className="inventory-input-with-icon">
                          <input
                            value={inventoryForm.ticket}
                            onChange={(event) => updateInventoryField("ticket", event.target.value)}
                          />
                          <Icon name="search" size={15} />
                        </span>
                      </InventoryField>
                      <InventoryField
                        label="Propietario del Activo"
                        hint={<span className="owner-hint">TEUNO</span>}
                      >
                        <select
                          value={inventoryForm.owner}
                          onChange={(event) => updateInventoryField("owner", event.target.value)}
                        >
                          <option>TEUNO - Cliente</option>
                          <option>AKROS / Proveedor</option>
                        </select>
                      </InventoryField>
                      <InventoryField label="Fecha de Recepción">
                        <input
                          type="date"
                          value={inventoryForm.receptionDate}
                          onChange={(event) => updateInventoryField("receptionDate", event.target.value)}
                        />
                      </InventoryField>
                      <InventoryField label="Región Operativa">
                        <select
                          value={inventoryForm.region}
                          onChange={(event) => updateInventoryField("region", event.target.value)}
                        >
                          <option>Región Norte</option>
                          <option>Región Costa</option>
                          <option>Región Sur</option>
                          <option>Austro</option>
                        </select>
                      </InventoryField>
                      <InventoryField label="Técnico Custodio Asignado">
                        <select
                          value={inventoryForm.technician}
                          onChange={(event) => updateInventoryField("technician", event.target.value)}
                        >
                          <option>Andrés Sevilla - Cotopaxi</option>
                          <option>María José Paz - Pichincha</option>
                          <option>Carlos Cedeño - Manabí</option>
                          <option>Diego Torres - Azuay</option>
                        </select>
                      </InventoryField>
                    </div>
                  </section>

                  <section className="inventory-card">
                    <div className="inventory-card-heading">
                      <span className="inventory-card-number">02</span>
                      <div>
                        <h2>Especificaciones del Hardware</h2>
                        <p>Descripción técnica y ubicación del activo</p>
                      </div>
                    </div>
                    <div className="inventory-form-grid inventory-hardware-grid">
                      <InventoryField label="Tipo de Equipo">
                        <select value={inventoryForm.equipmentType} onChange={(event) => updateInventoryField("equipmentType", event.target.value)}>
                          <option>Router</option><option>Switch</option><option>Access Point</option><option>UPS</option>
                        </select>
                      </InventoryField>
                      <InventoryField label="Marca">
                        <input value={inventoryForm.brand} onChange={(event) => updateInventoryField("brand", event.target.value)} />
                      </InventoryField>
                      <InventoryField label="Modelo">
                        <input value={inventoryForm.model} onChange={(event) => updateInventoryField("model", event.target.value)} />
                      </InventoryField>
                      <InventoryField label="Cantidad">
                        <input type="number" min="1" value={inventoryForm.quantity} onChange={(event) => updateInventoryField("quantity", event.target.value)} />
                      </InventoryField>
                      <InventoryField label="Ubicación / Caja">
                        <input value={inventoryForm.location} onChange={(event) => updateInventoryField("location", event.target.value)} />
                      </InventoryField>
                      <InventoryField label="Estado de Inventario">
                        <select value={inventoryForm.status} onChange={(event) => updateInventoryField("status", event.target.value)}>
                          <option>En Custodia - Contingencia</option>
                          <option>Disponible en Bodega</option>
                          <option>En revisión técnica</option>
                        </select>
                      </InventoryField>
                    </div>
                  </section>

                  <section className="inventory-card">
                    <div className="inventory-card-heading">
                      <span className="inventory-card-number">03</span>
                      <div>
                        <h2>Identificación & Control Bancario</h2>
                        <p>Serialización y trazabilidad para Banco Pichincha</p>
                      </div>
                    </div>
                    <div className="inventory-control-grid">
                      <div className="inventory-control-block">
                        <div className="toggle-row">
                          <span>¿Requiere Número de Serie?</span>
                          <button
                            type="button"
                            className={`toggle ${requiresSerial ? "on" : ""}`}
                            onClick={() => setRequiresSerial((current) => !current)}
                            aria-pressed={requiresSerial}
                          ><i /></button>
                        </div>
                        <InventoryField label="Número de Serie">
                          <span className="inventory-copy-input">
                            <input disabled={!requiresSerial} value={inventoryForm.serial} onChange={(event) => updateInventoryField("serial", event.target.value)} />
                            {copyControl("inventory-serial", inventoryForm.serial, "serie")}
                          </span>
                        </InventoryField>
                      </div>
                      <InventoryField label="Localidad">
                        <input value={inventoryForm.locality} onChange={(event) => updateInventoryField("locality", event.target.value)} />
                      </InventoryField>
                      <div className="inventory-control-block">
                        <div className="toggle-row">
                          <span>¿Código Banco Pichincha?</span>
                          <button
                            type="button"
                            className={`toggle ${requiresBankCode ? "on" : ""}`}
                            onClick={() => setRequiresBankCode((current) => !current)}
                            aria-pressed={requiresBankCode}
                          ><i /></button>
                        </div>
                        <InventoryField label="Código del Banco">
                          <span className="inventory-copy-input">
                            <input disabled={!requiresBankCode} value={inventoryForm.bankCode} onChange={(event) => updateInventoryField("bankCode", event.target.value)} />
                            {copyControl("inventory-bank-code", inventoryForm.bankCode, "código banco")}
                          </span>
                        </InventoryField>
                      </div>
                    </div>
                  </section>
                </div>

                <aside className="inventory-batch-panel">
                  <div className="batch-panel-head">
                    <div>
                      <span>SESIÓN ACTUAL</span>
                      <h2>Lote por Registrar</h2>
                    </div>
                    <strong>2</strong>
                  </div>
                  <div className="batch-progress">
                    <span><i /> Datos del lote validados</span>
                    <small>Listo para guardar</small>
                  </div>
                  <div className="batch-list">
                    <article className="batch-item">
                      <div className="batch-item-top">
                        <span className="batch-device-icon"><Icon name="box" size={18} /></span>
                        <div>
                          <strong>Router Cisco ISR 4331</strong>
                          <span>Equipo de contingencia regional</span>
                        </div>
                        <button type="button" className="batch-more" aria-label="Más opciones"><Icon name="more" size={17} /></button>
                      </div>
                      <div className="batch-serial">
                        <span>SN-9832749</span>
                        <button type="button" onClick={() => copyText("batch-router", "SN-9832749")}>
                          <Icon name={copiedKey === "batch-router" ? "check" : "copy"} size={12} />
                          {copiedKey === "batch-router" ? "Copiado" : "Copiar"}
                        </button>
                      </div>
                      <div className="batch-tags">
                        <span className="batch-owner-teuno">Propiedad: TEUNO</span>
                        <span className="batch-custody"><Icon name="users" size={12} /> Andrés Sevilla (Región Norte)</span>
                      </div>
                    </article>

                    <article className="batch-item">
                      <div className="batch-item-top">
                        <span className="batch-device-icon blue"><Icon name="layers" size={18} /></span>
                        <div>
                          <strong>Switch HP Aruba</strong>
                          <span>Inventario estándar de bodega</span>
                        </div>
                        <button type="button" className="batch-more" aria-label="Más opciones"><Icon name="more" size={17} /></button>
                      </div>
                      <div className="batch-serial">
                        <span>SN-883921</span>
                        <button type="button" onClick={() => copyText("batch-switch", "SN-883921")}>
                          <Icon name={copiedKey === "batch-switch" ? "check" : "copy"} size={12} />
                          {copiedKey === "batch-switch" ? "Copiado" : "Copiar"}
                        </button>
                      </div>
                      <div className="batch-tags">
                        <span className="batch-owner-central">Bodega Central</span>
                        <span className="batch-custody"><Icon name="box" size={12} /> Caja 03-A</span>
                      </div>
                    </article>
                  </div>
                  <div className="batch-actions">
                    <Button variant="secondary"><Icon name="truck" size={15} /> Preparar Salida de Equipos <span>→</span></Button>
                    <Button><Icon name="check" size={15} /> Guardar Registro en Base de Datos</Button>
                    <Button variant="ghost"><Icon name="download" size={15} /> Exportar Lote actual</Button>
                  </div>
                  <p className="batch-footnote">
                    Los registros de contingencia quedarán vinculados al custodio
                    y visibles en el Kardex regional.
                  </p>
                </aside>
              </div>
            ) : (
              <div className="inventory-secondary-view">
                <span className="metric-icon metric-blue"><Icon name="layers" size={22} /></span>
                <strong>{inventoryTab}</strong>
                <p>Consulta disponible desde esta navegación. Selecciona “Registrar Entrada de Equipos” para volver al formulario.</p>
              </div>
            )}
          </section>
        )}

        {!["Proveedores", "Técnicos & Remotos", "Zonas de Cobertura", "Tarifas", "Agencias", "Inventario de Equipos"].includes(
          activeView,
        ) && (
          <section className="content module-content">
            <div className="page-intro">
              <div>
                <span className="page-kicker">GESTIÓN OPERATIVA</span>
                <p className="page-title">{activeView}</p>
                <p className="page-subtitle">
                  Este módulo está preparado para la siguiente fase de
                  configuración.
                </p>
              </div>
            </div>
            <div className="module-placeholder">
              <span className="metric-icon metric-blue">
                <Icon
                  name={
                    navItems.find((item) => item.label === activeView)?.icon ??
                    "layers"
                  }
                  size={22}
                />
              </span>
              <strong>{activeView}</strong>
              <span>La navegación del módulo ya está habilitada.</span>
            </div>
          </section>
        )}

        {previewOpen && (
          <div
            className="pdf-modal-backdrop"
            role="presentation"
            onMouseDown={() => setPreviewOpen(false)}
          >
            <section
              className="pdf-modal"
              role="dialog"
              aria-modal="true"
              aria-label="Previsualización del permiso mensual"
              onMouseDown={(event) => event.stopPropagation()}
            >
              <div className="pdf-modal-head">
                <div>
                  <span className="pdf-badge">
                    <Icon name="file" size={18} />
                    <small>PDF</small>
                  </span>
                  <span>
                    <strong>{permitFile.name}</strong>
                    <small>Vista previa · Página 1 de 14</small>
                  </span>
                </div>
                <Button
                  variant="icon"
                  ariaLabel="Cerrar vista previa"
                  onClick={() => setPreviewOpen(false)}
                >
                  ×
                </Button>
              </div>
              <div className="pdf-preview-page">
                <div className="preview-brand">BANCO PICHINCHA · TEUNO</div>
                <strong>PERMISO NACIONAL DE ACCESO</strong>
                <span>Personal técnico autorizado · Octubre 2026</span>
                <div className="preview-lines">
                  <i />
                  <i />
                  <i />
                  <i />
                  <i />
                </div>
              </div>
              <div className="pdf-modal-footer">
                <span>2.4 MB · Documento vigente</span>
                <Button variant="secondary">
                  <Icon name="download" size={15} />
                  Descargar PDF
                </Button>
              </div>
            </section>
          </div>
        )}
      </main>
    </div>
  )
}
