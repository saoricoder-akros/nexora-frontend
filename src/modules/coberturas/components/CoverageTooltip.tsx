import { Icon } from "../../../shared/components/Icon"
import type { coverageZoneData } from "../data"

export default function CoverageTooltip({
  active,
  payload,
}: {
  active?: boolean
  payload?: Array<{ payload?: (typeof coverageZoneData)[number] }>
}) {
  const zone = payload?.[0]?.payload
  if (!active || !zone) return null

  return (
    <div className="coverage-tooltip">
      <div className="coverage-tooltip-head">
        <span className="coverage-tooltip-dot" style={{ background: zone.color }} />
        <strong>{zone.zone}</strong>
        <span className={`coverage-health coverage-health-${zone.tone}`}>
          {zone.status}
        </span>
      </div>
      <div className="coverage-tooltip-techs">
        <Icon name="users" size={13} />
        {zone.technicians.join(" · ")}
      </div>
      <div className="coverage-tooltip-grid">
        <span>Tarifa base<strong>${zone.baseRate}</strong></span>
        <span>Recargo zona<strong>${zone.surcharge}</strong></span>
        <span>Total por visita<strong>${zone.totalRate}</strong></span>
        <span>Total facturado<strong>${zone.billed.toLocaleString("en-US")}</strong></span>
      </div>
      <div className="coverage-tooltip-margin">
        <span>Rentabilidad estimada</span>
        <strong>{zone.margin}%</strong>
      </div>
    </div>
  )
}
