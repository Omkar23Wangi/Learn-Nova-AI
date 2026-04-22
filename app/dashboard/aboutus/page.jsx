import React from 'react'
import { FaBrain, FaRocket, FaUsers, FaLightbulb, FaChartLine, FaGraduationCap } from 'react-icons/fa'
import { IoSparkles } from 'react-icons/io5'
import { HiAcademicCap } from 'react-icons/hi'
import Link from 'next/link'

function page() {
  return (
    <div className="min-h-screen  py-4 px-4 md:py-12 md:px-8 lg:px-16">
      {/* Hero Section */}
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12 md:mb-16">
          <div className="inline-flex items-center gap-2 mb-4 px-4 py-2 bg-gradient-to-r from-purple-100 to-pink-100 rounded-full text-2xl">
            <IoSparkles className="text-purple-600 text-xl animate-pulse" />
            <span className="text-xl font-semibold text-purple-700  ">LearnNova AI</span>
          </div>
          <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold mb-6 bg-gradient-to-r from-purple-600 via-pink-500 to-purple-600 text-transparent bg-clip-text">
            Redefining Education Through AI
          </h1>
          <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            At LearnNova AI, we believe learning should be intelligent, adaptive, and effortless.
          </p>
        </div>

        {/* Mission Statement */}
        <div className=" rounded-2xl shadow-xl p-8 md:p-12 mb-12 border border-gray-200"
         style={{
            backgroundImage: 'url("/white6.png")',
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
            backgroundBlendMode: "multiply",
          }}
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg">
              <FaBrain className="text-2xl text-white" />
            </div>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-800"
            
            >Our Mission</h2>
          </div>
          <p className="text-gray-700 text-base md:text-lg leading-relaxed">
            Our platform uses advanced artificial intelligence to generate personalized courses that fit your goals, skill level, and interests.
            From interactive lessons to smart recommendations, every experience is designed to make learning faster and more engaging.
            Whether you're mastering new skills or exploring new topics, LearnNova AI evolves with you every step of the way.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {/* Feature 1 */}
          <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-2xl transition-shadow duration-300 border border-gray-100">
            <div className="w-14 h-14 bg-gradient-to-br from-teal-400 to-teal-600 rounded-lg flex items-center justify-center mb-4">
              <HiAcademicCap className="text-3xl text-white" />
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-3">Personalized Learning</h3>
            <p className="text-gray-600 leading-relaxed">
              AI-powered courses tailored to your unique learning style, goals, and pace.
            </p>
          </div>

          {/* Feature 2 */}
          <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-2xl transition-shadow duration-300 border border-gray-100">
            <div className="w-14 h-14 bg-gradient-to-br from-purple-400 to-purple-600 rounded-lg flex items-center justify-center mb-4">
              <FaLightbulb className="text-3xl text-white" />
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-3">Smart Recommendations</h3>
            <p className="text-gray-600 leading-relaxed">
              Get intelligent course suggestions based on your interests and learning history.
            </p>
          </div>

          {/* Feature 3 */}
          <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-2xl transition-shadow duration-300 border border-gray-100">
            <div className="w-14 h-14 bg-gradient-to-br from-pink-400 to-pink-600 rounded-lg flex items-center justify-center mb-4">
              <FaRocket className="text-3xl text-white" />
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-3">Fast & Engaging</h3>
            <p className="text-gray-600 leading-relaxed">
              Interactive lessons designed to accelerate your learning journey.
            </p>
          </div>

          {/* Feature 4 */}
          <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-2xl transition-shadow duration-300 border border-gray-100">
            <div className="w-14 h-14 bg-gradient-to-br from-indigo-400 to-indigo-600 rounded-lg flex items-center justify-center mb-4">
              <FaChartLine className="text-3xl text-white" />
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-3">Adaptive Progress</h3>
            <p className="text-gray-600 leading-relaxed">
              Track your growth with AI that adapts to your evolving skill level.
            </p>
          </div>

          {/* Feature 5 */}
          <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-2xl transition-shadow duration-300 border border-gray-100">
            <div className="w-14 h-14 bg-gradient-to-br from-orange-400 to-orange-600 rounded-lg flex items-center justify-center mb-4">
              <FaUsers className="text-3xl text-white" />
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-3">Community Driven</h3>
            <p className="text-gray-600 leading-relaxed">
              Join a global community of learners and share knowledge together.
            </p>
          </div>

          {/* Feature 6 */}
          <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-2xl transition-shadow duration-300 border border-gray-100">
            <div className="w-14 h-14 bg-gradient-to-br from-green-400 to-green-600 rounded-lg flex items-center justify-center mb-4">
              <FaGraduationCap className="text-3xl text-white" />
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-3">Expert Content</h3>
            <p className="text-gray-600 leading-relaxed">
              Access high-quality courses generated with cutting-edge AI technology.
            </p>
          </div>
        </div>

        {/* Vision Section */}
        <div className=" rounded-2xl shadow-2xl p-8 md:p-12 text-white"
        style={{
            backgroundImage: 'url("/nova3.jpg")',
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
            backgroundBlendMode: "multiply",
          }}
        >
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Our Vision</h2>
            <p className="text-lg md:text-xl leading-relaxed mb-8">
              We're on a mission to redefine education through innovation, creativity, and the power of AI.
              Every learner deserves access to world-class education that adapts to their needs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <div className="bg-white/20 backdrop-blur-sm rounded-lg px-6 py-4">
                <div className="text-3xl md:text-4xl font-bold">10,000+</div>
                <div className="text-sm md:text-base opacity-90">Courses Generated</div>
              </div>
              <div className="bg-white/20 backdrop-blur-sm rounded-lg px-6 py-4">
                <div className="text-3xl md:text-4xl font-bold">5,000+</div>
                <div className="text-sm md:text-base opacity-90">Active Learners</div>
              </div>
              <div className="bg-white/20 backdrop-blur-sm rounded-lg px-6 py-4">
                <div className="text-3xl md:text-4xl font-bold">95%</div>
                <div className="text-sm md:text-base opacity-90">Satisfaction Rate</div>
              </div>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center mt-12">
          <h3 className="text-2xl md:text-3xl font-bold text-gray-800 mb-4">
            Ready to Transform Your Learning Journey?
          </h3>
          <p className="text-gray-600 mb-6 text-base md:text-lg">
            Join thousands of learners who are already experiencing the future of education.
          </p>
          <Link href={'/dashboard'}>
          <button className="px-8 py-4 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-pink-500 hover:to-purple-500 text-white font-bold rounded-xl transition-all duration-300 hover:scale-105 hover:shadow-xl text-lg">
            Start Learning Today
          </button></Link>
        </div>
      </div>
    </div>
  )
}

export default page
