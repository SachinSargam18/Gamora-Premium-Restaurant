import React from 'react'
import Navbar from './Components/Navbar'
import Hero from './Sections/Hero'
import About from './Sections/About'
import Stats from './Sections/Stats'
import Dishess from './Sections/Dishess'
import Features from './Sections/Features'
import BookingProcess from './Sections/BookingProcess'
import Timing from './Sections/Timing'
import TestimonialSection from './Sections/TestimonialSection'
import FAQs from './Sections/FAQs'
import CTA from './Sections/CTA'
import Footer from './Components/Footer'
import LenisScroll from './Components/LenisScroll'


const App = () => {
  return (
    <div>
      <LenisScroll/>
      <Navbar/>
      <Hero/>
      <About/>
      <Stats/>
      <Dishess/>
      <Features/>
      <BookingProcess/>
      <Timing/>
      <TestimonialSection/>
      <FAQs/>
      <CTA />
      <Footer/>
    
      
    </div>
  )
}

export default App
