import React from 'react'
import { DirectionAwareHover } from './components/ui/direction-aware-hover'

const Hero = () => {
  return (
    <div className="relative w-full h-screen">
      
      {/* Background Image */}
      <img 
        src="https://images.unsplash.com/photo-1598091383021-15ddea10925d?q=80&w=1170&auto=format&fit=crop"
        alt="Kashmir"
        className="w-full h-full object-cover"
      />

      {/* Dark Overlay */}
      <div className="absolute top-0 left-0 w-full h-full bg-black/40"></div>

      {/* Hero Content */}
      <div className="absolute top-0 left-0 w-full h-full flex flex-col items-center justify-center text-center px-4">
        <h1 className="text-white text-5xl md:text-7xl font-bold mb-6 drop-shadow-2xl animate-pulse">
          Explore Kashmir
        </h1>
        <p className="text-white text-xl md:text-2xl mb-8 drop-shadow-lg max-w-3xl">
          Discover scenic valleys, pristine lakes & majestic snowy peaks in paradise on earth
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-8 py-4 rounded-xl hover:from-blue-700 hover:to-blue-800 font-semibold text-lg shadow-2xl transform hover:scale-105 transition-all duration-300 cursor-pointer">
            Plan Your Trip
          </button>
          <button className="bg-white/20 backdrop-blur-sm text-white px-8 py-4 rounded-xl hover:bg-white/30 font-semibold text-lg border border-white/30 transition-all duration-300 cursor-pointer">
            Watch Video
          </button>
        </div>
      </div>

    </div>
  )
}

export default Hero
