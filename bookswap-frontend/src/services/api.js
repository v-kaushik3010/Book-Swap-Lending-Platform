import axios from 'axios'
import { useAuthStore } from '../context/authStore'

const API_BASE_URL = 'http://localhost:8080/api'

const axiosInstance = axios.create({
  baseURL: API_BASE_URL,
})

axiosInstance.interceptors.request.use((config) => {
  const token = useAuthStore.getState().token
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

export const authAPI = {
  register: (data) => axiosInstance.post('/auth/register', data),
  login: (data) => axiosInstance.post('/auth/login', data),
  getProfile: () => axiosInstance.get('/users/profile/me'),
  updateProfile: (userId, data) => axiosInstance.put(`/users/${userId}`, data),
}

export const bookAPI = {
  addBook: (data) => axiosInstance.post('/books', data),
  getBook: (id) => axiosInstance.get(`/books/${id}`),
  searchBooks: (query, page = 0, size = 10) => 
    axiosInstance.get('/books', { params: { q: query, page, size } }),
  filterByGenre: (genre, page = 0, size = 10) =>
    axiosInstance.get('/books/filter/genre', { params: { genre, page, size } }),
  filterByLocation: (location, page = 0, size = 10) =>
    axiosInstance.get('/books/filter/location', { params: { location, page, size } }),
  getMyBooks: () => axiosInstance.get('/books/my-library'),
  updateBook: (id, data) => axiosInstance.put(`/books/${id}`, data),
  deleteBook: (id) => axiosInstance.delete(`/books/${id}`),
  updateAvailability: (id, availability) =>
    axiosInstance.patch(`/books/${id}/availability`, null, { params: { availability } }),
}

export const requestAPI = {
  createRequest: (data) => axiosInstance.post('/requests', data),
  getRequest: (id) => axiosInstance.get(`/requests/${id}`),
  getMyRequests: () => axiosInstance.get('/requests/my-requests'),
  getOwnerRequests: () => axiosInstance.get('/requests/owner-requests'),
  approveRequest: (id) => axiosInstance.put(`/requests/${id}/approve`),
  rejectRequest: (id) => axiosInstance.put(`/requests/${id}/reject`),
  returnBook: (id) => axiosInstance.put(`/requests/${id}/return`),
}

export const reviewAPI = {
  createReview: (data) => axiosInstance.post('/reviews', data),
  getReview: (id) => axiosInstance.get(`/reviews/${id}`),
  getUserReviews: (userId) => axiosInstance.get(`/reviews/user/${userId}`),
}

export const notificationAPI = {
  getNotifications: () => axiosInstance.get('/notifications'),
  getUnreadNotifications: () => axiosInstance.get('/notifications/unread'),
  markAsRead: (id) => axiosInstance.put(`/notifications/${id}/read`),
}

export default axiosInstance
