import React from 'react'
import Navbar from './Navbar.jsx'
import Hero from './Hero.jsx'
import Hero2 from './Hero2.jsx'
import Hero3 from './Hero3.jsx'
import Packages from './Packages.jsx'
import Contact from './pages/Contact.jsx'
import Footer from './Footer.jsx'

const App = () => {
  return (
    <div className='bg-neutral-200 min-h-screen'>
      <Navbar /> 
      <section id="home">
        <Hero />
      </section>
      <section id="destinations">
        <Hero2 />
      </section>
      <section id="videos">
        <Hero3 />
      </section>
      <section id="packages">
        <Packages />
      </section>
      <section id="contact">
        <Contact />
      </section>
      <hr className="border-gray-700 mx-8" />
      <Footer />
    </div>
  )
}

export default App
