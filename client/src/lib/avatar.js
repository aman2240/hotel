const AVATAR_STYLES = [
  { background: '#dbeafe', color: '#1d4ed8' },
  { background: '#dcfce7', color: '#047857' },
  { background: '#fef3c7', color: '#b45309' },
  { background: '#ede9fe', color: '#6d28d9' },
  { background: '#fce7f3', color: '#be185d' },
  { background: '#cffafe', color: '#0e7490' },
]

export function getAvatarStyle(seed) {
  let hash = 0
  const text = String(seed ?? '')
  for (let i = 0; i < text.length; i += 1) {
    hash = (hash * 31 + text.charCodeAt(i)) >>> 0
  }
  return AVATAR_STYLES[hash % AVATAR_STYLES.length]
}

export function getInitials(name) {
  const parts = String(name ?? '').trim().split(/\s+/).filter(Boolean)
  if (parts.length === 0) return '?'
  const first = parts[0][0] ?? ''
  const last = parts.length > 1 ? parts[parts.length - 1][0] : ''
  return (first + last).toUpperCase()
}
