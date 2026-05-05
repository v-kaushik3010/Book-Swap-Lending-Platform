import React, { useEffect, useState } from 'react'
import { bookAPI, requestAPI } from '../services/api'
import BookCard from '../components/BookCard'
import { useBookStore } from '../context/authStore'
import { Search, Filter, Loader } from 'lucide-react'
import toast from 'react-hot-toast'

export default function Dashboard() {
  const [books, setBooks] = useState([])
  const [loading, setLoading] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedGenre, setSelectedGenre] = useState('')
  const genres = ['Fiction', 'Non-Fiction', 'Science', 'History', 'Biography', 'Fantasy', 'Romance', 'Thriller']

  useEffect(() => {
    fetchBooks()
  }, [])

  const fetchBooks = async () => {
    setLoading(true)
    try {
      const response = await bookAPI.searchBooks(searchQuery, 0, 20)
      setBooks(response.data.content || response.data)
    } catch (error) {
      toast.error('Failed to load books')
    } finally {
      setLoading(false)
    }
  }

  const handleSearch = (e) => {
    e.preventDefault()
    fetchBooks()
  }

  const handleFilterByGenre = async (genre) => {
    setSelectedGenre(genre)
    setLoading(true)
    try {
      const response = await bookAPI.filterByGenre(genre, 0, 20)
      setBooks(response.data.content || response.data)
    } catch (error) {
      toast.error('Failed to filter books')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-6">
      {/* Search Bar */}
      <form onSubmit={handleSearch} className="bg-white p-4 rounded-lg shadow">
        <div className="flex gap-2">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-3 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Search books by title, author, or genre..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
            />
          </div>
          <button
            type="submit"
            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 font-semibold"
          >
            Search
          </button>
        </div>
      </form>

      {/* Genre Filter */}
      <div className="bg-white p-4 rounded-lg shadow overflow-x-auto">
        <div className="flex gap-2">
          <Filter size={20} className="text-gray-600 flex-shrink-0 mt-2" />
          <div className="flex gap-2 overflow-x-auto pb-2">
            <button
              onClick={() => { setSelectedGenre(''); setBooks([]) }}
              className={`px-4 py-2 rounded-full whitespace-nowrap ${selectedGenre === '' ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-700'}`}
            >
              All
            </button>
            {genres.map(genre => (
              <button
                key={genre}
                onClick={() => handleFilterByGenre(genre)}
                className={`px-4 py-2 rounded-full whitespace-nowrap ${selectedGenre === genre ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-700'}`}
              >
                {genre}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Books Grid */}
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
          <p className="text-gray-600 text-lg">No books found. Try searching!</p>
        </div>
      )}
    </div>
  )
}
