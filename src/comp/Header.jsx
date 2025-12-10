import React from 'react'
import { MdLocationOn } from "react-icons/md";
import { MdOutlineArrowDropDown } from "react-icons/md";
import { CiSearch } from "react-icons/ci";
import { PiShoppingCartLight } from "react-icons/pi";
import { Link } from 'react-router-dom';



function Header() {
  return (
    <header className="font-sans">
    
      <div className="flex items-center bg-orange-500 h-[60px] text-white py-2 px-2 sticky top-0 z-50">
        
        
        <div className="flex items-center mt-2 px-2 border border-transparent hover:border-white cursor-pointer h-full">
          <img
            src="https://links.papareact.com/f90"
            alt="Amazon Logo"
            className="h-9 mb-1 object-contain"
          />
        </div>

        <div className="hidden md:flex items-center px-2 border border-transparent hover:border-white cursor-pointer h-full">
            <div className="flex flex-col justify-center items-center mt-2">
                <MdLocationOn className="h-5 text-white" />
            </div>
            <div className="flex flex-col ml-1">
                <p className="text-[12px] text-gray-300 leading-3">Deliver to</p>
                <p className="text-sm font-bold">Nepal</p>
            </div>
        </div>

        <div className="hidden sm:flex items-center h-10 rounded-md flex-grow cursor-pointer bg-white hover:bg-white ml-4 transition-all focus-within:ring-2 focus-within:ring-[#febd69] focus-within:border-transparent">
          
          
          <div className="flex items-center h-full bg-gray-100 hover:bg-gray-200 text-gray-600 rounded-l-md px-2 text-xs border-r border-gray-300">
            <span className="mr-1">All</span>
            <MdOutlineArrowDropDown  className="h-3" />
          </div>

          
          <input 
            className="p-2 h-full w-6 flex-grow flex-shrink focus:outline-none px-4 text-black text-base" 
            type="text" 
            placeholder="Search Amazon"
          />

          
          <div className="h-full px-5 flex items-center justify-center rounded-r-md"> 
            <CiSearch className="h-6 text-gray-800" />
          </div>
        </div>

        
        <div className="flex items-center space-x-2 mx-2">
            
          
          <div className="hidden lg:flex items-center border border-transparent hover:border-white p-2 cursor-pointer mt-3">
             <img 
               src="https://upload.wikimedia.org/wikipedia/en/a/a4/Flag_of_the_United_States.svg" 
               alt="US Flag" 
               className="h-4 w-6 mr-1"
             />
             <span className="font-bold text-sm">EN</span>
             <MdOutlineArrowDropDown className="h-3 ml-1 text-white" />
          </div>

          
          <div className="hidden md:flex flex-col border border-transparent hover:border-white p-2 cursor-pointer">
            <p className="text-[12px] leading-3">Hello, sign in</p>
            <p className="font-bold text-sm flex items-center">
                Account & Lists 
                <MdOutlineArrowDropDown className="h-3 ml-1 text-white" />
            </p>
          </div>

          
          <div className="hidden md:flex flex-col border border-transparent hover:border-white p-2 cursor-pointer">
            <p className="text-[12px] leading-3">Returns</p>
            <p className="font-bold text-sm">& Orders
                
            </p>
          </div>

          
          <div className="flex items-end border border-transparent hover:border-white p-2 cursor-pointer relative">
            <span className="absolute top-0 right-8 md:right-11 h-4 w-4 bg-[#f08804] text-center rounded-full text-black font-bold text-xs">
                0
            </span>
            <PiShoppingCartLight  className="h-10 text-white" />
            <p className="hidden md:inline font-bold text-sm mb-1 mt-2">Cart</p>
          </div>
        </div>
         
        </div>
        
      
      </header>

      
  )
}

export default Header;