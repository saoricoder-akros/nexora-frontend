import { useMemo, useState } from "react"
import { Icon } from "../../shared/components/Icon"
import { Button } from "../../shared/components/Button"
import PageIntro from "../../shared/components/PageIntro"
import {
  comparisonMetrics,
  comparisonValue,
  geographicCoverageData,
  type ComparisonMetricKey,
  type ComparisonProvider,
} from "./data"

const COVERAGE_SECTIONS = [
  "Sección 1",
  "Sección 2",
  "Sección 3",
  "Galápagos",
  "Ver Todas las Zonas",
]

export default function CoberturasPage() {
  const [coverageSection, setCoverageSection] = useState("Sección 1")
  const [coverageProvince, setCoverageProvince] = useState("Guayas")
  const [coverageCanton, setCoverageCanton] = useState("Empalme")
  const [cantonSearch, setCantonSearch] = useState("")
  const [selectedComparisonProviderIds, setSelectedComparisonProviderIds] =
    useState(["mega", "jaqueline", "akros"])
  const [comparisonRange, setComparisonRange] = useState<
    "all" | ComparisonMetricKey
  >("all")

  const sectionCoverageData = useMemo(
    () =>
      coverageSection === "Ver Todas las Zonas"
        ? geographicCoverageData
        : geographicCoverageData.filter(
            (location) => location.section === coverageSection,
          ),
    [coverageSection],
  )
  const coverageProvinces = Array.from(
    new Set(sectionCoverageData.map((location) => location.province)),
  )
  const activeCoverageProvince = coverageProvinces.includes(coverageProvince)
    ? coverageProvince
    : coverageProvinces[0]
  const coverageCantons = sectionCoverageData.filter(
    (location) =>
      location.province === activeCoverageProvince &&
      location.canton.toLowerCase().includes(cantonSearch.toLowerCase()),
  )
  const selectedCoverageLocation =
    sectionCoverageData.find(
      (location) =>
        location.province === activeCoverageProvince &&
        location.canton === coverageCanton,
    ) ??
    sectionCoverageData.find(
      (location) => location.province === activeCoverageProvince,
    ) ??
    sectionCoverageData[0]
  const selectedComparisonProviders = (
    selectedCoverageLocation?.providers ?? []
  ).filter((provider) => selectedComparisonProviderIds.includes(provider.id))
  const visibleComparisonProviders = selectedComparisonProviders.length
    ? selectedComparisonProviders
    : (selectedCoverageLocation?.providers ?? []).slice(0, 3)
  const visibleComparisonMetrics =
    comparisonRange === "all"
      ? comparisonMetrics
      : comparisonMetrics.filter((metric) => metric.key === comparisonRange)
  const bestComparisonProvider =
    [...visibleComparisonProviders].sort((first, second) => {
      const score = (provider: ComparisonProvider) =>
        comparisonRange === "all"
          ? provider.mobilization + provider.rates[0] + provider.rates[1]
          : comparisonValue(provider, comparisonRange)
      return score(first) - score(second)
    })[0] ?? null
  const maxComparisonValue = Math.max(
    1,
    ...visibleComparisonProviders.flatMap((provider) =>
      visibleComparisonMetrics.map((metric) =>
        comparisonValue(provider, metric.key),
      ),
    ),
  )

  const selectCoverageLocation = (
    section: string,
    province: string,
    canton: string,
  ) => {
    const location = geographicCoverageData.find(
      (item) =>
        (section === "Ver Todas las Zonas" || item.section === section) &&
        item.province === province &&
        item.canton === canton,
    )
    setCoverageProvince(province)
    setCoverageCanton(canton)
    setCantonSearch("")
    setSelectedComparisonProviderIds(
      (location?.providers ?? []).slice(0, 3).map((provider) => provider.id),
    )
  }

  const changeCoverageSection = (section: string) => {
    const firstLocation =
      section === "Ver Todas las Zonas"
        ? geographicCoverageData[0]
        : geographicCoverageData.find((item) => item.section === section)
    setCoverageSection(section)
    if (firstLocation) {
      selectCoverageLocation(
        section,
        firstLocation.province,
        firstLocation.canton,
      )
    }
  }

  const toggleComparisonProvider = (providerId: string) => {
    setSelectedComparisonProviderIds((current) => {
      if (current.includes(providerId)) {
        return current.length === 1
          ? current
          : current.filter((id) => id !== providerId)
      }
      return current.length >= 3 ? current : [...current, providerId]
    })
  }

  return (
    <section className="content module-content coverage-comparison-module">
      <PageIntro
        className="coverage-comparison-intro"
        kicker="RED GEOGRÁFICA"
        title="Zonas de Cobertura"
        subtitle="Selecciona una región, provincia y cantón para comparar tarifas y movilización entre proveedores disponibles."
        meta={
          <div className="coverage-selection-summary">
            <span>
              <i /> Selección activa
            </span>
            <strong>
              {selectedCoverageLocation?.canton}, {activeCoverageProvince}
            </strong>
          </div>
        }
      />

      <nav className="coverage-section-tabs" aria-label="Secciones regionales">
        {COVERAGE_SECTIONS.map((section) => (
          <button
            key={section}
            type="button"
            className={coverageSection === section ? "active" : ""}
            onClick={() => changeCoverageSection(section)}
          >
            {section === "Galápagos" && <Icon name="map" size={14} />}
            {section}
            {section !== "Ver Todas las Zonas" && (
              <span>
                {
                  geographicCoverageData.filter(
                    (item) => item.section === section,
                  ).length
                }
              </span>
            )}
          </button>
        ))}
      </nav>

      <div className="coverage-comparison-workspace">
        <section className="coverage-cascade-card">
          <div className="coverage-cascade-head">
            <div>
              <span>NAVEGACIÓN EN CASCADA</span>
              <strong>Define la ubicación de atención</strong>
            </div>
            <span className="coverage-cascade-path">
              {activeCoverageProvince}
              <Icon name="chevron" size={11} />
              {selectedCoverageLocation?.canton}
            </span>
          </div>

          <div className="coverage-cascade-columns">
            <div className="coverage-cascade-step provinces-step">
              <div className="coverage-step-head">
                <span>1</span>
                <div>
                  <strong>Provincias</strong>
                  <small>{coverageProvinces.length} disponibles</small>
                </div>
              </div>
              <div className="coverage-step-list">
                {coverageProvinces.map((province) => {
                  const provinceLocations = sectionCoverageData.filter(
                    (item) => item.province === province,
                  )
                  return (
                    <button
                      key={province}
                      type="button"
                      className={activeCoverageProvince === province ? "active" : ""}
                      onClick={() => {
                        const first = provinceLocations[0]
                        if (first)
                          selectCoverageLocation(
                            coverageSection,
                            province,
                            first.canton,
                          )
                      }}
                    >
                      <span>
                        {province}
                        <small>{provinceLocations.length} cantones</small>
                      </span>
                      <Icon name="chevron" size={13} />
                    </button>
                  )
                })}
              </div>
            </div>

            <div className="coverage-cascade-step cantons-step">
              <div className="coverage-step-head">
                <span>2</span>
                <div>
                  <strong>Cantones</strong>
                  <small>{activeCoverageProvince}</small>
                </div>
              </div>
              <label className="coverage-canton-search">
                <Icon name="search" size={13} />
                <input
                  value={cantonSearch}
                  onChange={(event) => setCantonSearch(event.target.value)}
                  placeholder="Buscar cantón..."
                />
              </label>
              <div className="coverage-step-list">
                {coverageCantons.map((location) => (
                  <button
                    key={location.canton}
                    type="button"
                    className={
                      selectedCoverageLocation?.canton === location.canton
                        ? "active"
                        : ""
                    }
                    onClick={() =>
                      selectCoverageLocation(
                        coverageSection,
                        location.province,
                        location.canton,
                      )
                    }
                  >
                    <span>
                      {location.canton}
                      <small>{location.providers.length} proveedores</small>
                    </span>
                    {selectedCoverageLocation?.canton === location.canton ? (
                      <Icon name="check" size={13} />
                    ) : (
                      <Icon name="chevron" size={13} />
                    )}
                  </button>
                ))}
                {coverageCantons.length === 0 && (
                  <span className="coverage-step-empty">Sin resultados</span>
                )}
              </div>
            </div>

            <div className="coverage-cascade-step providers-step">
              <div className="coverage-step-head">
                <span>3</span>
                <div>
                  <strong>Proveedores</strong>
                  <small>Compara hasta 3</small>
                </div>
              </div>
              <div className="coverage-provider-counter">
                <span>{visibleComparisonProviders.length} seleccionados</span>
                <small>Comparación automática</small>
              </div>
              <div className="coverage-provider-options">
                {(selectedCoverageLocation?.providers ?? []).map(
                  (provider, index) => {
                    const selected = selectedComparisonProviderIds.includes(
                      provider.id,
                    )
                    return (
                      <button
                        key={`${provider.id}-${index}`}
                        type="button"
                        className={selected ? "selected" : ""}
                        onClick={() => toggleComparisonProvider(provider.id)}
                      >
                        <span className="coverage-provider-check">
                          {selected && <Icon name="check" size={11} />}
                        </span>
                        <span
                          className={`coverage-compare-avatar avatar-${index + 1}`}
                        >
                          {provider.initials}
                        </span>
                        <span className="coverage-provider-option-copy">
                          <strong>{provider.shortName}</strong>
                          <small>
                            Movilización ${provider.mobilization.toFixed(2)}
                          </small>
                        </span>
                      </button>
                    )
                  },
                )}
              </div>
              <p className="coverage-provider-help">
                <Icon name="check" size={11} /> Selecciona al menos un proveedor
              </p>
            </div>
          </div>
        </section>

        <section className="coverage-comparison-card">
          <div className="coverage-comparison-head">
            <div>
              <span>COMPARATIVA DE TARIFAS</span>
              <h2>
                {selectedCoverageLocation?.canton}, {activeCoverageProvince}
              </h2>
            </div>
            {bestComparisonProvider && (
              <div className="coverage-recommendation-badge">
                <span>
                  <Icon name="check" size={12} />
                </span>
                <div>
                  <small>
                    MEJOR OPCIÓN (
                    {comparisonRange === "all"
                      ? "0–4H"
                      : comparisonMetrics
                          .find((metric) => metric.key === comparisonRange)
                          ?.label.toUpperCase()}
                    )
                  </small>
                  <strong>{bestComparisonProvider.shortName}</strong>
                </div>
              </div>
            )}
          </div>

          <div className="coverage-range-filter">
            <span>VISUALIZAR</span>
            <div>
              <button
                type="button"
                className={comparisonRange === "all" ? "active" : ""}
                onClick={() => setComparisonRange("all")}
              >
                Todos los rangos
              </button>
              {comparisonMetrics.map((metric) => (
                <button
                  key={metric.key}
                  type="button"
                  className={comparisonRange === metric.key ? "active" : ""}
                  onClick={() => setComparisonRange(metric.key)}
                >
                  <i style={{ background: metric.color }} />
                  {metric.label}
                </button>
              ))}
            </div>
          </div>

          <div className="coverage-grouped-chart">
            <div className="coverage-chart-grid">
              {[100, 75, 50, 25, 0].map((value) => (
                <i key={value} style={{ bottom: `${value}%` }} />
              ))}
            </div>
            <div className="coverage-chart-provider-groups">
              {visibleComparisonProviders.map((provider, providerIndex) => (
                <div
                  className="coverage-chart-provider"
                  key={`${provider.id}-${providerIndex}`}
                >
                  <div
                    className={`coverage-chart-bars ${
                      visibleComparisonMetrics.length === 1 ? "single" : ""
                    }`}
                  >
                    {visibleComparisonMetrics.map((metric) => {
                      const value = comparisonValue(provider, metric.key)
                      return (
                        <div
                          className="coverage-bar-column"
                          key={metric.key}
                          title={`${metric.label}: $${value}`}
                        >
                          <span>${value}</span>
                          <i
                            style={{
                              height: `${Math.max(8, (value / maxComparisonValue) * 100)}%`,
                              background: metric.color,
                            }}
                          />
                        </div>
                      )
                    })}
                  </div>
                  <div className="coverage-chart-provider-label">
                    <span
                      className={`coverage-compare-avatar avatar-${providerIndex + 1}`}
                    >
                      {provider.initials}
                    </span>
                    <strong>{provider.shortName}</strong>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="coverage-comparison-legend">
            {visibleComparisonMetrics.map((metric) => (
              <span key={metric.key}>
                <i style={{ background: metric.color }} />
                {metric.label}
              </span>
            ))}
          </div>

          <div className="coverage-quick-table-wrap">
            <table className="coverage-quick-table">
              <thead>
                <tr>
                  <th>Proveedor / Técnico</th>
                  <th>Mov.</th>
                  <th>0–2h</th>
                  <th>2–4h</th>
                  <th>4–6h</th>
                  <th>6–8h</th>
                  <th>8–10h</th>
                </tr>
              </thead>
              <tbody>
                {visibleComparisonProviders.map((provider, index) => (
                  <tr
                    key={`${provider.id}-table-${index}`}
                    className={bestComparisonProvider?.id === provider.id ? "best" : ""}
                  >
                    <td>
                      <span
                        className={`coverage-compare-avatar avatar-${index + 1}`}
                      >
                        {provider.initials}
                      </span>
                      <strong>{provider.shortName}</strong>
                      {bestComparisonProvider?.id === provider.id && (
                        <small>Óptimo</small>
                      )}
                    </td>
                    <td>${provider.mobilization}</td>
                    {provider.rates.map((rate, rateIndex) => (
                      <td key={rateIndex}>${rate}</td>
                    ))}
                    </tr>
                  ))}
                </tbody>
            </table>
          </div>

          <div className="coverage-comparison-footer">
            <span>
              <Icon name="note" size={13} />
              La recomendación considera movilización y rango seleccionado.
            </span>
            <Button>
              <Icon name="check" size={14} /> Asignar proveedor óptimo{" "}
              <span>→</span>
            </Button>
          </div>
        </section>
      </div>
    </section>
  )
}
