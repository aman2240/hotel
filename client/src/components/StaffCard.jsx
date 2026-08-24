import { StatusBadge, RoleChip, ShiftChip } from './Badges'
import { getAvatarStyle, getInitials } from '../lib/avatar'
import { IconBuilding, IconCalendar, IconEdit, IconMail, IconPhone } from './Icons'

function formatDate(value) {
  if (!value) return '—'
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return value
  return date.toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' })
}

export default function StaffCard({ member }) {
  const avatar = getAvatarStyle(member.employeeCode || member.fullName)

  return (
    <article className="staff-card">
      <div className="staff-card__top">
        <span className="avatar" style={avatar} aria-hidden="true">
          {getInitials(member.fullName)}
        </span>
        <div className="staff-card__id">
          <h3 className="staff-card__name">
            <a href={`#/staff/${member.id}`}>{member.fullName}</a>
          </h3>
          <span className="code-chip">{member.employeeCode}</span>
        </div>
        <StatusBadge value={member.status} />
      </div>

      <div className="staff-card__chips">
        <RoleChip value={member.role} />
        <ShiftChip value={member.shift} />
      </div>

      <dl className="staff-card__meta">
        <div>
          <dt><IconBuilding size={15} /> Department</dt>
          <dd>{member.department || '—'}</dd>
        </div>
        <div>
          <dt><IconMail size={15} /> Email</dt>
          <dd><a href={`mailto:${member.email}`}>{member.email}</a></dd>
        </div>
        <div>
          <dt><IconPhone size={15} /> Phone</dt>
          <dd><a href={`tel:${member.phone}`}>{member.phone}</a></dd>
        </div>
        <div>
          <dt><IconCalendar size={15} /> Joined</dt>
          <dd>{formatDate(member.joiningDate)}</dd>
        </div>
      </dl>

      <div className="staff-card__actions">
        <a href={`#/staff/${member.id}`} className="btn btn--ghost btn--sm">View profile</a>
        <a href={`#/staff/${member.id}/edit`} className="btn btn--outline btn--sm">
          <IconEdit size={14} /> Edit
        </a>
      </div>
    </article>
  )
}

export { formatDate }
