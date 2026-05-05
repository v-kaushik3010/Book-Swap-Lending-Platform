import React, { useState, useEffect } from 'react'
import { notificationAPI } from '../services/api'
import toast from 'react-hot-toast'
import { Bell, X, Loader } from 'lucide-react'
import { formatDistanceToNow } from 'date-fns'

export default function NotificationPanel() {
  const [notifications, setNotifications] = useState([])
  const [loading, setLoading] = useState(true)
  const [showAll, setShowAll] = useState(false)

  useEffect(() => {
    fetchNotifications()
    const interval = setInterval(fetchNotifications, 30000)
    return () => clearInterval(interval)
  }, [])

  const fetchNotifications = async () => {
    try {
      const response = await notificationAPI.getNotifications()
      setNotifications(response.data)
    } catch (error) {
      console.error('Failed to load notifications')
    } finally {
      setLoading(false)
    }
  }

  const handleMarkAsRead = async (id) => {
    try {
      await notificationAPI.markAsRead(id)
      setNotifications(notifications.map(n => 
        n.id === id ? { ...n, isRead: true } : n
      ))
    } catch (error) {
      toast.error('Failed to mark as read')
    }
  }

  const displayedNotifications = showAll ? notifications : notifications.slice(0, 5)
  const unreadCount = notifications.filter(n => !n.isRead).length

  return (
    <div className="bg-white rounded-lg shadow-lg max-w-md">
      <div className="p-4 border-b border-gray-200 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Bell size={20} className="text-blue-600" />
          <h3 className="font-bold text-lg">Notifications</h3>
          {unreadCount > 0 && (
            <span className="bg-red-600 text-white text-xs px-2 py-1 rounded-full">{unreadCount}</span>
          )}
        </div>
      </div>

      {loading ? (
        <div className="p-8 flex justify-center">
          <Loader className="animate-spin text-blue-600" size={24} />
        </div>
      ) : notifications.length === 0 ? (
        <div className="p-4 text-center text-gray-600">
          No notifications yet
        </div>
      ) : (
        <div className="max-h-96 overflow-y-auto">
          {displayedNotifications.map(notification => (
            <div
              key={notification.id}
              className={`p-4 border-b border-gray-100 cursor-pointer hover:bg-gray-50 transition ${
                notification.isRead ? '' : 'bg-blue-50'
              }`}
              onClick={() => handleMarkAsRead(notification.id)}
            >
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <p className="font-semibold text-gray-800">{notification.title}</p>
                  <p className="text-sm text-gray-600">{notification.message}</p>
                  <p className="text-xs text-gray-500 mt-2">
                    {formatDistanceToNow(new Date(notification.createdAt), { addSuffix: true })}
                  </p>
                </div>
                {!notification.isRead && (
                  <div className="w-2 h-2 bg-blue-600 rounded-full mt-1 ml-2" />
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {notifications.length > 5 && (
        <button
          onClick={() => setShowAll(!showAll)}
          className="w-full p-3 text-blue-600 font-semibold hover:bg-gray-50 text-center"
        >
          {showAll ? 'Show Less' : `Show All (${notifications.length})`}
        </button>
      )}
    </div>
  )
}
