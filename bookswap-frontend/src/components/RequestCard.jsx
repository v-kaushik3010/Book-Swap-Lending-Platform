import React, { useState } from 'react'
import { requestAPI } from '../services/api'
import toast from 'react-hot-toast'
import { Check, X, RotateCw } from 'lucide-react'
import { format } from 'date-fns'

export default function RequestCard({ request, isOwner, onRefresh }) {
  const [loading, setLoading] = useState(false)

  const handleApprove = async () => {
    setLoading(true)
    try {
      await requestAPI.approveRequest(request.id)
      toast.success('Request approved!')
      onRefresh()
    } catch (error) {
      toast.error('Failed to approve request')
    } finally {
      setLoading(false)
    }
  }

  const handleReject = async () => {
    setLoading(true)
    try {
      await requestAPI.rejectRequest(request.id)
      toast.success('Request rejected')
      onRefresh()
    } catch (error) {
      toast.error('Failed to reject request')
    } finally {
      setLoading(false)
    }
  }

  const handleReturn = async () => {
    setLoading(true)
    try {
      await requestAPI.returnBook(request.id)
      toast.success('Book returned successfully!')
      onRefresh()
    } catch (error) {
      toast.error('Failed to return book')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="bg-white rounded-lg shadow p-6 border-l-4 border-blue-600">
      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <h3 className="text-xl font-bold">{request.book?.title}</h3>
          <p className="text-gray-600">{request.book?.author}</p>
          
          <div className="mt-4 space-y-2">
            <p><strong>Type:</strong> {request.requestType}</p>
            <p><strong>Status:</strong> <span className={`px-2 py-1 rounded text-white text-sm ${
              request.status === 'APPROVED' ? 'bg-green-600' :
              request.status === 'REJECTED' ? 'bg-red-600' :
              request.status === 'PENDING' ? 'bg-yellow-600' : 'bg-blue-600'
            }`}>{request.status}</span></p>
            
            {request.borrowStartDate && (
              <p><strong>From:</strong> {format(new Date(request.borrowStartDate), 'MMM dd, yyyy')}</p>
            )}
            {request.borrowEndDate && (
              <p><strong>To:</strong> {format(new Date(request.borrowEndDate), 'MMM dd, yyyy')}</p>
            )}
            
            {request.message && (
              <p><strong>Message:</strong> {request.message}</p>
            )}
          </div>
        </div>

        <div>
          {isOwner ? (
            <div className="space-y-2">
              <p className="text-sm text-gray-600">Request from: <strong>{request.requester?.firstName} {request.requester?.lastName}</strong></p>
              
              {request.status === 'PENDING' && (
                <div className="flex gap-2">
                  <button
                    onClick={handleApprove}
                    disabled={loading}
                    className="flex-1 bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 disabled:opacity-50 flex items-center justify-center gap-2"
                  >
                    <Check size={18} />
                    Approve
                  </button>
                  <button
                    onClick={handleReject}
                    disabled={loading}
                    className="flex-1 bg-red-600 text-white py-2 rounded-lg hover:bg-red-700 disabled:opacity-50 flex items-center justify-center gap-2"
                  >
                    <X size={18} />
                    Reject
                  </button>
                </div>
              )}

              {request.status === 'APPROVED' && (
                <button
                  onClick={handleReturn}
                  disabled={loading}
                  className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 disabled:opacity-50 flex items-center justify-center gap-2"
                >
                  <RotateCw size={18} />
                  Mark as Returned
                </button>
              )}
            </div>
          ) : (
            <div>
              <p className="text-sm text-gray-600">Owner: <strong>{request.bookOwner?.firstName} {request.bookOwner?.lastName}</strong></p>
              {request.status === 'APPROVED' && (
                <button
                  onClick={handleReturn}
                  disabled={loading}
                  className="w-full mt-4 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 disabled:opacity-50 flex items-center justify-center gap-2"
                >
                  <RotateCw size={18} />
                  Return Book
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
