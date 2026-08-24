function pageWindow(current, total) {
  if (total <= 7) {
    return Array.from({ length: total }, (_, i) => i + 1)
  }
  const windowStart = Math.min(Math.max(2, current - 1), total - 3)
  const pages = [1]
  if (windowStart > 2) pages.push('…')
  for (let p = windowStart; p <= windowStart + 2; p += 1) pages.push(p)
  if (windowStart + 2 < total - 1) pages.push('…')
  pages.push(total)
  return pages
}

export default function Pagination({ meta, page, onPageChange, disabled }) {
  if (!meta || meta.totalPages <= 1) return null

  const { page: current, totalPages } = meta

  return (
    <nav className="pagination" aria-label="Pagination">
      <button
        type="button"
        className="btn btn--outline btn--sm pagination__nav"
        onClick={() => onPageChange(current - 1)}
        disabled={current <= 1 || disabled}
      >
        ← Prev
      </button>

      <ul className="pagination__pages">
        {pageWindow(current, totalPages).map((p, index) =>
          p === '…' ? (
            <li key={`gap-${index}`} className="pagination__gap" aria-hidden="true">…</li>
          ) : (
            <li key={p}>
              <button
                type="button"
                className={`pagination__page${p === current ? ' is-current' : ''}`}
                aria-current={p === current ? 'page' : undefined}
                aria-label={`Page ${p}`}
                onClick={() => onPageChange(p)}
                disabled={disabled}
              >
                {p}
              </button>
            </li>
          ),
        )}
      </ul>

      <button
        type="button"
        className="btn btn--outline btn--sm pagination__nav"
        onClick={() => onPageChange(current + 1)}
        disabled={current >= meta.totalPages || disabled}
      >
        Next →
      </button>
    </nav>
  )
}
