import { useMemo, useState } from "react"
import { Icon } from "../../../shared/components/Icon"
import { SelectField } from "../../../shared/components/SelectField"
import type { CantonRate, ProvinceCoverage, ServiceProvider } from "../types"

interface CoveragePanelProps {
  providers: ServiceProvider[]
  providerId: number
  onProviderChange: (id: number) => void
  provinces: ProvinceCoverage[]
  provinceName: string
  onProvinceChange: (name: string) => void
  cantons: CantonRate[]
  selectedCanton: string
  onSelectCanton: (canton: string) => void
}

export default function CoveragePanel({
  providers,
  providerId,
  onProviderChange,
  provinces,
  provinceName,
  onProvinceChange,
  cantons,
  selectedCanton,
  onSelectCanton,
}: CoveragePanelProps) {
  const [cantonQuery, setCantonQuery] = useState("")

  const provider = providers.find((p) => p.id === providerId) ?? providers[0]
  const province =
    provinces.find((p) => p.province === provinceName) ?? provinces[0]

  const filteredCantons = useMemo(() => {
    const q = cantonQuery.trim().toLowerCase()
    if (!q) return cantons
    return cantons.filter((c) => c.canton.toLowerCase().includes(q))
  }, [cantons, cantonQuery])

  return (
    <section className="module-card h-full flex flex-col">
      <div className="module-card-head">
        <div>
          <p className="section-title">Proveedor &amp; Cobertura</p>
          <span>Cobertura geográfica y costos de movilización</span>
        </div>
        <span className="badge badge-green">Convenio activo</span>
      </div>

      <div className="selected-provider">
        <span className={`supplier-avatar avatar-${provider.id}`}>
          {provider.initials}
        </span>
        <div className="min-w-0">
          <strong>{provider.name}</strong>
          <span>
            {provider.ruc} · Sede base: {provider.baseCity}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2.5 px-4 pt-3">
        <label className="cascade-field">
          <span>
            <Icon name="building" size={12} /> Proveedor
          </span>
          <SelectField
            value={provider.name}
            onChange={(name) => {
              const next = providers.find((p) => p.name === name) ?? providers[0]
              onProviderChange(next.id)
            }}
            options={providers.map((p) => p.name)}
          />
        </label>
        <label className="cascade-field">
          <span>
            <Icon name="map" size={12} /> Provincia
          </span>
          <SelectField
            value={province?.province ?? ""}
            onChange={onProvinceChange}
            options={provinces.map((p) => p.province)}
          />
        </label>
      </div>

      <div className="px-4 pt-3 pb-1 flex items-center justify-between">
        <span className="cascade-field-label">
          Cantones · {province?.province}
        </span>
        <span className="text-[9px] text-slate-400">
          {filteredCantons.length} de {cantons.length}
        </span>
      </div>

      <div className="px-4 pb-2">
        <div className="canton-search">
          <Icon name="search" size={13} />
          <input
            type="text"
            placeholder="Buscar cantón…"
            value={cantonQuery}
            onChange={(e) => setCantonQuery(e.target.value)}
          />
        </div>
      </div>

      <div className="canton-list flex-1 overflow-y-auto px-2 pb-3">
        {filteredCantons.length === 0 && (
          <p className="px-3 py-6 text-center text-[10px] text-slate-400">
            Sin cantones que coincidan con la búsqueda.
          </p>
        )}
        {filteredCantons.map((item) => {
          const isLocal = item.mobilization === 0
          const isSelected = item.canton === selectedCanton
          return (
            <button
              type="button"
              key={item.canton}
              onClick={() => onSelectCanton(item.canton)}
              className={`canton-item ${isSelected ? "selected" : ""}`}
            >
              <span className="canton-name">{item.canton}</span>
              <span className="canton-item-cost">
                <span
                  className={`badge-dot ${isLocal ? "" : "badge-dot-amber"}`}
                />
                <strong>${item.mobilization.toFixed(2)}</strong>
                <span className="canton-item-tag">
                  {isLocal ? "Local" : "Traslado"}
                </span>
              </span>
            </button>
          )
        })}
      </div>
    </section>
  )
}
