import React from 'react'
import Hero from '../components/Hero'
import FeaturedSection from '../components/FeaturedSection'
import WhyChooseUs from '../components/WhyChooseUs'
import Banner from '../components/Banner'
import Testimonial from '../components/Testimonial'
import Newsletter from '../components/Newsletter'

const Home = () => {
  return (
    <>
      <Hero />
      <FeaturedSection />
      <WhyChooseUs />
      <Banner />
      <Testimonial />
      <Newsletter />
    </>
  )
}

export default Home
