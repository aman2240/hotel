import { useEffect, useMemo, useState } from 'react'
import { getStaff } from '../lib/api'
import { FILTER_FIELDS, PAGE_SIZE } from '../lib/constants'
import StaffCard from '../components/StaffCard'
import Pagination from '../components/Pagination'
import { EmptyState, ErrorPanel, SkeletonCards } from '../components/States'
import { IconChevronDown, IconX } from '../components/Icons'

const EMPTY_FILTERS = { role: '', department: '', shift: '', status: '' }

export default function StaffListPage() {
  const [filters, setFilters] = useState(EMPTY_FILTERS)
  const [page, setPage] = useState(1)
  const [request, setRequest] = useState({ status: 'loading', items: [], meta: null, error: null })

  const activeCount = useMemo(
    () => Object.values(filters).filter(Boolean).length,
    [filters],
  )

  useEffect(() => {
    let cancelled = false
    setRequest((prev) => ({ ...prev, status: 'loading' }))

    getStaff({ page, limit: PAGE_SIZE, filters })
      .then(({ staff, meta }) => {
        if (!cancelled) setRequest({ status: 'success', items: staff, meta, error: null })
      })
      .catch((error) => {
        if (!cancelled) setRequest({ status: 'error', items: [], meta: null, error: error.message })
      })

    return () => {
      cancelled = true
    }
  }, [filters, page])

  function updateFilter(key, value) {
    setPage(1)
    setFilters((prev) => ({ ...prev, [key]: value }))
  }

  function resetFilters() {
    setPage(1)
    setFilters(EMPTY_FILTERS)
  }

  const hasResults = request.status === 'success' && request.items.length > 0
  const isEmptyButFiltered = request.status === 'success' && request.items.length === 0 && activeCount > 0
  const rangeStart = request.meta ? (request.meta.page - 1) * request.meta.limit + 1 : 0
  const rangeEnd = request.meta ? Math.min(request.meta.page * request.meta.limit, request.meta.total) : 0

  return (
    <main className="container page">
      <section className="page-head" aria-labelledby="page-title">
        <div>
          <h1 id="page-title">Staff Directory</h1>
          <p className="page-subtitle">Browse, filter and manage every member of the hotel team.</p>
        </div>
        <a href="#/create" className="btn btn--primary page-head__cta">
          + Add staff member
        </a>
      </section>

      <section className="filter-bar" aria-label="Filter staff members">
        <div className="filter-bar__controls">
          {FILTER_FIELDS.map(({ key, label, options, placeholder }) => (
            <label key={key} className="select-field" htmlFor={`filter-${key}`}>
              <span className="select-field__label">{label}</span>
              <span className="select-wrap">
                <select
                  id={`filter-${key}`}
                  value={filters[key]}
                  onChange={(event) => updateFilter(key, event.target.value)}
                >
                  <option value="">{placeholder}</option>
                  {options.map((option) => (
                    <option key={option} value={option}>{option}</option>
                  ))}
                </select>
                <IconChevronDown size={15} />
              </span>
            </label>
          ))}

          <button
            type="button"
            className="btn btn--ghost btn--sm filter-bar__reset"
            onClick={resetFilters}
            disabled={activeCount === 0}
          >
            <IconX size={14} /> Reset{activeCount > 0 ? ` (${activeCount})` : ''}
          </button>
        </div>

        {hasResults && (
          <p className="filter-bar__count" role="status">
            Showing <strong>{rangeStart}–{rangeEnd}</strong> of{' '}
            <strong>{request.meta.total}</strong> staff
          </p>
        )}
      </section>

      {request.status === 'loading' && <SkeletonCards count={PAGE_SIZE} />}

      {request.status === 'error' && (
        <ErrorPanel message={request.error} onRetry={() => setPage(1)} />
      )}

      {isEmptyButFiltered && (
        <EmptyState
          title="No matching staff"
          description="No team members match the selected filters. Try widening your search."
          action={
            <button type="button" className="btn btn--primary" onClick={resetFilters}>
              Clear all filters
            </button>
          }
        />
      )}

      {request.status === 'success' && request.items.length === 0 && activeCount === 0 && (
        <EmptyState
          title="No staff yet"
          description="Get started by adding the first member of the hotel team."
          action={<a href="#/create" className="btn btn--primary">Add staff member</a>}
        />
      )}

      {hasResults && (
        <>
          <div className={`card-grid${request.status === 'loading' ? ' is-refreshing' : ''}`}>
            {request.items.map((member) => (
              <StaffCard key={member.id} member={member} />
            ))}
          </div>

          <Pagination
            meta={request.meta}
            page={page}
            disabled={request.status === 'loading'}
            onPageChange={(next) => {
              setPage(next)
              window.scrollTo({ top: 0, behavior: 'smooth' })
            }}
          />
        </>
      )}
    </main>
  )
}
