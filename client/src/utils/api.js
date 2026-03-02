// In dev, use same origin so Vite proxy can forward /api to the server (no CORS, one URL)
export const API_BASE = import.meta.env.DEV
  ? '/api'
  : (import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api')

// Base URL for images (strip trailing /api if present)
export const IMAGE_BASE = API_BASE.replace(/\/api\/?$/, '')

async function handleResponse(response) {
  const text = await response.text()
  
  if (!response.ok) {
    let error
    try {
      error = JSON.parse(text)
    } catch {
      error = { message: text || `HTTP ${response.status}: ${response.statusText}` }
    }
    const message = error?.message || 'Something went wrong'
    throw new Error(message)
  }
  
  try {
    if (!text) return null
    return JSON.parse(text)
  } catch (error) {
    throw new Error('Invalid response from server')
  }
}

export async function apiClient(path, options = {}) {
  const headers = {
    'Content-Type': 'application/json',
    ...(options.headers || {}),
  }

  const url = `${API_BASE}${path}`

  try {
    const response = await fetch(url, {
      ...options,
      headers,
      credentials: 'include',
    })

    if (response.status === 204) {
      return null
    }

    const data = await handleResponse(response)
    return data
  } catch (error) {
    if (error.name === 'TypeError' && error.message.includes('fetch')) {
      throw new Error('Cannot connect to server. Please check if the server is running.')
    }
    throw error
  }
}

const ACTIVE_TEMPLE_KEY = 'active_temple_slug'

export function getActiveTempleSlug() {
  try {
    const v = localStorage.getItem(ACTIVE_TEMPLE_KEY)
    return v ? String(v).toLowerCase().trim() : null
  } catch {
    return null
  }
}

export function setActiveTempleSlug(slug) {
  try {
    if (slug) {
      localStorage.setItem(ACTIVE_TEMPLE_KEY, String(slug).toLowerCase().trim())
    } else {
      localStorage.removeItem(ACTIVE_TEMPLE_KEY)
    }
  } catch {
    // ignore
  }
}

function withTempleQuery(path) {
  const slug = getActiveTempleSlug()
  if (!slug) return path
  const join = path.includes('?') ? '&' : '?'
  return `${path}${join}templeSlug=${encodeURIComponent(slug)}`
}

// Health check function
export async function checkDatabaseHealth() {
  try {
    const response = await fetch(`${API_BASE.replace('/api', '')}/api/health/db`)
    const data = await response.json()
    return data
  } catch (error) {
    console.error('Database health check failed:', error)
    return { status: 'error', message: 'Cannot connect to database' }
  }
}

export async function fetchEvents() {
  return apiClient(withTempleQuery('/events'))
}

export async function fetchEvent(id) {
  return apiClient(`/events/${id}`)
}

export async function createDonation(payload) {
  return apiClient('/donations', {
    method: 'POST',
    body: JSON.stringify(payload),
  })
}

export async function createDonationOrder(payload) {
  return apiClient('/donations/create-order', {
    method: 'POST',
    body: JSON.stringify(payload),
  })
}

export async function submitContactMessage(payload) {
  return apiClient('/contact', {
    method: 'POST',
    body: JSON.stringify(payload),
  })
}

export async function fetchCommittee() {
  return apiClient(withTempleQuery('/committee'))
}

export async function fetchDonations(adminPassword) {
  return apiClient(`/donations?adminPassword=${encodeURIComponent(adminPassword)}`)
}

export async function fetchRecentDonors() {
  return apiClient('/donations/recent')
}

export async function fetchDonationPublicSummary() {
  return apiClient('/donations/public-summary')
}

// Admin functions
export async function createEvent(payload, adminPassword) {
  return apiClient('/events', {
    method: 'POST',
    body: JSON.stringify({ ...payload, templeSlug: getActiveTempleSlug(), adminPassword }),
  })
}

export async function updateEvent(id, payload, adminPassword) {
  return apiClient(`/events/${id}`, {
    method: 'PUT',
    body: JSON.stringify({ ...payload, templeSlug: getActiveTempleSlug(), adminPassword }),
  })
}

export async function deleteEvent(id, adminPassword) {
  return apiClient(`/events/${id}`, {
    method: 'DELETE',
    body: JSON.stringify({ adminPassword }),
  })
}

export async function createCommitteeMember(payload, adminPassword) {
  return apiClient('/committee', {
    method: 'POST',
    body: JSON.stringify({ ...payload, templeSlug: getActiveTempleSlug(), adminPassword }),
  })
}

export async function updateCommitteeMember(id, payload, adminPassword) {
  return apiClient(`/committee/${id}`, {
    method: 'PUT',
    body: JSON.stringify({ ...payload, templeSlug: getActiveTempleSlug(), adminPassword }),
  })
}

export async function deleteCommitteeMember(id, adminPassword) {
  return apiClient(`/committee/${id}`, {
    method: 'DELETE',
    body: JSON.stringify({ adminPassword }),
  })
}

// Temples (multi-site)
export async function fetchTemples(includeInactive = false) {
  const qs = includeInactive ? '?includeInactive=true' : ''
  return apiClient(`/temples${qs}`)
}

export async function verifySuperAdmin() {
  return apiClient('/temples/auth', {
    method: 'POST',
  })
}

export async function createTemple(payload) {
  return apiClient('/temples', {
    method: 'POST',
    body: JSON.stringify(payload),
  })
}

export async function updateTemple(id, payload) {
  return apiClient(`/temples/${id}`, {
    method: 'PUT',
    body: JSON.stringify(payload),
  })
}

export async function deleteTemple(id) {
  return apiClient(`/temples/${id}`, {
    method: 'DELETE',
  })
}

// File upload (for images/photos)
export async function uploadImage(file) {
  const formData = new FormData()
  formData.append('file', file)

  try {
    const response = await fetch(`${API_BASE}/upload`, {
      method: 'POST',
      body: formData,
      credentials: 'include',
    })

    if (!response.ok) {
      let error
      try {
        error = await response.json()
      } catch {
        error = { message: `HTTP ${response.status}: ${response.statusText}` }
      }
      const message = error?.message || 'Failed to upload image'
      throw new Error(message)
    }

    const data = await response.json()
    return data
  } catch (error) {
    if (error.name === 'TypeError' && error.message.includes('fetch')) {
      console.error('Network error during upload:', error)
      throw new Error('Cannot upload image. Please check if the server is running.')
    }
    throw error
  }
}

