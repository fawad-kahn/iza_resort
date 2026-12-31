
import React from 'react'

import Navbar from './Components/Navbar.jsx'
import Hero from './Components/Hero.jsx'
import About from './Components/About.jsx'
import Services from './Components/Services.jsx'
import RoomsPackages from './Components/RoomsPackage.jsx'
import Gallery from './Components/Gallery.jsx'
import SpecialMenu from './Components/Menu.jsx'
import Discounts from './Components/Discount.jsx'
import BookNow from './Components/BookNow.jsx'
import ThankYouSection from './Components/ThankYouSection.jsx'
import Footer from './Components/Footer.jsx'

const App = () => {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <About />
        <Services />
        <RoomsPackages />
        <Gallery />
        <SpecialMenu />
        <Discounts />
        <BookNow />
        <ThankYouSection />
      </main>

      <Footer />
    </>
  )
}

export default App