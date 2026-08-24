const STATUS_CLASS = {
  Active: 'badge--active',
  'On Leave': 'badge--leave',
  Inactive: 'badge--inactive',
}

const SHIFT_CLASS = {
  Morning: 'chip--morning',
  Evening: 'chip--evening',
  Night: 'chip--night',
}

export function StatusBadge({ value }) {
  return <span className={`badge ${STATUS_CLASS[value] ?? 'badge--inactive'}`}>{value}</span>
}

export function ShiftChip({ value }) {
  if (!value) return null
  return (
    <span className={`chip ${SHIFT_CLASS[value] ?? ''}`}>
      <span className="chip__dot" aria-hidden="true" />
      {value} shift
    </span>
  )
}

export function RoleChip({ value }) {
  if (!value) return null
  return <span className="chip chip--role">{value}</span>
}
