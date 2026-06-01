import axios from 'axios'

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:8080/api'

const api = axios.create({
  baseURL: API_BASE,
  headers: { 'Content-Type': 'application/json' }
})

export const dashboardAPI = {
  getStats: () => api.get('/dashboard/stats').then(r => r.data),
  getPerformance: () => api.get('/dashboard/performance').then(r => r.data)
}

export const vehicleAPI = {
  getAll: () => api.get('/vehicles').then(r => r.data),
  getStatusDistribution: () => api.get('/vehicles/status-distribution').then(r => r.data),
  create: (v) => api.post('/vehicles', v).then(r => r.data),
  update: (id, v) => api.put(`/vehicles/${id}`, v).then(r => r.data),
  delete: (id) => api.delete(`/vehicles/${id}`)
}

export const driverAPI = {
  getAll: () => api.get('/drivers').then(r => r.data),
  create: (d) => api.post('/drivers', d).then(r => r.data),
  update: (id, d) => api.put(`/drivers/${id}`, d).then(r => r.data),
  delete: (id) => api.delete(`/drivers/${id}`)
}

export const shipmentAPI = {
  getAll: () => api.get('/shipments').then(r => r.data),
  getByStatus: (status) => api.get(`/shipments/by-status/${encodeURIComponent(status)}`).then(r => r.data),
  updateStatus: (id, status) => api.patch(`/shipments/${id}/status`, { status }).then(r => r.data),
  byRegion: () => api.get('/shipments/by-region').then(r => r.data),
  create: (s) => api.post('/shipments', s).then(r => r.data),
  delete: (id) => api.delete(`/shipments/${id}`)
}

export default api
