import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuthStore } from '../context/authStore'
import { Menu, X, LogOut, Home, Books, Mail, User } from 'lucide-react'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const { isAuthenticated, logout } = useAuthStore()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <nav className="bg-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          <Link to="/" className="text-2xl font-bold text-blue-600">
            📚 BookSwap
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-6">
            {isAuthenticated ? (
              <>
                <Link to="/dashboard" className="hover:text-blue-600 flex items-center gap-1">
                  <Home size={18} />
                  Browse
                </Link>
                <Link to="/my-library" className="hover:text-blue-600 flex items-center gap-1">
                  <Books size={18} />
                  My Library
                </Link>
                <Link to="/my-requests" className="hover:text-blue-600 flex items-center gap-1">
                  <Mail size={18} />
                  Requests
                </Link>
                <Link to="/profile" className="hover:text-blue-600 flex items-center gap-1">
                  <User size={18} />
                  Profile
                </Link>
                <button
                  onClick={handleLogout}
                  className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 flex items-center gap-1"
                >
                  <LogOut size={18} />
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="hover:text-blue-600">Login</Link>
                <Link to="/register" className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">Register</Link>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden mt-4 pb-4 space-y-2">
            {isAuthenticated ? (
              <>
                <Link to="/dashboard" className="block px-4 py-2 hover:bg-gray-100 rounded">Browse</Link>
                <Link to="/my-library" className="block px-4 py-2 hover:bg-gray-100 rounded">My Library</Link>
                <Link to="/my-requests" className="block px-4 py-2 hover:bg-gray-100 rounded">Requests</Link>
                <Link to="/profile" className="block px-4 py-2 hover:bg-gray-100 rounded">Profile</Link>
                <button
                  onClick={handleLogout}
                  className="w-full text-left px-4 py-2 hover:bg-gray-100 rounded text-red-600"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="block px-4 py-2 hover:bg-gray-100 rounded">Login</Link>
                <Link to="/register" className="block px-4 py-2 hover:bg-gray-100 rounded">Register</Link>
              </>
            )}
          </div>
        )}
      </div>
    </nav>
  )
}
