import { useState } from "react"
import { Icon } from "../../shared/components/Icon"
import { Button } from "../../shared/components/Button"
import { SelectField } from "../../shared/components/SelectField"
import { Badge } from "../../shared/components/Badge"
import PageIntro from "../../shared/components/PageIntro"
import {
  suppliers,
  supplierRates,
  mobilizationCosts,
} from "../../shared/data/suppliers"

export default function TarifasPage() {
  const [rateSupplierId, setRateSupplierId] = useState(1)
  const [selectedRateIndex, setSelectedRateIndex] = useState(0)
  const [includeMobilization, setIncludeMobilization] = useState("Sí")
  const [serviceCount, setServiceCount] = useState(1)

  const currentRateSupplier =
    suppliers.find((item) => item.id === rateSupplierId) ?? suppliers[0]
  const currentRates = supplierRates[rateSupplierId]
  const supportSubtotal = currentRates[selectedRateIndex].cost * serviceCount
  const mobilizationTotal =
    includeMobilization === "Sí"
      ? mobilizationCosts[rateSupplierId] * serviceCount
      : 0
  const supportTotal = supportSubtotal + mobilizationTotal

  return (
          <section className="content module-content">
            <PageIntro
              kicker="ACUERDOS DE SERVICIO"
              title="Tarifas & Costos"
              subtitle="Revisa la matriz vigente y estima costos antes de asignar un servicio."
              meta={<>
              <div className="synced">
                <span>
                  <Icon name="check" size={12} />
                </span>
                Tarifario vigente · 2025
              </div>
              </>}
            />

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
  )
}
