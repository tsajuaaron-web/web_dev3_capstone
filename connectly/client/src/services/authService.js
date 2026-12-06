import api from './api'

export const authService = {
  login: (credentials) => api.post('/auth/login', credentials),
  signup: (details) => api.post('/auth/signup', details),
  register: (details) => api.post('/auth/signup', details),
  logout: () => api.post('/auth/logout'),
  me: () => api.get('/auth/me'),
}
