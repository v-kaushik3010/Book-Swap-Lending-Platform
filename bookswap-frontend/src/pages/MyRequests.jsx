import React, { useEffect, useState } from 'react'
import { requestAPI } from '../services/api'
import RequestCard from '../components/RequestCard'
import toast from 'react-hot-toast'
import { Inbox, CheckCircle, XCircle, Loader } from 'lucide-react'

export default function MyRequests() {
  const [myRequests, setMyRequests] = useState([])
  const [ownerRequests, setOwnerRequests] = useState([])
  const [activeTab, setActiveTab] = useState('my-requests')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchRequests()
  }, [])

  const fetchRequests = async () => {
    setLoading(true)
    try {
      const [myRes, ownerRes] = await Promise.all([
        requestAPI.getMyRequests(),
        requestAPI.getOwnerRequests()
      ])
      setMyRequests(myRes.data)
      setOwnerRequests(ownerRes.data)
    } catch (error) {
      toast.error('Failed to load requests')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex gap-4 mb-6">
        <button
          onClick={() => setActiveTab('my-requests')}
          className={`px-6 py-3 rounded-lg font-semibold flex items-center gap-2 ${
            activeTab === 'my-requests' ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-700'
          }`}
        >
          <Inbox size={20} />
          My Requests
        </button>
        <button
          onClick={() => setActiveTab('owner-requests')}
          className={`px-6 py-3 rounded-lg font-semibold flex items-center gap-2 ${
            activeTab === 'owner-requests' ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-700'
          }`}
        >
          <Inbox size={20} />
          Requests to Me
        </button>
      </div>

      {loading ? (
        <div className="flex justify-center items-center h-64">
          <Loader className="animate-spin text-blue-600" size={40} />
        </div>
      ) : (
        <div className="space-y-4">
          {activeTab === 'my-requests' && (
            <>
              {myRequests.length === 0 ? (
                <div className="text-center py-8 text-gray-600">
                  No requests yet
                </div>
              ) : (
                myRequests.map(request => (
                  <RequestCard key={request.id} request={request} isOwner={false} onRefresh={fetchRequests} />
                ))
              )}
            </>
          )}

          {activeTab === 'owner-requests' && (
            <>
              {ownerRequests.length === 0 ? (
                <div className="text-center py-8 text-gray-600">
                  No requests from others
                </div>
              ) : (
                ownerRequests.map(request => (
                  <RequestCard key={request.id} request={request} isOwner={true} onRefresh={fetchRequests} />
                ))
              )}
            </>
          )}
        </div>
      )}
    </div>
  )
}
