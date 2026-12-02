import { useState } from "react"
import { Icon } from "../../shared/components/Icon"
import { Button } from "../../shared/components/Button"
import { TextField } from "../../shared/components/TextField"
import { SelectField } from "../../shared/components/SelectField"
import { Badge } from "../../shared/components/Badge"
import PageIntro from "../../shared/components/PageIntro"
import { useCopyControl } from "../../shared/hooks/useCopyControl"
import { technicians } from "./data"

export default function TecnicosPage() {
  const [technicianMode, setTechnicianMode] = useState("Campo")
  const [technicianQuery, setTechnicianQuery] = useState("")
  const [technicianProvince, setTechnicianProvince] =
    useState("Todas las provincias")
  const [technicianHierarchy, setTechnicianHierarchy] = useState("Todos")
  const [technicianContractor, setTechnicianContractor] = useState(
    "Todos los contratistas",
  )
  const [technicianRestriction, setTechnicianRestriction] = useState(
    "Filtrar por restricción: Todos",
  )
  const [directoryView, setDirectoryView] = useState<"cards" | "table">("cards")
  const [previewOpen, setPreviewOpen] = useState(false)
  const [permitFile, setPermitFile] = useState({
    name: "Permiso_Nacional_Acceso_Octubre_2026_v3.pdf",
    meta: "Última versión subida: 24 Oct 2026, 09:30 AM por B. Rodríguez",
    detail: "2.4 MB • 14 páginas",
  })
  const { copiedKey, copyText, copyControl } = useCopyControl()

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

  return (
    <>
          <section className="content module-content field-operations">
            <PageIntro
              kicker="OPERACIONES DE CAMPO"
              title="Gestión de Técnicos & Soporte Remoto"
              subtitle="Control de cuadrillas de campo, contratistas terceros y soporte especializado Teuno."
              meta={<>
              <div className="consultative-mode">
                <span>
                  <Icon name="eye" size={15} />
                </span>
                Modo consulta operativa
              </div>
              </>}
            />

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
    </>
  )
}
