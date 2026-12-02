import { useState } from "react"
import { Icon } from "../../shared/components/Icon"
import { Button } from "../../shared/components/Button"
import { TextField } from "../../shared/components/TextField"
import { SelectField } from "../../shared/components/SelectField"
import { Badge } from "../../shared/components/Badge"
import PageIntro from "../../shared/components/PageIntro"
import { useCopyControl } from "../../shared/hooks/useCopyControl"
import { agencies, agencyClients } from "./data"

export default function AgenciasPage() {
  const [agencyClient, setAgencyClient] = useState("Banco Pichincha")
  const [agencyQuery, setAgencyQuery] = useState("")
  const [agencyProvince, setAgencyProvince] = useState("Todas las Provincias")
  const [agencyRegion, setAgencyRegion] = useState("Todas las regiones")
  const [agencyCoverage, setAgencyCoverage] = useState("Cobertura: Todas")
  const [selectedAgencyId, setSelectedAgencyId] = useState<number | null>(null)
  const { copiedKey, copyText, copyControl } = useCopyControl()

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

  return (
          <section className="content module-content agency-module">
            <PageIntro
              kicker="INFRAESTRUCTURA CORPORATIVA"
              title="Directorio de Agencias & Puntos de Atención"
              subtitle="Consulta de infraestructura bancaria, zonas de cobertura y códigos de operación (OP)."
              meta={<>
              <div className="consultative-mode">
                <span>
                  <Icon name="eye" size={15} />
                </span>
                Directorio consultivo
              </div>
              </>}
            />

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
  )
}
