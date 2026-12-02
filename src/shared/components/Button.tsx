import type { ReactNode } from "react"

export function Button({
  children,
  variant = "primary",
  onClick,
  ariaLabel,
}: {
  children: ReactNode
  variant?: "primary" | "secondary" | "ghost" | "icon"
  onClick?: () => void
  ariaLabel?: string
}) {
  return (
    <button
      type="button"
      className={`button button-${variant}`}
      onClick={onClick}
      aria-label={ariaLabel}
    >
      {children}
    </button>
  )
}
