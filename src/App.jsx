import React from 'react'

import Header from './components/Header'
import SubHeader from './components/SubHeader'
import HeroSwiper from './components/HeroSwiper'
import TopPicksCard from './components/TopPicksCard'

import NewsletterForm from './components/NewsletterForm'
import TopPicksSection from './components/TopPicksSection'
import FeaturedProducts from './components/FeaturedProducts'
import CategoryCircles from './components/CategoryCircles'
import ProductCategories from './components/ProductCategories'
import Footer from './components/Footer'
import CategoryShowcase from './components/CategoryShowcase'
import SearchBar from './components/SearchBar'






function App() {
  return (
    <>
        <Header/>
      <SearchBar/>
     
      <SubHeader/>
      <HeroSwiper/>
      <NewsletterForm/>
      <CategoryCircles/>
      <FeaturedProducts/>
      <TopPicksCard/>
      <TopPicksSection/>
      <ProductCategories/>
      <CategoryShowcase/>
      
  
      
    
    

      <Footer/>
    </>
  )
}

export default App
