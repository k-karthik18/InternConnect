import Navbar from './Navbar'

function AdminDashboard() {
  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white overflow-x-hidden">
      <Navbar />

      <div className="flex items-center justify-center min-h-[80vh] px-4 sm:px-6">
        <div className="text-center max-w-4xl mx-auto">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
            Admin Dashboard
          </h1>
          <p className="text-lg sm:text-xl lg:text-2xl text-gray-300 mb-8 leading-relaxed">
            This is a placeholder for the admin dashboard.
          </p>
        </div>
      </div>
    </div>
  )
}

export default AdminDashboard
