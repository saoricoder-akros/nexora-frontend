import { useState } from "react"
import { Icon, type IconName } from "../../shared/components/Icon"
import { Button } from "../../shared/components/Button"
import PageIntro from "../../shared/components/PageIntro"
import { useCopyControl } from "../../shared/hooks/useCopyControl"
import InventoryField from "./components/InventoryField"

export default function InventarioPage() {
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
  const { copiedKey, copyText, copyControl } = useCopyControl()

  const updateInventoryField = (
    field: keyof typeof inventoryForm,
    value: string,
  ) => {
    setInventoryForm((current) => ({ ...current, [field]: value }))
  }

  return (
          <section className="content module-content inventory-module">
            <PageIntro className="inventory-intro"
              kicker="CONTROL DE ACTIVOS & LOGÍSTICA"
              title="Inventario & Entrada de Equipos"
              subtitle="Registra ingresos de bodega y hardware de contingencia enviado por TEUNO a técnicos regionales."
              meta={<>
              <div className="inventory-session">
                <span><i /> Sesión de registro activa</span>
                <strong>2 equipos en lote</strong>
              </div>
              </>}
            />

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
  )
}
