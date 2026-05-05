import React, { useEffect, useState } from 'react'
import { bookAPI } from '../services/api'
import BookCard from '../components/BookCard'
import AddBookModal from '../components/AddBookModal'
import { Plus, Loader } from 'lucide-react'
import toast from 'react-hot-toast'

export default function MyLibrary() {
  const [books, setBooks] = useState([])
  const [loading, setLoading] = useState(true)
  const [showAddModal, setShowAddModal] = useState(false)

  useEffect(() => {
    fetchBooks()
  }, [])

  const fetchBooks = async () => {
    setLoading(true)
    try {
      const response = await bookAPI.getMyBooks()
      setBooks(response.data)
    } catch (error) {
      toast.error('Failed to load your books')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">My Library</h1>
        <button
          onClick={() => setShowAddModal(true)}
          className="flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 font-semibold"
        >
          <Plus size={20} />
          Add Book
        </button>
      </div>

      {showAddModal && (
        <AddBookModal onClose={() => setShowAddModal(false)} onBookAdded={fetchBooks} />
      )}

      {loading ? (
        <div className="flex justify-center items-center h-64">
          <Loader className="animate-spin text-blue-600" size={40} />
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {books.map(book => (
            <BookCard key={book.id} book={book} />
          ))}
        </div>
      )}

      {!loading && books.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-600 text-lg mb-4">You haven't added any books yet</p>
          <button
            onClick={() => setShowAddModal(true)}
            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700"
          >
            Add Your First Book
          </button>
        </div>
      )}
    </div>
  )
}
