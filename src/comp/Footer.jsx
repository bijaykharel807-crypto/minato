import React from 'react'
import { AiOutlineGlobal } from "react-icons/ai";

function Footer() {
    const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };
  return (
    <>
      <footer>
      
      <div 
        onClick={scrollToTop} 
        className="bg-gray-500 hover:bg-gray-500 py-4 text-center text-white text-sm font-bold cursor-pointer transition-colors"
      >
      
        Back to top
      </div>
       <div className="bg-[#232F3E] text-white p-10 md:px-20">
        <div className="max-w-screen-xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
          
          
          <div className="flex flex-col space-y-2">
            <h5 className="font-bold mb-2">Get to Know Us</h5>
            <p className="link-hover">Careers</p>
            <p className="link-hover">Blog</p>
            <p className="link-hover">About Amazon</p>
            <p className="link-hover">Investor Relations</p>
            <p className="link-hover">Amazon Devices</p>
            <p className="link-hover">Amazon Science</p>
          </div>
          <div className="flex flex-col space-y-2">
            <h5 className="font-bold mb-2">Make Money with Us</h5>
            <p className="link-hover">Sell products on Amazon</p>
            <p className="link-hover">Sell on Amazon Business</p>
            <p className="link-hover">Sell apps on Amazon</p>
            <p className="link-hover">Become an Affiliate</p>
            <p className="link-hover">Advertise Your Products</p>
            <p className="link-hover">Self-Publish with Us</p>
            <p className="link-hover">Host an Amazon Hub</p>
          </div>
           <div className="flex flex-col space-y-2">
            <h5 className="font-bold mb-2">Amazon Payment Products</h5>
            <p className="link-hover">Amazon Business Card</p>
            <p className="link-hover">Shop with Points</p>
            <p className="link-hover">Reload Your Balance</p>
            <p className="link-hover">Amazon Currency Converter</p>
          </div>
          <div className="flex flex-col space-y-2">
            <h5 className="font-bold mb-2">Let Us Help You</h5>
            <p className="link-hover">Amazon and COVID-19</p>
            <p className="link-hover">Your Account</p>
            <p className="link-hover">Your Orders</p>
            <p className="link-hover">Shipping Rates & Policies</p>
            <p className="link-hover">Returns & Replacements</p>
            <p className="link-hover">Manage Your Content and Devices</p>
            <p className="link-hover">Help</p>
          </div>
          </div>
          </div>
         <div className="bg-[#232F3E] border-t border-gray-600 py-10">
        <div className="flex flex-col md:flex-row items-center justify-center gap-6">
          
          
          <img 
             src="https://links.papareact.com/f90" 
             alt="Amazon Logo" 
             className="w-24 mt-2 object-contain cursor-pointer" 
          />

          
          <div className="flex flex-wrap justify-center gap-2 text-gray-300 text-sm">
            
            
            <div className="flex items-center border border-gray-500 px-4 py-2 rounded-sm cursor-pointer hover:border-white">
              <AiOutlineGlobal className="h-4 w-4 mr-2" />
              <p>English</p>
            </div>

            
            <div className="flex items-center border border-gray-500 px-4 py-2 rounded-sm cursor-pointer hover:border-white">
              <p>$ USD - U.S. Dollar</p>
            </div>

            
            <div className="flex items-center border border-gray-500 px-4 py-2 rounded-sm cursor-pointer hover:border-white">
              <img 
                src="https://upload.wikimedia.org/wikipedia/en/a/a4/Flag_of_the_United_States.svg" 
                alt="US Flag" 
                className="h-3 w-5 mr-2"
              />
              <p>United States</p>
            </div>
            </div>
            </div>
            </div>


      </footer>
    </>
  )
}

export default Footer
