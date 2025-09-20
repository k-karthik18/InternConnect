import { useNavigate } from 'react-router-dom'
import Navbar from './Navbar'
import { useAuth } from '../context/AuthContext.jsx'

function LandingPage() {
  const navigate = useNavigate()
  const { isAuthenticated, role } = useAuth()

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white overflow-x-hidden">
      <Navbar />

      {/* Hero Section */}
      <section className="relative w-full py-12 sm:py-16 lg:py-20 px-2 sm:px-4 lg:px-6 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900/30 via-purple-900/20 to-pink-900/30"></div>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-blue-600/20 via-transparent to-transparent"></div>
        <div className="relative w-full max-w-7xl mx-auto text-center">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold mb-4 sm:mb-6 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent animate-pulse px-2">
            Connect to Your Dream Internship
          </h1>
          <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-gray-300 mb-6 sm:mb-8 max-w-4xl mx-auto leading-relaxed px-2">
            Find the perfect internship match with our AI-powered platform. Upload your resume, 
            get personalized recommendations, and connect with top companies worldwide.
          </p>
          <button onClick={() => navigate(isAuthenticated && role==='student' ? '/match' : '/signup')} className="group relative bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 hover:from-blue-500 hover:via-purple-500 hover:to-pink-500 text-white px-6 sm:px-8 lg:px-10 py-3 sm:py-4 lg:py-5 rounded-xl sm:rounded-2xl text-lg sm:text-xl font-bold transition-all duration-500 transform hover:scale-105 sm:hover:scale-110 hover:shadow-2xl hover:shadow-purple-500/25">
            <span className="relative z-10">Get Started Today</span>
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-xl sm:rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
          </button>
        </div>
      </section>

      {/* Features Section */}
      <section className="w-full py-12 sm:py-16 lg:py-20 px-2 sm:px-4 lg:px-6 bg-gradient-to-b from-gray-800/50 to-gray-900/50">
        <div className="w-full max-w-7xl mx-auto">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-center mb-8 sm:mb-12 lg:mb-16 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent px-2">
            How It Works
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 lg:gap-12">
            {/* Feature 1: Upload Resume */}
            <div onClick={() => navigate(isAuthenticated ? '/match' : '/login')} className="cursor-pointer group text-center p-6 sm:p-8 rounded-2xl sm:rounded-3xl bg-gradient-to-br from-gray-800/50 to-gray-900/50 border border-gray-700/50 hover:border-blue-500/50 transition-all duration-500 hover:transform hover:scale-105 hover:shadow-2xl hover:shadow-blue-500/10">
              <div className="w-16 h-16 sm:w-20 sm:h-20 lg:w-24 lg:h-24 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-4 sm:mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg group-hover:shadow-blue-500/25">
                <svg className="w-8 h-8 sm:w-10 sm:h-10 lg:w-12 lg:h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                </svg>
              </div>
              <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold text-white mb-3 sm:mb-4 group-hover:text-blue-400 transition-colors duration-300">Upload Resume</h3>
              <p className="text-gray-300 text-sm sm:text-base lg:text-lg leading-relaxed">
                Simply upload your resume and let our AI analyze your skills, experience, 
                and career goals to find the best internship matches for you.
              </p>
            </div>

            {/* Feature 2: AI Assistant */}
            <div onClick={() => navigate(isAuthenticated ? '/ai' : '/login')} className="cursor-pointer group text-center p-6 sm:p-8 rounded-2xl sm:rounded-3xl bg-gradient-to-br from-gray-800/50 to-gray-900/50 border border-gray-700/50 hover:border-purple-500/50 transition-all duration-500 hover:transform hover:scale-105 hover:shadow-2xl hover:shadow-purple-500/10">
              <div className="w-16 h-16 sm:w-20 sm:h-20 lg:w-24 lg:h-24 bg-gradient-to-r from-purple-500 via-pink-500 to-red-500 rounded-full flex items-center justify-center mx-auto mb-4 sm:mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg group-hover:shadow-purple-500/25">
                <svg className="w-8 h-8 sm:w-10 sm:h-10 lg:w-12 lg:h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              </div>
              <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold text-white mb-3 sm:mb-4 group-hover:text-purple-400 transition-colors duration-300">AI Assistant</h3>
              <p className="text-gray-300 text-sm sm:text-base lg:text-lg leading-relaxed">
                Get instant answers to your career questions, interview tips, and personalized 
                advice from our intelligent AI assistant available 24/7.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Internship Recommendations */}
      <section className="w-full py-12 sm:py-16 lg:py-20 px-2 sm:px-4 lg:px-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/20 via-purple-900/20 to-pink-900/20"></div>
        <div className="relative w-full max-w-7xl mx-auto">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-center mb-8 sm:mb-10 lg:mb-12 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent px-2">
            Recommended Internships
          </h2>
          
          {/* Continuous Scrolling Container */}
          <div className="relative overflow-hidden">
            <div className="flex animate-scroll space-x-4 sm:space-x-6">
              {/* Internship Cards - Duplicated for seamless loop */}
              {[...Array(2)].map((_, setIndex) => (
                <div key={setIndex} className="flex space-x-4 sm:space-x-6">
                  {/* Internship Card 1 */}
                  <div className="group flex-shrink-0 w-72 sm:w-80 bg-gradient-to-br from-gray-800/80 to-gray-900/80 backdrop-blur-sm rounded-xl sm:rounded-2xl shadow-2xl p-4 sm:p-6 border border-gray-700/50 hover:border-blue-500/50 transition-all duration-500 hover:transform hover:scale-105 hover:shadow-blue-500/10">
                    <div className="flex justify-between items-start mb-3 sm:mb-4">
                      <div>
                        <h3 className="text-lg sm:text-xl font-bold text-white group-hover:text-blue-400 transition-colors duration-300">Software Engineering Intern</h3>
                        <p className="text-gray-400 text-sm sm:text-base">Google</p>
                      </div>
                      <div className="bg-gradient-to-r from-green-500 to-emerald-500 text-white px-2 sm:px-3 py-1 sm:py-2 rounded-full text-xs sm:text-sm font-semibold shadow-lg">
                        95% Match
                      </div>
                    </div>
                    <div className="mb-3 sm:mb-4">
                      <p className="text-gray-400 text-xs sm:text-sm mb-2 sm:mb-3">Required Skills:</p>
                      <div className="flex flex-wrap gap-1 sm:gap-2">
                        <span className="bg-gradient-to-r from-blue-500/20 to-purple-500/20 text-blue-300 px-2 sm:px-3 py-1 rounded-full text-xs border border-blue-500/30">React</span>
                        <span className="bg-gradient-to-r from-blue-500/20 to-purple-500/20 text-blue-300 px-2 sm:px-3 py-1 rounded-full text-xs border border-blue-500/30">JavaScript</span>
                        <span className="bg-gradient-to-r from-blue-500/20 to-purple-500/20 text-blue-300 px-2 sm:px-3 py-1 rounded-full text-xs border border-blue-500/30">Python</span>
                      </div>
                    </div>
                    <p className="text-gray-300 text-xs sm:text-sm mb-4 sm:mb-6 leading-relaxed">
                      Join our team to work on cutting-edge web applications and gain experience 
                      with modern development practices.
                    </p>
                    <button onClick={() => navigate(isAuthenticated ? '/match' : '/login')} className="w-full group bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white py-2 sm:py-3 rounded-lg sm:rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 hover:shadow-lg hover:shadow-blue-500/25 text-sm sm:text-base">
                      Apply Now
                    </button>
                  </div>

                  {/* Internship Card 2 */}
                  <div className="group flex-shrink-0 w-72 sm:w-80 bg-gradient-to-br from-gray-800/80 to-gray-900/80 backdrop-blur-sm rounded-xl sm:rounded-2xl shadow-2xl p-4 sm:p-6 border border-gray-700/50 hover:border-purple-500/50 transition-all duration-500 hover:transform hover:scale-105 hover:shadow-purple-500/10">
                    <div className="flex justify-between items-start mb-3 sm:mb-4">
                      <div>
                        <h3 className="text-lg sm:text-xl font-bold text-white group-hover:text-purple-400 transition-colors duration-300">Data Science Intern</h3>
                        <p className="text-gray-400 text-sm sm:text-base">Microsoft</p>
                      </div>
                      <div className="bg-gradient-to-r from-green-500 to-emerald-500 text-white px-2 sm:px-3 py-1 sm:py-2 rounded-full text-xs sm:text-sm font-semibold shadow-lg">
                        88% Match
                      </div>
                    </div>
                    <div className="mb-3 sm:mb-4">
                      <p className="text-gray-400 text-xs sm:text-sm mb-2 sm:mb-3">Required Skills:</p>
                      <div className="flex flex-wrap gap-1 sm:gap-2">
                        <span className="bg-gradient-to-r from-purple-500/20 to-pink-500/20 text-purple-300 px-2 sm:px-3 py-1 rounded-full text-xs border border-purple-500/30">Python</span>
                        <span className="bg-gradient-to-r from-purple-500/20 to-pink-500/20 text-purple-300 px-2 sm:px-3 py-1 rounded-full text-xs border border-purple-500/30">Machine Learning</span>
                        <span className="bg-gradient-to-r from-purple-500/20 to-pink-500/20 text-purple-300 px-2 sm:px-3 py-1 rounded-full text-xs border border-purple-500/30">SQL</span>
                      </div>
                    </div>
                    <p className="text-gray-300 text-xs sm:text-sm mb-4 sm:mb-6 leading-relaxed">
                      Work on data analysis projects and machine learning models to solve real-world problems.
                    </p>
                    <button onClick={() => navigate(isAuthenticated ? '/match' : '/login')} className="w-full group bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white py-2 sm:py-3 rounded-lg sm:rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 hover:shadow-lg hover:shadow-purple-500/25 text-sm sm:text-base">
                      Apply Now
                    </button>
                  </div>

                  {/* Internship Card 3 */}
                  <div className="group flex-shrink-0 w-72 sm:w-80 bg-gradient-to-br from-gray-800/80 to-gray-900/80 backdrop-blur-sm rounded-xl sm:rounded-2xl shadow-2xl p-4 sm:p-6 border border-gray-700/50 hover:border-yellow-500/50 transition-all duration-500 hover:transform hover:scale-105 hover:shadow-yellow-500/10">
                    <div className="flex justify-between items-start mb-3 sm:mb-4">
                      <div>
                        <h3 className="text-lg sm:text-xl font-bold text-white group-hover:text-yellow-400 transition-colors duration-300">Product Management Intern</h3>
                        <p className="text-gray-400 text-sm sm:text-base">Apple</p>
                      </div>
                      <div className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white px-2 sm:px-3 py-1 sm:py-2 rounded-full text-xs sm:text-sm font-semibold shadow-lg">
                        75% Match
                      </div>
                    </div>
                    <div className="mb-3 sm:mb-4">
                      <p className="text-gray-400 text-xs sm:text-sm mb-2 sm:mb-3">Required Skills:</p>
                      <div className="flex flex-wrap gap-1 sm:gap-2">
                        <span className="bg-gradient-to-r from-yellow-500/20 to-orange-500/20 text-yellow-300 px-2 sm:px-3 py-1 rounded-full text-xs border border-yellow-500/30">Analytics</span>
                        <span className="bg-gradient-to-r from-yellow-500/20 to-orange-500/20 text-yellow-300 px-2 sm:px-3 py-1 rounded-full text-xs border border-yellow-500/30">Strategy</span>
                        <span className="bg-gradient-to-r from-yellow-500/20 to-orange-500/20 text-yellow-300 px-2 sm:px-3 py-1 rounded-full text-xs border border-yellow-500/30">Communication</span>
                      </div>
                    </div>
                    <p className="text-gray-300 text-xs sm:text-sm mb-4 sm:mb-6 leading-relaxed">
                      Learn product strategy and work with cross-functional teams to bring innovative products to market.
                    </p>
                    <button onClick={() => navigate(isAuthenticated ? '/match' : '/login')} className="w-full group bg-gradient-to-r from-yellow-600 to-orange-600 hover:from-yellow-500 hover:to-orange-500 text-white py-2 sm:py-3 rounded-lg sm:rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 hover:shadow-lg hover:shadow-yellow-500/25 text-sm sm:text-base">
                      Apply Now
                    </button>
                  </div>

                  {/* Internship Card 4 */}
                  <div className="group flex-shrink-0 w-72 sm:w-80 bg-gradient-to-br from-gray-800/80 to-gray-900/80 backdrop-blur-sm rounded-xl sm:rounded-2xl shadow-2xl p-4 sm:p-6 border border-gray-700/50 hover:border-pink-500/50 transition-all duration-500 hover:transform hover:scale-105 hover:shadow-pink-500/10">
                    <div className="flex justify-between items-start mb-3 sm:mb-4">
                      <div>
                        <h3 className="text-lg sm:text-xl font-bold text-white group-hover:text-pink-400 transition-colors duration-300">UX Design Intern</h3>
                        <p className="text-gray-400 text-sm sm:text-base">Figma</p>
                      </div>
                      <div className="bg-gradient-to-r from-green-500 to-emerald-500 text-white px-2 sm:px-3 py-1 sm:py-2 rounded-full text-xs sm:text-sm font-semibold shadow-lg">
                        92% Match
                      </div>
                    </div>
                    <div className="mb-3 sm:mb-4">
                      <p className="text-gray-400 text-xs sm:text-sm mb-2 sm:mb-3">Required Skills:</p>
                      <div className="flex flex-wrap gap-1 sm:gap-2">
                        <span className="bg-gradient-to-r from-pink-500/20 to-red-500/20 text-pink-300 px-2 sm:px-3 py-1 rounded-full text-xs border border-pink-500/30">Figma</span>
                        <span className="bg-gradient-to-r from-pink-500/20 to-red-500/20 text-pink-300 px-2 sm:px-3 py-1 rounded-full text-xs border border-pink-500/30">User Research</span>
                        <span className="bg-gradient-to-r from-pink-500/20 to-red-500/20 text-pink-300 px-2 sm:px-3 py-1 rounded-full text-xs border border-pink-500/30">Prototyping</span>
                      </div>
                    </div>
                    <p className="text-gray-300 text-xs sm:text-sm mb-4 sm:mb-6 leading-relaxed">
                      Design user experiences for our design tools and collaborate with product teams.
                    </p>
                    <button onClick={() => navigate(isAuthenticated ? '/match' : '/login')} className="w-full group bg-gradient-to-r from-pink-600 to-red-600 hover:from-pink-500 hover:to-red-500 text-white py-2 sm:py-3 rounded-lg sm:rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 hover:shadow-lg hover:shadow-pink-500/25 text-sm sm:text-base">
                      Apply Now
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* About Us Section */}
      <section className="w-full py-12 sm:py-16 lg:py-20 px-2 sm:px-4 lg:px-6 bg-gradient-to-b from-gray-900/50 to-black/50">
        <div className="w-full max-w-4xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 sm:mb-8 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent px-2">
            About InternConnect
          </h2>
          <p className="text-base sm:text-lg lg:text-xl text-gray-300 leading-relaxed px-2">
            We're revolutionizing the way students find internships by leveraging AI technology 
            to match candidates with the perfect opportunities. Our platform analyzes your skills, 
            interests, and career goals to provide personalized recommendations from top companies 
            worldwide. Join thousands of students who have already found their dream internships 
            through our innovative platform.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="w-full bg-gradient-to-t from-black to-gray-900 text-white py-8 sm:py-12 px-2 sm:px-4 lg:px-6 border-t border-gray-800">
        <div className="w-full max-w-7xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            <div className="sm:col-span-2 lg:col-span-1">
              <div className="flex items-center space-x-2 sm:space-x-3 mb-4">
                <div className="w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 rounded-lg sm:rounded-xl flex items-center justify-center shadow-lg">
                  <span className="text-white font-bold text-sm sm:text-base">IC</span>
                </div>
                <span className="text-lg sm:text-xl lg:text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                  InternConnect
                </span>
              </div>
              <p className="text-gray-400 leading-relaxed text-sm sm:text-base">
                Connecting students with their dream internships through AI-powered matching.
              </p>
            </div>
            
            <div>
              <h3 className="text-base sm:text-lg font-semibold mb-3 sm:mb-4 text-blue-400">Platform</h3>
              <ul className="space-y-2 sm:space-y-3 text-gray-400">
                <li><a href="#" className="hover:text-blue-400 transition-colors duration-300 text-sm sm:text-base">Match Internships</a></li>
                <li><a href="#" className="hover:text-blue-400 transition-colors duration-300 text-sm sm:text-base">AI Assistant</a></li>
                <li><a href="#" className="hover:text-blue-400 transition-colors duration-300 text-sm sm:text-base">Resume Builder</a></li>
                <li><a href="#" className="hover:text-blue-400 transition-colors duration-300 text-sm sm:text-base">Career Guidance</a></li>
              </ul>
            </div>
            
            <div>
              <h3 className="text-base sm:text-lg font-semibold mb-3 sm:mb-4 text-purple-400">Support</h3>
              <ul className="space-y-2 sm:space-y-3 text-gray-400">
                <li><a href="#" className="hover:text-purple-400 transition-colors duration-300 text-sm sm:text-base">Help Center</a></li>
                <li><a href="#" className="hover:text-purple-400 transition-colors duration-300 text-sm sm:text-base">Contact Us</a></li>
                <li><a href="#" className="hover:text-purple-400 transition-colors duration-300 text-sm sm:text-base">FAQ</a></li>
                <li><a href="#" className="hover:text-purple-400 transition-colors duration-300 text-sm sm:text-base">Privacy Policy</a></li>
              </ul>
            </div>
            
            <div>
              <h3 className="text-base sm:text-lg font-semibold mb-3 sm:mb-4 text-pink-400">Connect</h3>
              <ul className="space-y-2 sm:space-y-3 text-gray-400">
                <li><a href="#" className="hover:text-pink-400 transition-colors duration-300 text-sm sm:text-base">LinkedIn</a></li>
                <li><a href="#" className="hover:text-pink-400 transition-colors duration-300 text-sm sm:text-base">Twitter</a></li>
                <li><a href="#" className="hover:text-pink-400 transition-colors duration-300 text-sm sm:text-base">Instagram</a></li>
                <li><a href="#" className="hover:text-pink-400 transition-colors duration-300 text-sm sm:text-base">Blog</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-6 sm:mt-8 pt-6 sm:pt-8 text-center text-gray-400">
            <p className="text-xs sm:text-sm">&copy; 2025 InternConnect. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default LandingPage