import { useEffect, useState } from 'react'
import { getStaffById } from '../lib/api'
import { StatusBadge, RoleChip, ShiftChip } from '../components/Badges'
import { ErrorPanel, SkeletonDetail } from '../components/States'
import { getAvatarStyle, getInitials } from '../lib/avatar'
import {
  IconAlert,
  IconArrowLeft,
  IconBadgeId,
  IconBuilding,
  IconCalendar,
  IconClock,
  IconEdit,
  IconMail,
  IconPhone,
} from '../components/Icons'
import { formatDate } from '../components/StaffCard'

export default function StaffDetailPage({ id }) {
  const [state, setState] = useState({ status: 'loading', member: null, error: null })
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    let cancelled = false
    setState((prev) => ({ ...prev, status: 'loading', error: null }))

    getStaffById(id)
      .then((member) => {
        if (!cancelled) setState({ status: 'success', member, error: null })
      })
      .catch((error) => {
        if (!cancelled) setState({ status: 'error', member: null, error: error.message })
      })

    return () => {
      cancelled = true
    }
  }, [id, attempt])

  if (state.status === 'loading') return <main className="container page"><SkeletonDetail /></main>

  if (state.status === 'error') {
    return (
      <main className="container page">
        <ErrorPanel message={state.error} onRetry={() => setAttempt((n) => n + 1)} />
        <p className="back-row">
          <a href="#/" className="btn btn--ghost btn--sm"><IconArrowLeft size={15} /> Back to directory</a>
        </p>
      </main>
    )
  }

  const m = state.member
  const avatar = getAvatarStyle(m.employeeCode || m.fullName)

  return (
    <main className="container page page--narrow">
      <p className="back-row">
        <a href="#/" className="btn btn--ghost btn--sm"><IconArrowLeft size={15} /> Back to directory</a>
      </p>

      <article className="detail-card">
        <div className="detail-card__hero">
          <span className="avatar avatar--lg" style={avatar} aria-hidden="true">
            {getInitials(m.fullName)}
          </span>
          <div className="detail-card__heading">
            <h1>{m.fullName}</h1>
            <div className="detail-card__badges">
              <span className="code-chip code-chip--lg">{m.employeeCode}</span>
              <StatusBadge value={m.status} />
            </div>
          </div>
          <a href={`#/staff/${m.id}/edit`} className="btn btn--primary btn--sm detail-card__edit">
            <IconEdit size={14} /> Edit details
          </a>
        </div>

        <div className="detail-card__chips">
          <RoleChip value={m.role} />
          <ShiftChip value={m.shift} />
        </div>

        <dl className="detail-grid">
          <div className="detail-item">
            <dt><IconMail size={15} /> Email</dt>
            <dd><a href={`mailto:${m.email}`}>{m.email}</a></dd>
          </div>
          <div className="detail-item">
            <dt><IconPhone size={15} /> Phone</dt>
            <dd><a href={`tel:${m.phone}`}>{m.phone}</a></dd>
          </div>
          <div className="detail-item">
            <dt><IconBuilding size={15} /> Department</dt>
            <dd>{m.department}</dd>
          </div>
          <div className="detail-item">
            <dt><IconCalendar size={15} /> Joining date</dt>
            <dd>{formatDate(m.joiningDate)}</dd>
          </div>
          <div className="detail-item">
            <dt><IconBadgeId size={15} /> Employee ID</dt>
            <dd className="mono">{m.id}</dd>
          </div>
          <div className="detail-item">
            <dt><IconClock size={15} /> Last updated</dt>
            <dd>{formatDate(m.updatedAt)}</dd>
          </div>
        </dl>
      </article>

      {!m.status && (
        <p className="inline-note"><IconAlert size={14} /> Status information unavailable</p>
      )}
    </main>
  )
}
