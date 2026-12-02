import type { ReactNode } from "react"
import { Button } from "./Button"

export default function DetailDrawer({
  label,
  id,
  onClose,
  children,
}: {
  label: string
  id: string
  onClose: () => void
  children: ReactNode
}) {
  return (
    <aside className="detail-drawer">
      <div className="drawer-top">
        <div>
          <span className="drawer-label">{label}</span>
          <span className="drawer-id">{id}</span>
        </div>
        <Button variant="icon" ariaLabel="Cerrar detalle" onClick={onClose}>
          ×
        </Button>
      </div>
      {children}
    </aside>
  )
}
