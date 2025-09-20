import Navbar from './Navbar'

function AIAssistant() {
  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white overflow-x-hidden">
      <Navbar />

      {/* Main Content */}
      <div className="flex items-center justify-center min-h-[80vh] px-4 sm:px-6">
        <div className="text-center max-w-4xl mx-auto">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
            AI Assistant
          </h1>
          <p className="text-lg sm:text-xl lg:text-2xl text-gray-300 mb-8 leading-relaxed">
            Get instant answers to your career questions and personalized advice.
          </p>
          
          <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-8 sm:p-12 border border-gray-700/50 shadow-2xl">
            <div className="w-24 h-24 bg-gradient-to-r from-purple-500 via-pink-500 to-red-500 rounded-full flex items-center justify-center mx-auto mb-6">
              <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
              </svg>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">Ask Me Anything</h2>
            <p className="text-gray-300 mb-8 text-lg">
              Type your question below and get instant AI-powered answers
            </p>
            <div className="space-y-4">
              <textarea 
                className="w-full h-32 px-4 py-3 bg-gray-700/50 border border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-300 text-white placeholder-gray-400 resize-none"
                placeholder="Ask about internships, career advice, interview tips, or anything else..."
              />
              <button className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white px-8 py-4 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 hover:shadow-lg hover:shadow-purple-500/25">
                Send Message
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AIAssistant
