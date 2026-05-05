import { create } from 'zustand'

export const useAuthStore = create((set) => ({
  user: null,
  token: localStorage.getItem('token') || null,
  refreshToken: localStorage.getItem('refreshToken') || null,
  isAuthenticated: !!localStorage.getItem('token'),

  setAuth: (user, token, refreshToken) => {
    localStorage.setItem('token', token)
    localStorage.setItem('refreshToken', refreshToken)
    localStorage.setItem('user', JSON.stringify(user))
    set({ user, token, refreshToken, isAuthenticated: true })
  },

  logout: () => {
    localStorage.removeItem('token')
    localStorage.removeItem('refreshToken')
    localStorage.removeItem('user')
    set({ user: null, token: null, refreshToken: null, isAuthenticated: false })
  },

  loadFromStorage: () => {
    const user = localStorage.getItem('user')
    set({ user: user ? JSON.parse(user) : null })
  }
}))

export const useNotificationStore = create((set) => ({
  notifications: [],
  unreadCount: 0,

  addNotification: (notification) => 
    set((state) => ({
      notifications: [notification, ...state.notifications],
      unreadCount: state.unreadCount + 1
    })),

  markAsRead: (notificationId) =>
    set((state) => ({
      notifications: state.notifications.map(n => 
        n.id === notificationId ? { ...n, isRead: true } : n
      ),
      unreadCount: Math.max(0, state.unreadCount - 1)
    })),

  setNotifications: (notifications) =>
    set({ 
      notifications,
      unreadCount: notifications.filter(n => !n.isRead).length
    })
}))

export const useBookStore = create((set) => ({
  books: [],
  selectedBook: null,
  loading: false,

  setBooks: (books) => set({ books }),
  setSelectedBook: (book) => set({ selectedBook: book }),
  setLoading: (loading) => set({ loading })
}))
