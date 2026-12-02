import { useState, type ReactNode } from "react"
import { Icon } from "../components/Icon"

export function useCopyControl() {
  const [copiedKey, setCopiedKey] = useState("")

  const copyText = async (key: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value)
    } catch {
      const temporaryField = document.createElement("textarea")
      temporaryField.value = value
      document.body.appendChild(temporaryField)
      temporaryField.select()
      document.execCommand("copy")
      temporaryField.remove()
    }
    setCopiedKey(key)
    window.setTimeout(() => setCopiedKey(""), 1500)
  }

  const copyControl = (key: string, value: string, label: string): ReactNode => (
    <button
      type="button"
      className={`copy-control ${copiedKey === key ? "copied" : ""}`}
      onClick={() => copyText(key, value)}
      aria-label={`Copiar ${label}`}
    >
      <Icon name={copiedKey === key ? "check" : "copy"} size={13} />
      <span>{copiedKey === key ? "¡Copiado!" : `Copiar ${label}`}</span>
    </button>
  )

  return { copiedKey, copyText, copyControl }
}
