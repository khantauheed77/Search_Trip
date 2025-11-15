import React from 'react'
import Navbar from './Navbar.jsx'
import Hero from './Hero.jsx'
import Hero2 from './Hero2.jsx'
import Hero3 from './Hero3.jsx'
import Packages from './Packages.jsx'
const App = () => {
  return (
    <div className='bg-neutral-200 min-h-screen overflow-hidden '>
      <Navbar /> 
      <Hero />
      <Hero2 />
      <Hero3 />
      <Packages />
    </div>
  )
}

export default App
