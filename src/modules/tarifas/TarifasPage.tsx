import { useMemo, useState } from "react"
import { Icon } from "../../shared/components/Icon"
import PageIntro from "../../shared/components/PageIntro"
import CoveragePanel from "./components/CoveragePanel"
import RateCardsGrid from "./components/RateCardsGrid"
import RateCalculator from "./components/RateCalculator"
import { buildTiers, getProviderCoverage, tarifarioProviders } from "./data"
import { CATEGORY_LABELS, type CategoryKey } from "./types"

const CATEGORIES: CategoryKey[] = ["n1", "preventivos"]

export default function TarifasPage() {
  const [category, setCategory] = useState<CategoryKey>("n1")
  const [providerId, setProviderId] = useState(1)
  const [provinceName, setProvinceName] = useState("")
  const [cantonName, setCantonName] = useState("")
  const [tierId, setTierId] = useState("h0")
  const [applyMobilization, setApplyMobilization] = useState(true)

  const coverage = useMemo(
    () => getProviderCoverage(providerId, category),
    [providerId, category],
  )

  const province =
    coverage.find((p) => p.province === provinceName) ?? coverage[0]
  const tiers = useMemo(
    () => (province ? buildTiers(province.hourlyPrices, province.halfDayPrice) : []),
    [province],
  )
  const canton =
    province?.cantons.find((c) => c.canton === cantonName) ?? province?.cantons[0]

  const provider = tarifarioProviders.find((p) => p.id === providerId)!

  const handleProviderChange = (id: number) => {
    setProviderId(id)
    setProvinceName("")
    setCantonName("")
    setTierId("h0")
  }

  const handleProvinceChange = (name: string) => {
    setProvinceName(name)
    setCantonName("")
  }

  const handleCantonChange = (name: string) => {
    setCantonName(name)
    const next = province?.cantons.find((c) => c.canton === name)
    setApplyMobilization((next?.mobilization ?? 0) > 0)
  }

  const handleCategoryChange = (next: CategoryKey) => {
    setCategory(next)
    setProvinceName("")
    setCantonName("")
    setTierId("h0")
  }

  return (
    <section className="content module-content">
      <PageIntro
        kicker="ACUERDOS DE SERVICIO"
        title="Tarifas & Costos"
        subtitle="Tarifario multinivel por proveedor, provincia y cantón con movilización variable."
        meta={
          <div className="synced">
            <span>
              <Icon name="check" size={12} />
            </span>
            Tarifario vigente · 2025
          </div>
        }
      />

      <div className="category-tabs">
        <div className="field-tabs" role="tablist">
          {CATEGORIES.map((key) => (
            <button
              key={key}
              type="button"
              role="tab"
              aria-selected={category === key}
              className={category === key ? "active" : ""}
              onClick={() => handleCategoryChange(key)}
            >
              {CATEGORY_LABELS[key]}
            </button>
          ))}
        </div>
      </div>

      <div className="tarifas-info-banner" role="note">
        <span className="tarifas-info-icon">
          <Icon name="note" size={14} />
        </span>
        <p>
          Las tarifas mostradas corresponden a los valores vigentes por rango
          horario asignado al proveedor. Los valores de mantenimientos pueden
          estar sujetos a cambios, favor verificar con{" "}
          <strong>Lorena Montalvo</strong>.
        </p>
      </div>

      {province && canton && tiers.length > 0 ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch mt-4">
          <div className="lg:col-span-4 flex">
            <CoveragePanel
              key={`${providerId}-${province.province}-${category}`}
              providers={tarifarioProviders}
              providerId={providerId}
              onProviderChange={handleProviderChange}
              provinces={coverage}
              provinceName={province.province}
              onProvinceChange={handleProvinceChange}
              cantons={province.cantons}
              selectedCanton={canton.canton}
              onSelectCanton={handleCantonChange}
            />
          </div>

          <div className="lg:col-span-4 flex">
            <RateCardsGrid
              tiers={tiers}
              selectedTierId={tierId}
              onSelectTier={setTierId}
            />
          </div>

          <div className="lg:col-span-4 flex">
            <RateCalculator
              providerName={provider.name}
              ruc={provider.ruc}
              canton={canton}
              provinceName={province.province}
              tiers={tiers}
              selectedTierId={tierId}
              onSelectTier={setTierId}
              applyMobilization={applyMobilization}
              onApplyMobilizationChange={setApplyMobilization}
            />
          </div>
        </div>
      ) : null}
    </section>
  )
}
