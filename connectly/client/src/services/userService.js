import api from './api'

export const userService = {
  search: (query) => api.get('/users', { params: { search: query } }),
  profile: (username) => api.get(`/users/${username}`),
  updateProfile: (details) => api.patch('/users/me', details),
  follow: (id) => api.post(`/users/${id}/follow`),
}
