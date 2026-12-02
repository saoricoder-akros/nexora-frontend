import type { ReactNode } from "react"

export default function PageIntro({
  kicker,
  title,
  subtitle,
  meta,
  className,
}: {
  kicker: string
  title: string
  subtitle: string
  meta: ReactNode
  className?: string
}) {
  return (
    <div className={`page-intro ${className ?? ""}`}>
      <div>
        <span className="page-kicker">{kicker}</span>
        <p className="page-title">{title}</p>
        <p className="page-subtitle">{subtitle}</p>
      </div>
      {meta}
    </div>
  )
}
