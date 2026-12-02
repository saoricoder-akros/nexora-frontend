import { Icon } from "./Icon"

export function SelectField({
  value,
  onChange,
  options,
}: {
  value: string
  onChange: (value: string) => void
  options: string[]
}) {
  return (
    <label className="select-field">
      <select value={value} onChange={(event) => onChange(event.target.value)}>
        {options.map((option) => (
          <option key={option}>{option}</option>
        ))}
      </select>
      <span className="select-chevron">
        <Icon name="chevron" size={15} />
      </span>
    </label>
  )
}
