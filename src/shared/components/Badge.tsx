import type { ReactNode } from "react"

export function Badge({
  children,
  tone = "green",
}: {
  children: ReactNode
  tone?: "green" | "blue" | "amber" | "slate"
}) {
  return (
    <span className={`badge badge-${tone}`}>
      {tone === "green" && <span className="badge-dot" />}
      {children}
    </span>
  )
}
