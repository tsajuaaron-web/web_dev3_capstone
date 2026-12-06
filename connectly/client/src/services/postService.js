import api from './api'

export const postService = {
  list: (params) => api.get('/posts', { params }),
  create: (post) => api.post('/posts', post),
  remove: (id) => api.delete(`/posts/${id}`),
  like: (id) => api.post(`/posts/${id}/like`),
  comment: (id, text) => api.post(`/posts/${id}/comments`, { text }),
  toggleBookmark: (id) => api.post(`/posts/${id}/bookmark`),
}
