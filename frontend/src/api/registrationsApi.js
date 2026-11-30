import { getRegistrations as getSampleRegistrations, getSummary as getSampleSummary } from './sample-data.js'

// The expected API base is configurable, but calls remain on sample data until the
// backend developer confirms the deployed port and response contract.
export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5205'
export const getRegistrations = getSampleRegistrations
export const getSummary = getSampleSummary
