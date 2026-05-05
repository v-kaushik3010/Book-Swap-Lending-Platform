import React, { useState } from 'react'
import { requestAPI } from '../services/api'
import toast from 'react-hot-toast'
import { Send } from 'lucide-react'

export default function BookRequestCard({ bookId }) {
  const [requestType, setRequestType] = useState('BORROW')
  const [borrowDays, setBorrowDays] = useState(14)
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      await requestAPI.createRequest({
        bookId,
        requestType,
        message,
        borrowDays: requestType === 'BORROW' ? borrowDays : null
      })
      toast.success('Request sent successfully!')
      setMessage('')
    } catch (error) {
      toast.error('Failed to send request')
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="bg-blue-50 p-4 rounded-lg">
      <div className="space-y-3">
        <div>
          <label className="block text-sm font-semibold mb-2">Request Type</label>
          <select
            value={requestType}
            onChange={(e) => setRequestType(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg"
          >
            <option value="BORROW">Borrow</option>
            <option value="SWAP">Swap</option>
            <option value="DONATE">Donate</option>
          </select>
        </div>

        {requestType === 'BORROW' && (
          <div>
            <label className="block text-sm font-semibold mb-2">Borrow Duration (days)</label>
            <input
              type="number"
              min="1"
              max="30"
              value={borrowDays}
              onChange={(e) => setBorrowDays(parseInt(e.target.value))}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg"
            />
          </div>
        )}

        <div>
          <label className="block text-sm font-semibold mb-2">Message</label>
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Add a message to the book owner..."
            className="w-full px-3 py-2 border border-gray-300 rounded-lg resize-none"
            rows="3"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 disabled:opacity-50 flex items-center justify-center gap-2 font-semibold"
        >
          <Send size={18} />
          {loading ? 'Sending...' : `Send ${requestType} Request`}
        </button>
      </div>
    </form>
  )
}
