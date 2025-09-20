import { useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

function Navbar() {
  const { isAuthenticated, role, user, logout } = useAuth()
  const [open, setOpen] = useState(false)
  const navigate = useNavigate()
  const location = useLocation()

  const go = (path) => {
    navigate(path)
    setOpen(false)
  }

  return (
    <nav className="sticky top-0 z-50 w-full bg-black/80 backdrop-blur-md border-b border-gray-700/50 text-white px-2 sm:px-4 lg:px-6 py-3 sm:py-4">
      <div className="flex justify-between items-center w-full max-w-7xl mx-auto">
        <button onClick={() => go('/')} className="flex items-center space-x-2 sm:space-x-3 group cursor-pointer">
          <div className="w-8 h-8 sm:w-10 sm:h-10 lg:w-12 lg:h-12 bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 rounded-lg sm:rounded-xl flex items-center justify-center shadow-lg group-hover:shadow-blue-500/25 transition-all duration-300 group-hover:scale-105">
            <span className="text-white font-bold text-sm sm:text-lg lg:text-xl">IC</span>
          </div>
          <span className="text-lg sm:text-xl lg:text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
            InternConnect
          </span>
        </button>

        {!isAuthenticated && (
          <div className="flex items-center space-x-2 sm:space-x-4 lg:space-x-8">
            <button onClick={() => go('/login')} className="relative group px-2 sm:px-3 lg:px-4 py-1 sm:py-2 rounded-lg hover:bg-gradient-to-r hover:from-blue-600/20 hover:to-purple-600/20 transition-all duration-300 text-xs sm:text-sm lg:text-base">
              <span className="relative z-10">Match Internship</span>
            </button>
            <button onClick={() => go('/login')} className="relative group px-2 sm:px-3 lg:px-4 py-1 sm:py-2 rounded-lg hover:bg-gradient-to-r hover:from-purple-600/20 hover:to-pink-600/20 transition-all duration-300 text-xs sm:text-sm lg:text-base">
              <span className="relative z-10">AI Assistant</span>
            </button>
            <button onClick={() => go('/login')} className="relative group bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 px-3 sm:px-4 lg:px-6 py-2 sm:py-3 rounded-lg sm:rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 hover:shadow-lg hover:shadow-blue-500/25 text-xs sm:text-sm lg:text-base">
              <span className="relative z-10">Login</span>
            </button>
          </div>
        )}

        {isAuthenticated && role === 'student' && (
          <div className="flex items-center space-x-2 sm:space-x-4 lg:space-x-8">
            <button onClick={() => go('/')} className={`relative group px-2 sm:px-3 lg:px-4 py-1 sm:py-2 rounded-lg transition-all duration-300 text-xs sm:text-sm lg:text-base ${location.pathname==='/' ? 'bg-white/10' : 'hover:bg-white/10'}`}>
              <span className="relative z-10">Home</span>
            </button>
            <button onClick={() => go('/match')} className={`relative group px-2 sm:px-3 lg:px-4 py-1 sm:py-2 rounded-lg transition-all duration-300 text-xs sm:text-sm lg:text-base ${location.pathname==='/match' ? 'bg-white/10' : 'hover:bg-white/10'}`}>
              <span className="relative z-10">Match Internship</span>
            </button>
            <button onClick={() => go('/ai')} className={`relative group px-2 sm:px-3 lg:px-4 py-1 sm:py-2 rounded-lg transition-all duration-300 text-xs sm:text-sm lg:text-base ${location.pathname==='/ai' ? 'bg-white/10' : 'hover:bg-white/10'}`}>
              <span className="relative z-10">AI Assistant</span>
            </button>
            <div className="relative">
              <button onClick={() => setOpen((v) => !v)} className="relative group px-3 sm:px-4 lg:px-6 py-2 sm:py-3 rounded-lg sm:rounded-xl font-semibold transition-all duration-300 hover:bg-white/10 text-xs sm:text-sm lg:text-base">
                Profile ▾
              </button>
              {open && (
                <div className="absolute right-0 mt-2 w-48 bg-gray-800 border border-gray-700 rounded-lg shadow-xl">
                  <button onClick={() => { setOpen(false); go('/profile') }} className="w-full text-left px-4 py-2 hover:bg-gray-700">Edit User Details</button>
                  <button onClick={() => { logout(); setOpen(false); go('/') }} className="w-full text-left px-4 py-2 text-red-300 hover:bg-gray-700">Logout</button>
                </div>
              )}
            </div>
          </div>
        )}

        {isAuthenticated && role === 'admin' && (
          <div className="flex items-center space-x-2 sm:space-x-4 lg:space-x-8">
            <button onClick={() => go('/admin')} className={`relative group px-2 sm:px-3 lg:px-4 py-1 sm:py-2 rounded-lg transition-all duration-300 text-xs sm:text-sm lg:text-base ${location.pathname==='/admin' ? 'bg-white/10' : 'hover:bg-white/10'}`}>
              <span className="relative z-10">Admin Dashboard</span>
            </button>
            <button onClick={() => { logout(); go('/') }} className="relative group px-3 sm:px-4 lg:px-6 py-2 sm:py-3 rounded-lg sm:rounded-xl font-semibold transition-all duration-300 hover:bg-white/10 text-xs sm:text-sm lg:text-base">
              Logout
            </button>
          </div>
        )}
      </div>
    </nav>
  )
}

export default Navbar
