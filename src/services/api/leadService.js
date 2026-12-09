// ============================================================================
// LEAD SERVICE — UI components only ever call submitLead(formData).
//
// formData is the *internal* normalized shape (see data/leadSchema.js).
// toApiPayload() maps it to whatever your backend expects — edit ONLY that
// function (and ENDPOINTS) when your real API is ready.
// ============================================================================
import { apiClient, USE_MOCK_API } from './apiClient'

const ENDPOINTS = {
  lead: '/api/leads', // EDIT: your real endpoint path
}

/** Map internal lead data -> backend payload. EDIT this for your API. */
function toApiPayload(lead) {
  const { referenceFiles = [], ...rest } = lead
  const hasFiles = referenceFiles.length > 0
  if (!hasFiles) return rest

  // Files present -> multipart. Backends such as ASP.NET / Laravel read this natively.
  const form = new FormData()
  Object.entries(rest).forEach(([key, value]) => {
    form.append(key, Array.isArray(value) ? JSON.stringify(value) : value ?? '')
  })
  referenceFiles.forEach((file) => form.append('referenceFiles', file))
  return form
}

/** Map backend response -> what the UI needs. EDIT if your response differs. */
function fromApiResponse(data) {
  return { ok: true, id: data?.id ?? null }
}

/** Simulated request used while VITE_USE_MOCK_API=true. */
async function mockSubmit(lead) {
  await new Promise((r) => setTimeout(r, 1100))
  // Append ?fail=1 to the contact URL to rehearse the error state.
  if (typeof window !== 'undefined' && new URLSearchParams(window.location.search).has('fail')) {
    throw new Error('mock failure')
  }
  // eslint-disable-next-line no-console
  console.info('[mock lead]', lead)
  return { ok: true, id: `mock-${Date.now()}` }
}

export async function submitLead(lead) {
  if (USE_MOCK_API) return mockSubmit(lead)
  const data = await apiClient.post(ENDPOINTS.lead, toApiPayload(lead))
  return fromApiResponse(data)
}
