import type { ReactNode } from "react"

export default function InventoryField({
  label,
  children,
  hint,
}: {
  label: string
  children: ReactNode
  hint?: ReactNode
}) {
  return (
    <label className="inventory-field">
      <span className="inventory-field-label">
        {label}
        {hint}
      </span>
      {children}
    </label>
  )
}
