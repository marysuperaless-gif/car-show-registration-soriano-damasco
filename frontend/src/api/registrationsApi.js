import { getRegistrations as getSampleRegistrations, getSummary as getSampleSummary } from './sample-data.js'

export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5205'
export const USING_SAMPLE_DATA = import.meta.env.VITE_USE_SAMPLE_DATA === 'true'

async function getJson(path) {
  const response = await fetch(`${API_BASE_URL.replace(/\/+$/, '')}${path}`, {
    headers: { Accept: 'application/json' },
  })
  if (!response.ok) throw new Error(`API request failed (${response.status})`)
  return response.json()
}

export async function getRegistrations({ search = '', type = 'all', status = 'all', page = 1, pageSize = 10 } = {}) {
  if (USING_SAMPLE_DATA) return getSampleRegistrations({ search, type, status, page, pageSize })

  const query = new URLSearchParams({ page: String(page), pageSize: String(pageSize) })
  if (search.trim()) query.set('participantName', search.trim())
  if (type !== 'all') query.set('type', type)
  if (status !== 'all') query.set('status', status)
  const result = await getJson(`/api/registrations?${query}`)
  return { items: result.items, total: result.totalCount }
}

export async function getSummary() {
  if (USING_SAMPLE_DATA) return getSampleSummary()
  return getJson('/api/registrations/summary')
}
