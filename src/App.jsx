import React from 'react'
import Header from './comp/Header'
import { Route, Router, Routes } from 'react-router-dom'
import Home from './pages/Home'
import BlackFriday from './pages/BlackFriday'
import PrimeVideo from './PrimeVideo'
import Registry from './Registry'


import SubHeader from './comp/SubHeader'

import Banner from './comp/Banner'
import Footer from './comp/Footer'
import SubFooter from './comp/Subfooter'
import GiftCards from './pages/GiftCards'
import CustomerService from './pages/CustomerService'

import AmazonCardRow from './comp/AmazonCardRow'
import Product from './comp/Product'
import ProductFeed from './comp/ProductFeed'


import Sell from './pages/Sell'
import E from './E'

















function App() {
  return (
    <>
    
      <Header />
      <SubHeader/>
          <Banner/>
          <AmazonCardRow/>
          <ProductFeed/>
           <Product/>
           <E/>
           
          
           
           
        
                
     
        
           
     
          
          
               
        
           
           

      <Routes>
          
          <Route path="/" element={<Home/>} />
          
          <Route path="/black-friday" element={<BlackFriday />} />
          <Route path="/prime-video" element={<PrimeVideo />} />
          <Route path="/registry" element={<Registry />} />
           <Route path="/GiftCards" element={<GiftCards />} />
            <Route path="/CustomerService" element={<CustomerService/>} />
             <Route path="/Sell" element={<Sell/>} />
             </Routes>
         
          

            
            <Footer/>
            <SubFooter/>
             
          
         
        
        
    </>
  )
}

export default App
