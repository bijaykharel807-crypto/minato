import React from 'react'
import { Carousel } from 'react-responsive-carousel';
import "react-responsive-carousel/lib/styles/carousel.min.css";


const Banner = () => {
  return (
    <>
       <div className="relative">
      <div className="absolute w-full h-32 bg-gradient-to-b   top-0 z-20" />
      
    </div>

        <Carousel 
          autoPlay
          infiniteLoop
          showStatus={false}
          showIndicators={false} 
          showThumbs={false}
          interval={5000}
        >
        

          
            <div className='h-[400px] '>
          <img loading="lazy" src="https://m.media-amazon.com/images/I/71z3-+jDtcL._SX3000_.jpg" alt="" />
        </div>

        
        <div className='h-[400px]'>
          <img loading="lazy" src="https://links.papareact.com/6ff" alt="" />
        </div>
         <div className='h-[400px]'>
          <img loading="lazy" src="https://m.media-amazon.com/images/I/71t6-l+UneL._SX3000_.jpg" alt="" />
        </div>
         <div className='h-[400px]'>
          <img loading="lazy" src="https://m.media-amazon.com/images/I/81leEbXwu3L._SX3000_.jpg" alt="" />
        </div>
         <div className='h-[400px]'>
          <img loading="lazy" src="https://m.media-amazon.com/images/I/81YK5C5+3vL._SX3000_.jpg" alt="" />
        </div>
         <div className='h-[400px]'>
          <img loading="lazy" src="https://m.media-amazon.com/images/I/81H-rqTT6QL._SX3000_.jpg" alt="" />
        </div>
         <div className='h-[400px]'>
          <img loading="lazy" src="https://m.media-amazon.com/images/I/81pDZHCqIYL._SX3000_.jpg" alt="" />
        </div>
         <div className='h-[400px]'>
          <img loading="lazy" src="https://m.media-amazon.com/images/I/81WIilwAJ5L._SX3000_.jpg" alt="" />
        </div>
          
        </Carousel>
      
      
    </>
  )
}

export default Banner
