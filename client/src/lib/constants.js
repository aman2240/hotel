export const ROLES = [
  'Chef',
  'Front Desk',
  'General Manager',
  'Housekeeping',
  'Maintenance',
  'Security',
  'Waiter',
]

export const DEPARTMENTS = [
  'Engineering',
  'Food & Beverage',
  'Front Office',
  'Housekeeping',
  'Management',
  'Security',
]

export const SHIFTS = ['Morning', 'Evening', 'Night']

export const STATUSES = ['Active', 'On Leave', 'Inactive']

export const ROLE_DEFAULT_DEPARTMENT = {
  Chef: 'Food & Beverage',
  Waiter: 'Food & Beverage',
  'Front Desk': 'Front Office',
  Housekeeping: 'Housekeeping',
  Maintenance: 'Engineering',
  'General Manager': 'Management',
  Security: 'Security',
}

export const PAGE_SIZE = 8

export const FILTER_FIELDS = [
  { key: 'role', label: 'Role', options: ROLES, placeholder: 'All roles' },
  { key: 'department', label: 'Department', options: DEPARTMENTS, placeholder: 'All departments' },
  { key: 'shift', label: 'Shift', options: SHIFTS, placeholder: 'All shifts' },
  { key: 'status', label: 'Status', options: STATUSES, placeholder: 'All statuses' },
]
