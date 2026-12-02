import { useMemo, useState } from "react"
import { Icon } from "../../shared/components/Icon"
import { Button } from "../../shared/components/Button"
import { TextField } from "../../shared/components/TextField"
import { SelectField } from "../../shared/components/SelectField"
import { Badge } from "../../shared/components/Badge"
import PageIntro from "../../shared/components/PageIntro"
import { useCopyControl } from "../../shared/hooks/useCopyControl"
import { suppliers } from "../../shared/data/suppliers"
import { supplierCoverageZones, metrics } from "./data"
import SupplierDetailDrawer from "./components/SupplierDetailDrawer"

export default function ProveedoresPage() {
  const [tableQuery, setTableQuery] = useState("")
  const [city, setCity] = useState("Todas las ciudades")
  const [selectedId, setSelectedId] = useState(1)
  const [drawerOpen, setDrawerOpen] = useState(true)
  const [coverageQuery, setCoverageQuery] = useState("")
  const { copyControl } = useCopyControl()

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

  return (
          <section className="content">
            <PageIntro
              kicker="DIRECTORIO OPERATIVO"
              title="Proveedores & Logística"
              subtitle="Administra la red operativa, coberturas y acuerdos de servicio."
              meta={<>
              <div className="synced">
                <span>
                  <Icon name="check" size={12} />
                </span>
                Sincronizado hace 4 min
              </div>
              </>}
            />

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
                <SupplierDetailDrawer
                  supplier={supplier}
                  filteredCoverageZones={filteredCoverageZones}
                  coverageQuery={coverageQuery}
                  onCoverageQuery={setCoverageQuery}
                  onClose={() => setDrawerOpen(false)}
                  copyControl={copyControl}
                />
              )}
            </div>
          </section>
  )
}
