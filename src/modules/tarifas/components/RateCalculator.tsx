import { Icon } from "../../../shared/components/Icon"
import { Button } from "../../../shared/components/Button"
import { SelectField } from "../../../shared/components/SelectField"
import type { CantonRate, RateTier } from "../types"

interface RateCalculatorProps {
  providerName: string
  ruc: string
  canton: CantonRate
  provinceName: string
  tiers: RateTier[]
  selectedTierId: string
  onSelectTier: (id: string) => void
  applyMobilization: boolean
  onApplyMobilizationChange: (value: boolean) => void
}

const fmt = (n: number) => `$${n.toFixed(2)}`

export default function RateCalculator({
  providerName,
  ruc,
  canton,
  provinceName,
  tiers,
  selectedTierId,
  onSelectTier,
  applyMobilization,
  onApplyMobilizationChange,
}: RateCalculatorProps) {
  const tier = tiers.find((t) => t.id === selectedTierId) ?? tiers[0]
  const supportSubtotal = tier.price
  const mobilizationTotal =
    applyMobilization && canton.mobilization > 0 ? canton.mobilization : 0
  const total = supportSubtotal + mobilizationTotal

  return (
    <aside className="cost-calculator h-full">
      <div className="calculator-head">
        <span className="summary-icon summary-blue">
          <Icon name="dollar" size={19} />
        </span>
        <div>
          <strong>Calculadora rápida</strong>
          <span>Estimación en tiempo real</span>
        </div>
      </div>

      <div className="calc-location">
        <span className="calc-location-pin">
          <Icon name="map" size={14} />
        </span>
        <div>
          <strong>{providerName}</strong>
          <span>
            {canton.canton}, {provinceName}
          </span>
          <small>{ruc}</small>
        </div>
      </div>

      <label className="calculator-field">
        Rango de atención
        <SelectField
          value={tier.label}
          onChange={(label) => {
            const next = tiers.find((t) => t.label === label)
            if (next) onSelectTier(next.id)
          }}
          options={tiers.map((t) => t.label)}
        />
      </label>

      <label className={`calc-mobilization ${canton.mobilization === 0 ? "disabled" : ""}`}>
        <input
          type="checkbox"
          checked={applyMobilization && canton.mobilization > 0}
          disabled={canton.mobilization === 0}
          onChange={(e) => onApplyMobilizationChange(e.target.checked)}
        />
        <span className="calc-check" />
        <span className="calc-mobilization-copy">
          <strong>Aplicar movilización</strong>
          <small>
            {canton.mobilization === 0
              ? "Sede local — sin costo de traslado"
              : `${fmt(canton.mobilization)} por traslado a ${canton.canton}`}
          </small>
        </span>
      </label>

      <div className="cost-breakdown">
        <span>
          Soporte técnico ({tier.shortLabel})
          <strong>{fmt(tier.price)}</strong>
        </span>
        <span>
          Movilización{applyMobilization && canton.mobilization > 0 ? "" : " (no aplica)"}
          <strong>
            {applyMobilization && canton.mobilization > 0
              ? fmt(canton.mobilization)
              : fmt(0)}
          </strong>
        </span>
        <div>
          <span>
            Total estimado
            <small>{tier.isHalfDay ? "medio día" : tier.label.toLowerCase()}</small>
          </span>
          <strong>{fmt(total)}</strong>
        </div>
      </div>

      <Button>
        <Icon name="plus" size={15} />
        Crear solicitud con esta tarifa
      </Button>
      <p className="calculator-note">
        La tarifa se calcula según el cantón de ejecución. La movilización se
        omite automáticamente cuando el técnico ya está en sitio.
      </p>
    </aside>
  )
}
