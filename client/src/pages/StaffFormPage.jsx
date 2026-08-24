import { useEffect, useRef, useState } from 'react'
import { createStaff, getStaffById, updateStaff } from '../lib/api'
import { DEPARTMENTS, ROLE_DEFAULT_DEPARTMENT, ROLES, SHIFTS, STATUSES } from '../lib/constants'
import { useToast } from '../components/Toast'
import {
  IconAlert,
  IconArrowLeft,
  IconChevronDown,
  IconSpinner,
} from '../components/Icons'

const EMPTY_FORM = {
  fullName: '',
  email: '',
  phone: '',
  role: '',
  department: '',
  shift: '',
  status: 'Active',
  joiningDate: '',
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const PHONE_PATTERN = /^[0-9+\-\s()]{7,15}$/

function validate(values) {
  const errors = {}
  if (!values.fullName.trim()) errors.fullName = 'Full name is required.'
  else if (values.fullName.trim().length < 2) errors.fullName = 'Name must be at least 2 characters.'

  if (!values.email.trim()) errors.email = 'Email is required.'
  else if (!EMAIL_PATTERN.test(values.email.trim())) errors.email = 'Enter a valid email address.'

  if (!values.phone.trim()) errors.phone = 'Phone number is required.'
  else if (!PHONE_PATTERN.test(values.phone.trim())) errors.phone = 'Enter a valid phone number (7–15 digits).'

  if (!values.role) errors.role = 'Select a role.'
  if (!values.department) errors.department = 'Select a department.'
  if (!values.shift) errors.shift = 'Select a shift.'
  if (!values.status) errors.status = 'Select a status.'

  if (!values.joiningDate) errors.joiningDate = 'Joining date is required.'
  else {
    const date = new Date(values.joiningDate)
    const year = date.getFullYear()
    if (Number.isNaN(date.getTime())) errors.joiningDate = 'Enter a valid date.'
    else if (year < 1950 || year > 2200) errors.joiningDate = 'Year looks out of range.'
  }

  return errors
}

export default function StaffFormPage({ id }) {
  const isEdit = Boolean(id)
  const showToast = useToast()

  const [values, setValues] = useState(EMPTY_FORM)
  const [errors, setErrors] = useState({})
  const [formStatus, setFormStatus] = useState(
    isEdit ? 'loading' : 'idle',
  )
  const [loadError, setLoadError] = useState(null)
  const [serverError, setServerError] = useState(null)

  const departmentTouchedRef = useRef(false)
  const formRef = useRef(null)

  useEffect(() => {
    if (!isEdit) return undefined
    let cancelled = false

    getStaffById(id)
      .then((member) => {
        if (cancelled) return
        setValues({
          fullName: member.fullName ?? '',
          email: member.email ?? '',
          phone: member.phone ?? '',
          role: member.role ?? '',
          department: member.department ?? '',
          shift: member.shift ?? '',
          status: member.status ?? 'Active',
          joiningDate: member.joiningDate ? String(member.joiningDate).slice(0, 10) : '',
        })
        departmentTouchedRef.current = true
        setFormStatus('idle')
      })
      .catch((error) => {
        if (!cancelled) {
          setLoadError(error.message)
          setFormStatus('error')
        }
      })

    return () => {
      cancelled = true
    }
  }, [id, isEdit])

  function handleChange(field, value) {
    setValues((prev) => ({ ...prev, [field]: value }))
    setErrors((prev) => (prev[field] ? { ...prev, [field]: undefined } : prev))
  }

  function handleRoleChange(role) {
    setValues((prev) => ({
      ...prev,
      role,
      department:
        !departmentTouchedRef.current && ROLE_DEFAULT_DEPARTMENT[role]
          ? ROLE_DEFAULT_DEPARTMENT[role]
          : prev.department,
    }))
    setErrors((prev) => ({ ...prev, role: undefined }))
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setServerError(null)

    const nextErrors = validate(values)
    if (Object.values(nextErrors).some(Boolean)) {
      setErrors(nextErrors)
      const firstInvalid = formRef.current?.querySelector('[aria-invalid="true"]')
      firstInvalid?.focus()
      return
    }

    setFormStatus('submitting')
    try {
      const payload = {
        fullName: values.fullName.trim(),
        email: values.email.trim(),
        phone: values.phone.trim(),
        role: values.role,
        department: values.department,
        shift: values.shift,
        status: values.status,
        joiningDate: values.joiningDate,
      }

      const saved = isEdit ? await updateStaff(id, payload) : await createStaff(payload)
      showToast(isEdit ? 'Staff details updated successfully.' : `${saved?.fullName ?? 'Staff member'} added to the team.`)
      window.location.hash = saved?.id ? `/staff/${saved.id}` : '/'
    } catch (error) {
      setServerError(error.message)
      setFormStatus('idle')
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  if (formStatus === 'error') {
    return (
      <main className="container page page--narrow">
        <p className="back-row">
          <a href="#/" className="btn btn--ghost btn--sm"><IconArrowLeft size={15} /> Back to directory</a>
        </p>
        <div className="state-panel state-panel--error" role="alert">
          <span className="state-panel__icon"><IconAlert size={26} /></span>
          <h2>Could not load this staff member</h2>
          <p>{loadError}</p>
          <a href={`#/staff/${id}`} className="btn btn--primary">Try viewing their profile</a>
        </div>
      </main>
    )
  }

  return (
    <main className="container page page--narrow">
      <p className="back-row">
        <a href={isEdit ? `#/staff/${id}` : '#/'} className="btn btn--ghost btn--sm">
          <IconArrowLeft size={15} /> {isEdit ? 'Back to profile' : 'Back to directory'}
        </a>
      </p>

      <section className="form-card" aria-labelledby="form-title">
        <header className="form-card__head">
          <h1 id="form-title">{isEdit ? 'Edit staff member' : 'Add a staff member'}</h1>
          <p>
            {isEdit
              ? 'Update the details below and save your changes.'
              : 'Fill in the details below to add a new member to the hotel team.'}
          </p>
        </header>

        {serverError && (
          <div className="form-banner" role="alert">
            <IconAlert size={16} />
            <span>{serverError}</span>
          </div>
        )}

        <form ref={formRef} onSubmit={handleSubmit} noValidate>
          <fieldset disabled={formStatus === 'loading' || formStatus === 'submitting'}>
            <legend className="sr-only">Staff details</legend>

            <div className="form-row">
              <Field label="Full name" htmlFor="fullName" error={errors.fullName} required>
                <input
                  id="fullName"
                  name="fullName"
                  type="text"
                  autoComplete="name"
                  placeholder="e.g. Priya Sharma"
                  value={values.fullName}
                  onChange={(e) => handleChange('fullName', e.target.value)}
                  aria-invalid={Boolean(errors.fullName)}
                  aria-describedby={errors.fullName ? 'fullName-error' : undefined}
                />
              </Field>

              <Field label="Email" htmlFor="email" error={errors.email} required>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="e.g. priya@hotel.com"
                  value={values.email}
                  onChange={(e) => handleChange('email', e.target.value)}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'email-error' : undefined}
                />
              </Field>
            </div>

            <div className="form-row">
              <Field label="Phone" htmlFor="phone" error={errors.phone} required>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  placeholder="e.g. 9876543210"
                  value={values.phone}
                  onChange={(e) => handleChange('phone', e.target.value)}
                  aria-invalid={Boolean(errors.phone)}
                  aria-describedby={errors.phone ? 'phone-error' : undefined}
                />
              </Field>

              <Field label="Joining date" htmlFor="joiningDate" error={errors.joiningDate} required>
                <input
                  id="joiningDate"
                  name="joiningDate"
                  type="date"
                  value={values.joiningDate}
                  onChange={(e) => handleChange('joiningDate', e.target.value)}
                  aria-invalid={Boolean(errors.joiningDate)}
                  aria-describedby={errors.joiningDate ? 'joiningDate-error' : undefined}
                />
              </Field>
            </div>

            <div className="form-row">
              <Field label="Role" htmlFor="role" error={errors.role} required>
                <Dropdown
                  id="role"
                  value={values.role}
                  placeholder="Select role"
                  options={ROLES}
                  onChange={(value) => handleRoleChange(value)}
                  invalid={Boolean(errors.role)}
                />
              </Field>

              <Field
                label="Department"
                htmlFor="department"
                error={errors.department}
                hint="Auto-suggested from role — you can change it."
                required
              >
                <Dropdown
                  id="department"
                  value={values.department}
                  placeholder="Select department"
                  options={DEPARTMENTS}
                  onChange={(value) => {
                    departmentTouchedRef.current = true
                    handleChange('department', value)
                  }}
                  invalid={Boolean(errors.department)}
                />
              </Field>
            </div>

            <div className="form-row">
              <Field label="Shift" htmlFor="shift" error={errors.shift} required>
                <Dropdown
                  id="shift"
                  value={values.shift}
                  placeholder="Select shift"
                  options={SHIFTS}
                  onChange={(value) => handleChange('shift', value)}
                  invalid={Boolean(errors.shift)}
                />
              </Field>

              <Field label="Status" htmlFor="status" error={errors.status} required>
                <Dropdown
                  id="status"
                  value={values.status}
                  placeholder="Select status"
                  options={STATUSES}
                  onChange={(value) => handleChange('status', value)}
                  invalid={Boolean(errors.status)}
                />
              </Field>
            </div>
          </fieldset>

          <div className="form-actions">
            <a href={isEdit ? `#/staff/${id}` : '#/'} className="btn btn--ghost">Cancel</a>
            <button type="submit" className="btn btn--primary" disabled={formStatus === 'submitting'}>
              {formStatus === 'submitting' && <IconSpinner size={16} />}
              {isEdit ? 'Save changes' : 'Add staff member'}
            </button>
          </div>
        </form>
      </section>
    </main>
  )
}

function Field({ label, htmlFor, error, hint, required, children }) {
  return (
    <div className="field">
      <label htmlFor={htmlFor}>
        {label}
        {required && <span className="field__required" aria-hidden="true"> *</span>}
      </label>
      {children}
      {hint && !error && <p className="field__hint">{hint}</p>}
      {error && (
        <p className="field__error" id={`${htmlFor}-error`} role="alert">{error}</p>
      )}
    </div>
  )
}

function Dropdown({ id, value, onChange, options, placeholder, invalid }) {
  const describedBy = invalid ? `${id}-error` : undefined
  return (
    <span className="select-wrap select-wrap--block">
      <select
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-invalid={invalid || undefined}
        aria-describedby={describedBy}
      >
        <option value="" disabled>{placeholder}</option>
        {options.map((option) => (
          <option key={option} value={option}>{option}</option>
        ))}
      </select>
      <IconChevronDown size={15} />
    </span>
  )
}
