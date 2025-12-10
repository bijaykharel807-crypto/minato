import React from 'react'
import { Link } from 'react-router-dom'
import { FaBars } from "react-icons/fa";




const SubHeader = () => {
  return (
    <>
           <div className="w-full flex items-center bg-[#ffab52] px-3 py-2 text-sm text-black">

      <div className="flex items-center hover:bg-black/10 p-1 rounded-sm cursor-pointer border border-transparent hover:border-white duration-100 bg-yellow-500 ease-out">
              <FaBars className="h-6 w-6 mr-1" />
              <span className="font-bold text-[15px]">All</span>
            </div>
            <div className="flex items-center space-x-5 ml-4  flex-grow  overflow-x-scroll scrollbar-hide md:overflow-hidden whitespace-nowrap font-medium text-[14px]">
              
              
              <Link to="/black-friday" className="link   border border-transparent hover:border-white cursor-pointer">
                Black Friday
              </Link>
              
              <Link to="/prime-video" className="link border border-transparent hover:border-white cursor-pointer">
                Prime Video
              </Link>
              
              <Link to="/registry" className="link border border-transparent hover:border-white cursor-pointer">
                Registry
              </Link>
              <Link to="/gift-cards" className="link border border-transparent hover:border-white cursor-pointer">
                Gift Cards
              </Link>
              
              <Link to="/customer-service" className="link border border-transparent hover:border-white cursor-pointer">
                Customer Service
              </Link>
              
              <Link to="/sell" className="link border border-transparent hover:border-white cursor-pointer">
                Sell
              </Link>
              </div>
              <div className="hidden lg:flex items-center pl-4">
         <Link to="/black-friday" className="font-bold border border-transparent hover:border-white cursor-pointer whitespace-nowrap">
           Shop Black Friday deals
           </Link>
           </div>
           </div>
            
            
      

    </>
  )
}

export default SubHeader
