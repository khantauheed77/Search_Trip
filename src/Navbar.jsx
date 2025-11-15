import React from 'react'

const Navbar = () => {
  return (
    
    <div className="fixed top-0 left-0 w-full z-50">
      <div className="bg-black/60 backdrop-blur-md shadow-md px-8 py-4 flex items-center justify-between">
        
        {/* Logo */}
        <h1 className="text-white text-2xl font-bold cursor-pointer">
          Kashmir Trips
        </h1>

        {/* Menu */}
        <ul className="hidden md:flex items-center gap-10">
          <li><a href="#" className="text-white hover:text-gray-300">Home</a></li>
          <li><a href="#" className="text-white hover:text-gray-300">Destinations</a></li>
          <li><a href="#" className="text-white hover:text-gray-300">Packages</a></li>
          <li><a href="#" className="text-white hover:text-gray-300">Contact</a></li>
        </ul>

        {/* Login Button */}
        <button className="bg-blue-600 text-white px-4 py-2 rounded-xl hover:bg-blue-800">
          Login
        </button>

      </div>
    </div>
  )
}

export default Navbar
