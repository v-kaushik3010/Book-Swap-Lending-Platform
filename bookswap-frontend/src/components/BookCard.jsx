import React from 'react'
import { Link } from 'react-router-dom'
import { Star } from 'lucide-react'

export default function BookCard({ book }) {
  return (
    <Link to={`/book/${book.id}`}>
      <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition overflow-hidden cursor-pointer h-full">
        <div className="relative overflow-hidden bg-gray-200 h-64">
          <img
            src={book.coverImageUrl || 'https://via.placeholder.com/200x300'}
            alt={book.title}
            className="w-full h-full object-cover hover:scale-110 transition"
          />
          <div className="absolute top-2 right-2 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
            {book.availability === 'AVAILABLE' ? 'Available' : 'Lent'}
          </div>
        </div>
        
        <div className="p-4">
          <h3 className="font-bold text-lg truncate">{book.title}</h3>
          <p className="text-gray-600 text-sm truncate">{book.author}</p>
          <p className="text-gray-500 text-xs mb-2">{book.genre}</p>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1">
              <Star size={16} className="text-yellow-400 fill-yellow-400" />
              <span className="text-sm text-gray-700">{book.owner?.rating || 5.0}</span>
            </div>
            <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded">
              {book.condition}
            </span>
          </div>
        </div>
      </div>
    </Link>
  )
}
