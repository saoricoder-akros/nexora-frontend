import { useMemo, useState } from "react"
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
import { Icon, type IconName } from "../../shared/components/Icon"
import { Button } from "../../shared/components/Button"
import PageIntro from "../../shared/components/PageIntro"
import CoverageTooltip from "./components/CoverageTooltip"
import {
  coverageZoneData,
  coverageTechnicians,
  principalCoverageZones,
} from "./data"

export default function CoberturasPage() {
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

  const toggleCoverageZone = (zone: string) => {
    setSelectedCoverageZones((current) => {
      if (current.includes(zone)) return current.filter((item) => item !== zone)
      if (current.length >= 5) return current
      return [...current, zone]
    })
  }

  return (
          <section className="content module-content coverage-analysis">
            <PageIntro
              kicker="INTELIGENCIA OPERATIVA"
              title="Análisis de Tarifas por Zona de Cobertura"
              subtitle="Compara el costo operativo, recargos por traslado y margen de ganancia entre distintas zonas geográficas y sus técnicos asignados."
              meta={<>
              <div className="coverage-updated">
                <span><i /> Datos actualizados</span>
                <strong>Hoy, 10:42</strong>
              </div>
              </>}
            />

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
  )
}
