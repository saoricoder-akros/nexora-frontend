import { Icon } from "../../../shared/components/Icon"
import type { RateTier } from "../types"

interface RateCardsGridProps {
  tiers: RateTier[]
  selectedTierId: string
  onSelectTier: (id: string) => void
}

export default function RateCardsGrid({
  tiers,
  selectedTierId,
  onSelectTier,
}: RateCardsGridProps) {
  return (
    <section className="module-card h-full flex flex-col">
      <div className="module-card-head">
        <div>
          <p className="section-title">Tarifario aplicable</p>
          <span>Tarifas de soporte por rango horario y jornada</span>
        </div>
        <span className="matrix-count">{tiers.length} opciones</span>
      </div>

      <div className="grid grid-cols-2 gap-2.5 p-4 content-start">
        {tiers.map((tier) => {
          const isSelected = selectedTierId === tier.id
          return (
            <button
              type="button"
              key={tier.id}
              onClick={() => onSelectTier(tier.id)}
              className={`rate-card ${isSelected ? "selected" : ""} ${
                tier.isHalfDay ? "rate-card-halfday" : ""
              }`}
            >
              <span className="rate-card-top">
                <span className="rate-card-range">{tier.label}</span>
                <span
                  className={`rate-card-check ${isSelected ? "on" : ""}`}
                  aria-hidden="true"
                >
                  <Icon name="check" size={11} />
                </span>
              </span>
              <span className="rate-card-meta">
                <span
                  className={`badge ${
                    tier.isHalfDay
                      ? "badge-amber"
                      : tier.priority.includes("crítica") ||
                          tier.priority.includes("alta")
                        ? "badge-blue"
                        : "badge-slate"
                  }`}
                >
                  {tier.priority}
                </span>
              </span>
              <strong className="rate-card-price">
                ${tier.price.toFixed(2)}
              </strong>
            </button>
          )
        })}
      </div>
    </section>
  )
}
