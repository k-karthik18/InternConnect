import Navbar from './Navbar'

function MatchInternship() {
  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white overflow-x-hidden">
      <Navbar />

      {/* Main Content */}
      <div className="flex items-center justify-center min-h-[80vh] px-4 sm:px-6">
        <div className="text-center max-w-4xl mx-auto">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
            Match Internships
          </h1>
          <p className="text-lg sm:text-xl lg:text-2xl text-gray-300 mb-8 leading-relaxed">
            Upload your resume and let our AI find the perfect internship matches for you.
          </p>
          
          <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-8 sm:p-12 border border-gray-700/50 shadow-2xl">
            <div className="w-24 h-24 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-6">
              <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
              </svg>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">Upload Your Resume</h2>
            <p className="text-gray-300 mb-8 text-lg">
              Drag and drop your resume file here or click to browse
            </p>
            <button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white px-8 py-4 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 hover:shadow-lg hover:shadow-blue-500/25">
              Choose File
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default MatchInternship
