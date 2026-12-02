import { useState, type ComponentType } from "react"
import { Icon, type IconName } from "../shared/components/Icon"
import { Button } from "../shared/components/Button"
import { TextField } from "../shared/components/TextField"
import ProveedoresPage from "../modules/proveedores/ProveedoresPage"
import TecnicosPage from "../modules/tecnicos/TecnicosPage"
import CoberturasPage from "../modules/coberturas/CoberturasPage"
import TarifasPage from "../modules/tarifas/TarifasPage"
import AgenciasPage from "../modules/agencias/AgenciasPage"
import InventarioPage from "../modules/inventario/InventarioPage"

export type ViewName =
  | "Proveedores"
  | "Técnicos & Remotos"
  | "Zonas de Cobertura"
  | "Tarifas"
  | "Agencias"
  | "Inventario de Equipos"

const navItems: { label: ViewName; icon: IconName }[] = [
  { label: "Proveedores", icon: "building" },
  { label: "Técnicos & Remotos", icon: "users" },
  { label: "Zonas de Cobertura", icon: "map" },
  { label: "Tarifas", icon: "dollar" },
  { label: "Agencias", icon: "store" },
  { label: "Inventario de Equipos", icon: "box" },
]

const modules: Record<ViewName, ComponentType> = {
  Proveedores: ProveedoresPage,
  "Técnicos & Remotos": TecnicosPage,
  "Zonas de Cobertura": CoberturasPage,
  Tarifas: TarifasPage,
  Agencias: AgenciasPage,
  "Inventario de Equipos": InventarioPage,
}

export default function MainLayout() {
  const [activeView, setActiveView] = useState<ViewName>("Zonas de Cobertura")
  const [role, setRole] = useState("Coordinador / Admin")
  const [query, setQuery] = useState("")

  const visibleNavItems = navItems.filter(
    (item) =>
      role !== "Técnico" ||
      !["Tarifas", "Zonas de Cobertura"].includes(item.label),
  )

  const changeRole = (nextRole: string) => {
    setRole(nextRole)
    if (
      nextRole === "Técnico" &&
      ["Tarifas", "Zonas de Cobertura"].includes(activeView)
    ) {
      setActiveView("Técnicos & Remotos")
    }
  }

  const Page = modules[activeView]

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

        <Page />
      </main>
    </div>
  )
}
