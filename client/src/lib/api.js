const API_BASE = 'https://testaug.onrender.com/api'

async function request(path, options = {}) {
  let response
  try {
    response = await fetch(`${API_BASE}${path}`, {
      headers: { 'Content-Type': 'application/json' },
      ...options,
    })
  } catch {
    throw new Error('Could not reach the server. Check your connection and try again.')
  }

  let body = null
  try {
    body = await response.json()
  } catch {
    body = null
  }

  if (!response.ok || body?.success === false) {
    throw new Error(body?.error || body?.message || `Request failed (${response.status}).`)
  }

  return body
}

export async function getStaff({ page = 1, limit = PAGE_SIZE, filters = {} }) {
  const search = new URLSearchParams({ page: String(page), limit: String(limit) })
  Object.entries(filters).forEach(([key, value]) => {
    if (value) search.set(key, value)
  })

  const body = await request(`/staff?${search.toString()}`)
  return {
    staff: Array.isArray(body.data) ? body.data : [],
    meta: body.meta ?? null,
  }
}

export async function getStaffById(id) {
  const body = await request(`/staff/${encodeURIComponent(id)}`)
  return body.data
}

export async function createStaff(payload) {
  const body = await request('/staff', { method: 'POST', body: JSON.stringify(payload) })
  return body.data
}

export async function updateStaff(id, payload) {
  const body = await request(`/staff/${encodeURIComponent(id)}`, {
    method: 'PUT',
    body: JSON.stringify(payload),
  })
  return body.data
}
