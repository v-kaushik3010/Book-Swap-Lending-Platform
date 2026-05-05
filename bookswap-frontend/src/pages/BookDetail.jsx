import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { bookAPI, bookRequestAPI } from '../services/api'
import { useAuthStore } from '../context/authStore'
import BookRequestCard from '../components/BookRequestCard'
import toast from 'react-hot-toast'
import { Star, Loader } from 'lucide-react'

export default function BookDetail() {
  const { id } = useParams()
  const [book, setBook] = useState(null)
  const [loading, setLoading] = useState(true)
  const user = useAuthStore((state) => state.user)

  useEffect(() => {
    const fetchBook = async () => {
      try {
        const response = await bookAPI.getBook(id)
        setBook(response.data)
      } catch (error) {
        toast.error('Failed to load book')
      } finally {
        setLoading(false)
      }
    }
    fetchBook()
  }, [id])

  if (loading) return <div className="flex justify-center items-center h-screen"><Loader className="animate-spin" /></div>
  if (!book) return <div className="text-center mt-8">Book not found</div>

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="bg-white rounded-lg shadow-lg p-8">
        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <img 
              src={book.coverImageUrl || 'https://via.placeholder.com/300x400'} 
              alt={book.title}
              className="w-full rounded-lg shadow-md"
            />
          </div>

          <div>
            <h1 className="text-3xl font-bold mb-2">{book.title}</h1>
            <p className="text-lg text-gray-600 mb-4">by {book.author}</p>

            <div className="flex items-center gap-2 mb-4">
              <div className="flex text-yellow-400">
                {[...Array(5)].map((_, i) => <Star key={i} size={20} fill="currentColor" />)}
              </div>
            </div>

            <div className="space-y-3 mb-6">
              <p><strong>ISBN:</strong> {book.isbn}</p>
              <p><strong>Genre:</strong> {book.genre}</p>
              <p><strong>Year:</strong> {book.publishYear}</p>
              <p><strong>Condition:</strong> <span className="text-green-600">{book.condition}</span></p>
              <p><strong>Availability:</strong> <span className={book.availability === 'AVAILABLE' ? 'text-green-600' : 'text-red-600'}>{book.availability}</span></p>
              <p><strong>Location:</strong> {book.location}</p>
            </div>

            <p className="text-gray-700 mb-6">{book.description}</p>

            <div className="bg-gray-50 p-4 rounded-lg mb-6">
              <h3 className="font-semibold mb-2">Owned by</h3>
              <p className="text-lg">{book.owner?.firstName} {book.owner?.lastName}</p>
              <p className="text-sm text-gray-600">Rating: ⭐ {book.owner?.rating}</p>
            </div>

            {user?.id !== book.owner?.id && book.availability === 'AVAILABLE' && (
              <BookRequestCard bookId={id} />
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
