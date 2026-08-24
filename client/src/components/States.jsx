import { IconAlert, IconRefresh, IconUserSearch } from './Icons'

export function SkeletonCards({ count = 8 }) {
  return (
    <div className="card-grid" aria-hidden="true">
      {Array.from({ length: count }, (_, i) => (
        <div key={i} className="staff-card skeleton-card">
          <div className="skeleton skeleton--avatar" />
          <div className="skeleton skeleton--line" style={{ width: '55%' }} />
          <div className="skeleton skeleton--line" style={{ width: '40%' }} />
          <div className="skeleton skeleton--line" style={{ width: '85%' }} />
          <div className="skeleton skeleton--line" style={{ width: '70%' }} />
        </div>
      ))}
    </div>
  )
}

export function SkeletonDetail() {
  return (
    <div className="detail-card" aria-hidden="true">
      <div className="detail-card__hero">
        <div className="skeleton skeleton--avatar" style={{ width: 72, height: 72 }} />
        <div>
          <div className="skeleton skeleton--line" style={{ width: 220 }} />
          <div className="skeleton skeleton--line" style={{ width: 140 }} />
        </div>
      </div>
      <div className="detail-grid">
        {Array.from({ length: 8 }, (_, i) => (
          <div key={i} className="detail-item">
            <div className="skeleton skeleton--line" style={{ width: '45%' }} />
            <div className="skeleton skeleton--line" style={{ width: '75%' }} />
          </div>
        ))}
      </div>
    </div>
  )
}

export function EmptyState({ title, description, action }) {
  return (
    <div className="state-panel">
      <span className="state-panel__icon"><IconUserSearch size={26} /></span>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
      {action}
    </div>
  )
}

export function ErrorPanel({ message, onRetry }) {
  return (
    <div className="state-panel state-panel--error" role="alert">
      <span className="state-panel__icon"><IconAlert size={26} /></span>
      <h2>Something went wrong</h2>
      <p>{message}</p>
      {onRetry && (
        <button type="button" className="btn btn--primary" onClick={onRetry}>
          <IconRefresh size={16} /> Try again
        </button>
      )}
    </div>
  )
}
