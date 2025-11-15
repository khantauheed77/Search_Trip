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
        <h1 className="text-white text-5xl md:text-6xl font-bold">
          Explore Kashmir
        </h1>
        <p className="text-white text-xl md:text-2xl mt-3">
          Discover scenic valleys, lakes & snowy peaks
        </p>
         <button className="bg-blue-500 text-white px-6 py-3 mt-3 rounded-xl hover:bg-blue-700 font-semibold">
            Plan Your Trip
          </button>
         
        
      </div>

    </div>
  )
}

export default Hero
