import api from './api'

export const communityService = {
  list: () => api.get('/communities'),
  join: (id) => api.post(`/communities/${id}/join`),
  leave: (id) => api.delete(`/communities/${id}/members/me`),
}
