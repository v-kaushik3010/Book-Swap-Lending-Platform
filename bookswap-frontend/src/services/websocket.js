import React, { useEffect } from 'react'
import { useAuthStore } from '../context/authStore'

export const useWebSocket = () => {
  const token = useAuthStore((state) => state.token)

  useEffect(() => {
    if (!token) return

    const ws = new WebSocket(`ws://localhost:8080/ws/notifications?token=${token}`)

    ws.onopen = () => {
      console.log('WebSocket connected')
    }

    ws.onmessage = (event) => {
      const notification = JSON.parse(event.data)
      console.log('Notification received:', notification)
      // Handle notification
    }

    ws.onerror = (error) => {
      console.error('WebSocket error:', error)
    }

    ws.onclose = () => {
      console.log('WebSocket disconnected')
    }

    return () => {
      if (ws.readyState === WebSocket.OPEN) {
        ws.close()
      }
    }
  }, [token])
}
