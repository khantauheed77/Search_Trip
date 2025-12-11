import React, { useState } from 'react'

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    
    <div className="fixed top-0 left-0 w-full z-50 transition-all duration-300">
      <div className="bg-black/70 backdrop-blur-lg shadow-2xl px-6 sm:px-8 py-4 flex items-center justify-between border-b border-white/10">
        
        {/* Logo */}
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-blue-700 rounded-lg flex items-center justify-center">
            <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
            </svg>
          </div>
          <h1 className="text-white text-2xl font-bold cursor-pointer bg-gradient-to-r from-white to-blue-200 bg-clip-text text-transparent">
            Search Trip
          </h1>
        </div>

        {/* Desktop Menu */}
        <ul className="hidden md:flex items-center gap-8">
          <li><a href="#home" className="text-white hover:text-blue-300 transition-all duration-300 relative group px-3 py-2 rounded-lg hover:bg-white/10">
            Home
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-400 to-purple-400 group-hover:w-full transition-all duration-300"></span>
          </a></li>
          <li><a href="#destinations" className="text-white hover:text-blue-300 transition-all duration-300 relative group px-3 py-2 rounded-lg hover:bg-white/10">
            Destinations
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-400 to-purple-400 group-hover:w-full transition-all duration-300"></span>
          </a></li>
          <li><a href="#packages" className="text-white hover:text-blue-300 transition-all duration-300 relative group px-3 py-2 rounded-lg hover:bg-white/10">
            Packages
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-400 to-purple-400 group-hover:w-full transition-all duration-300"></span>
          </a></li>
          <li><a href="#contact" className="text-white hover:text-blue-300 transition-all duration-300 relative group px-3 py-2 rounded-lg hover:bg-white/10">
            Contact
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-400 to-purple-400 group-hover:w-full transition-all duration-300"></span>
          </a></li>
        </ul>

        {/* Mobile Menu Button */}
        <button 
          className="md:hidden text-white p-2 rounded-lg hover:bg-white/10 transition-colors"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={isMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
          </svg>
        </button>

        {/* Login Button */}
        <button className="hidden md:block bg-gradient-to-r from-blue-600 to-blue-700 text-white px-6 py-2.5 rounded-xl hover:from-blue-700 hover:to-blue-800 font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl">
          Login
        </button>

      </div>
      
      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-black/95 backdrop-blur-lg border-t border-white/10">
          <ul className="px-6 py-6 space-y-3">
            <li><a href="#home" className="block text-white hover:text-blue-300 transition-all duration-300 py-3 px-4 rounded-lg hover:bg-white/10" onClick={() => setIsMenuOpen(false)}>Home</a></li>
            <li><a href="#destinations" className="block text-white hover:text-blue-300 transition-all duration-300 py-3 px-4 rounded-lg hover:bg-white/10" onClick={() => setIsMenuOpen(false)}>Destinations</a></li>
            <li><a href="#packages" className="block text-white hover:text-blue-300 transition-all duration-300 py-3 px-4 rounded-lg hover:bg-white/10" onClick={() => setIsMenuOpen(false)}>Packages</a></li>
            <li><a href="#contact" className="block text-white hover:text-blue-300 transition-all duration-300 py-3 px-4 rounded-lg hover:bg-white/10" onClick={() => setIsMenuOpen(false)}>Contact</a></li>
            <li><button className="w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white px-4 py-3 rounded-xl hover:from-blue-700 hover:to-blue-800 mt-4 font-semibold transition-all duration-300 shadow-lg">Login</button></li>
          </ul>
        </div>
      )}
    </div>
  )
}

export default Navbar
