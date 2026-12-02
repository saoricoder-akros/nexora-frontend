import type { ReactNode } from "react"
import { Icon } from "../../../shared/components/Icon"
import { Button } from "../../../shared/components/Button"
import { Badge } from "../../../shared/components/Badge"
import { TextField } from "../../../shared/components/TextField"
import DetailDrawer from "../../../shared/components/DetailDrawer"
import { suppliers } from "../../../shared/data/suppliers"
import { supplierCoverageZones } from "../data"

type Supplier = (typeof suppliers)[number]
type CoverageZone = { city: string; province: string }

export default function SupplierDetailDrawer({
  supplier,
  filteredCoverageZones,
  coverageQuery,
  onCoverageQuery,
  onClose,
  copyControl,
}: {
  supplier: Supplier
  filteredCoverageZones: CoverageZone[]
  coverageQuery: string
  onCoverageQuery: (value: string) => void
  onClose: () => void
  copyControl: (key: string, value: string, label: string) => ReactNode
}) {
  return (
    <DetailDrawer
      label="DETALLE DEL PROVEEDOR"
      id={`ID-${String(supplier.id).padStart(4, "0")}`}
      onClose={onClose}
    >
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
                      onChange={onCoverageQuery}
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
    </DetailDrawer>
  )
}
