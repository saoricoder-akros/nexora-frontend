import { useMemo, useState } from "react"
import {
  ArrowDownUp,
  Check,
  ChevronDown,
  CircleDollarSign,
  MapPin,
  Plus,
  Search,
  ShieldCheck,
  Truck,
} from "lucide-react"
import PageIntro from "../../shared/components/PageIntro"
import {
  providers,
  serviceCategories,
  tariffRanges,
  type ServiceCategory,
} from "./data"
import "./tarifas.css"

const currency = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
})

export default function TarifasPage() {
  const [category, setCategory] = useState<ServiceCategory>(serviceCategories[0])
  const [providerId, setProviderId] = useState(providers[0].id)
  const [providerQuery, setProviderQuery] = useState("")
  const provider = providers.find((item) => item.id === providerId) ?? providers[0]
  const [provinceId, setProvinceId] = useState(provider.provinces[0].id)
  const province =
    provider.provinces.find((item) => item.id === provinceId) ??
    provider.provinces[0]
  const [cantonId, setCantonId] = useState(province.cantons[0].id)
  const canton =
    province.cantons.find((item) => item.id === cantonId) ?? province.cantons[0]
  const [selectedRange, setSelectedRange] = useState(0)
  const [serviceCount, setServiceCount] = useState(1)
  const [applyMobilization, setApplyMobilization] = useState(
    canton.mobilization > 0,
  )
  const [requestCreated, setRequestCreated] = useState(false)

  const matchingProviders = useMemo(
    () =>
      providers.filter((item) =>
        `${item.name} ${item.ruc}`.toLowerCase().includes(providerQuery.toLowerCase()),
      ),
    [providerQuery],
  )
  const tariff = province.tariffs[category][selectedRange]
  const mobilization = applyMobilization ? canton.mobilization : 0
  const total = tariff * serviceCount + mobilization

  const selectProvider = (nextProviderId: string) => {
    const nextProvider =
      providers.find((item) => item.id === nextProviderId) ?? providers[0]
    setProviderId(nextProvider.id)
    setProvinceId(nextProvider.provinces[0].id)
    setCantonId(nextProvider.provinces[0].cantons[0].id)
    setSelectedRange(0)
    setApplyMobilization(nextProvider.provinces[0].cantons[0].mobilization > 0)
    setRequestCreated(false)
  }

  const selectProvince = (nextProvinceId: string) => {
    const nextProvince =
      provider.provinces.find((item) => item.id === nextProvinceId) ??
      provider.provinces[0]
    setProvinceId(nextProvince.id)
    setCantonId(nextProvince.cantons[0].id)
    setSelectedRange(0)
    setApplyMobilization(nextProvince.cantons[0].mobilization > 0)
    setRequestCreated(false)
  }

  const selectCanton = (nextCantonId: string) => {
    const nextCanton =
      province.cantons.find((item) => item.id === nextCantonId) ??
      province.cantons[0]
    setCantonId(nextCanton.id)
    setApplyMobilization(nextCanton.mobilization > 0)
    setRequestCreated(false)
  }

  return (
    <section className="content module-content tariff-page">
      <PageIntro
        kicker="ACUERDOS DE SERVICIO"
        title="Tarifas & Costos"
        subtitle="Tarifario por proveedor y cobertura, con movilización calculada por cantón."
        className="tariff-intro"
        meta={
          <div className="tariff-status">
            <span><Check size={13} /></span>
            Tarifario vigente · 2026
          </div>
        }
      />

      <div className="tariff-category-tabs" role="tablist" aria-label="Categoría de servicio">
        {serviceCategories.map((item) => (
          <button
            type="button"
            role="tab"
            aria-selected={category === item}
            className={category === item ? "active" : ""}
            key={item}
            onClick={() => {
              setCategory(item)
              setSelectedRange(0)
              setRequestCreated(false)
            }}
          >
            {item}
          </button>
        ))}
      </div>

      <div className="tariff-workspace">
        <div className="tariff-main-column">
          <section className="tariff-card">
            <div className="tariff-card-heading">
              <div>
                <span className="tariff-section-icon"><ArrowDownUp size={16} /></span>
                <div>
                  <h2>Matriz de costos y cobertura</h2>
                  <p>Selecciona proveedor y ubicación para ver los valores aplicables</p>
                </div>
              </div>
              <span className="tariff-hierarchy">Servicio <ChevronDown size={12} /> Proveedor <ChevronDown size={12} /> Provincia <ChevronDown size={12} /> Cantón</span>
            </div>

            <div className="tariff-selectors">
              <label className="tariff-select tariff-provider-select">
                <span>Proveedor</span>
                <span className="tariff-input-wrap">
                  <Search size={15} aria-hidden="true" />
                  <input
                    type="search"
                    placeholder="Buscar por proveedor o RUC"
                    value={providerQuery}
                    onChange={(event) => setProviderQuery(event.target.value)}
                    aria-label="Buscar proveedor por nombre o RUC"
                  />
                </span>
                <select
                  value={providerId}
                  onChange={(event) => selectProvider(event.target.value)}
                  aria-label="Seleccionar proveedor"
                >
                  {matchingProviders.map((item) => (
                    <option value={item.id} key={item.id}>{item.name} · RUC {item.ruc}</option>
                  ))}
                  {!matchingProviders.some((item) => item.id === providerId) && (
                    <option value={providerId}>{provider.name} · RUC {provider.ruc}</option>
                  )}
                </select>
              </label>
              <label className="tariff-select">
                <span>Provincia</span>
                <select value={province.id} onChange={(event) => selectProvince(event.target.value)}>
                  {provider.provinces.map((item) => <option value={item.id} key={item.id}>{item.name}</option>)}
                </select>
              </label>
              <label className="tariff-select">
                <span>Cantón seleccionado</span>
                <select value={canton.id} onChange={(event) => selectCanton(event.target.value)}>
                  {province.cantons.map((item) => <option value={item.id} key={item.id}>{item.name}</option>)}
                </select>
              </label>
            </div>

            <div className="tariff-provider-summary">
              <span className="tariff-provider-avatar">{provider.name.split(" ").slice(0, 2).map((part) => part[0]).join("")}</span>
              <div>
                <strong>{provider.name}</strong>
                <span>RUC {provider.ruc} <i /> Cobertura en {provider.provinces.length} provincias</span>
              </div>
              <span className="tariff-active-badge"><ShieldCheck size={13} /> Proveedor activo</span>
            </div>

            <div className="tariff-section-title">
              <div><h3>Tarifario aplicable</h3><span>{province.name} · {category}</span></div>
              <span>USD · por servicio</span>
            </div>

            <div className="tariff-options" role="radiogroup" aria-label="Rango de atención">
              {tariffRanges.map((range, index) => (
                <label
                  className={`tariff-option${index === selectedRange ? " selected" : ""}${index === tariffRanges.length - 1 ? " special" : ""}`}
                  key={range}
                >
                  <input
                    type="radio"
                    name="tariff-range"
                    value={index}
                    checked={selectedRange === index}
                    onChange={() => {
                      setSelectedRange(index)
                      setRequestCreated(false)
                    }}
                  />
                  <span className="tariff-radio"><Check size={12} /></span>
                  <span className="tariff-range-label">{range}{index === tariffRanges.length - 1 && <small>Tarifa plana especial</small>}</span>
                  {index === tariffRanges.length - 1 && <span className="tariff-flat-badge">4 HORAS</span>}
                  <strong>{currency.format(province.tariffs[category][index])}</strong>
                </label>
              ))}
            </div>

            <div className="tariff-mobilization">
              <div className="tariff-section-title">
                <div><h3>Movilización por cantón</h3><span>Costos de traslado para la cobertura de {province.name}</span></div>
                <span className="tariff-canton-count">{province.cantons.length} cantones</span>
              </div>
              <div className="tariff-canton-list">
                {province.cantons.map((item) => (
                  <button
                    type="button"
                    className={`tariff-canton-row${item.id === canton.id ? " selected" : ""}`}
                    key={item.id}
                    aria-pressed={item.id === canton.id}
                    onClick={() => selectCanton(item.id)}
                  >
                    <span className="tariff-canton-pin"><MapPin size={14} /></span>
                    <span className="tariff-canton-name">{item.name}{item.id === canton.id && <small>Seleccionado</small>}</span>
                    <span className={`tariff-mobilization-badge ${item.mobilization === 0 ? "local" : "travel"}`}>
                      {currency.format(item.mobilization)} · {item.mobilization === 0 ? "Local" : "Traslado"}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </section>
          <p className="tariff-footnote"><ShieldCheck size={13} /> Las tarifas son referenciales y corresponden al convenio vigente de cada proveedor.</p>
        </div>

        <aside className="tariff-calculator">
          <div className="tariff-calculator-header">
            <span className="tariff-calculator-icon"><CircleDollarSign size={19} /></span>
            <div><h2>Calculadora rápida</h2><p>Estimación según la cobertura seleccionada</p></div>
          </div>
          <div className="tariff-location">
            <span className="tariff-location-icon"><MapPin size={15} /></span>
            <div><strong>{provider.name}</strong><span>{canton.name}, {province.name}</span></div>
          </div>
          <label className="tariff-calc-field">
            <span>Rango de soporte</span>
            <select value={selectedRange} onChange={(event) => {
              setSelectedRange(Number(event.target.value))
              setRequestCreated(false)
            }}>
              {tariffRanges.map((range, index) => <option value={index} key={range}>{range}</option>)}
            </select>
          </label>
          <label className="tariff-calc-field">
            <span>N.º de servicios / tickets</span>
            <input
              type="number"
              min="1"
              max="100"
              value={serviceCount}
              onChange={(event) => {
                setServiceCount(Math.min(100, Math.max(1, Number(event.target.value) || 1)))
                setRequestCreated(false)
              }}
            />
          </label>
          <div className="tariff-mob-toggle">
            <span className="tariff-toggle-icon"><Truck size={15} /></span>
            <span><strong>Aplicar movilización</strong><small>{currency.format(canton.mobilization)} · {canton.mobilization === 0 ? "Sede local" : canton.name}</small></span>
            <input
              type="checkbox"
              checked={applyMobilization}
              disabled={canton.mobilization === 0}
              onChange={(event) => {
                setApplyMobilization(event.target.checked)
                setRequestCreated(false)
              }}
              aria-label="Aplicar costo de movilización"
            />
          </div>
          <div className="tariff-breakdown">
            <div><span>Soporte técnico <small>{currency.format(tariff)} × {serviceCount}</small></span><strong>{currency.format(tariff * serviceCount)}</strong></div>
            <div><span>Movilización <small>{applyMobilization ? "Un traslado por solicitud" : "No aplicada"}</small></span><strong>{currency.format(mobilization)}</strong></div>
            <div className="tariff-total"><span>Total estimado<small>Impuestos no incluidos</small></span><strong>{currency.format(total)}</strong></div>
          </div>
          <button
            className="tariff-create-button"
            type="button"
            onClick={() => setRequestCreated(true)}
          >
            {requestCreated ? <Check size={16} /> : <Plus size={16} />}
            {requestCreated ? "Tarifa lista para la solicitud" : "Crear solicitud con esta tarifa"}
          </button>
          {requestCreated && <p className="tariff-created-note" role="status">Estimación preparada para {serviceCount} {serviceCount === 1 ? "servicio" : "servicios"} por {currency.format(total)}.</p>}
          <p className="tariff-calculator-note">El costo de movilización se aplica una sola vez por solicitud y puede desactivarse si el técnico ya está en sitio.</p>
        </aside>
      </div>
    </section>
  )
}
