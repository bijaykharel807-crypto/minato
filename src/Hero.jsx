import React from 'react';
// Error Check: Ensure you ran 'npm install lucide-react'
import { ChevronLeft, ChevronRight } from 'lucide-react';

const Hero = () => {
  return (
    <section className="relative w-full h-[500px] lg:h-[600px] overflow-hidden bg-gray-300">
      
    
      <img
        src="https://images.unsplash.com/photo-1547407139-3c921a66005c?auto=format&fit=crop&q=80&w=2000" 
        alt="Holiday Tech Deals Banner" 
        className="absolute inset-0 w-full h-full object-cover object-center"
      />

    
      <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-transparent to-transparent z-10" />

      
      <div className="relative z-20 h-full flex flex-col justify-center px-6 md:px-12 lg:px-20 max-w-5xl">
        <h1 className="text-white text-5xl md:text-7xl lg:text-[90px] font-black leading-[0.9] mb-4 drop-shadow-xl uppercase tracking-tighter">
          Holiday Tech <br /> Deals
        </h1>
        <p className="text-white text-xl md:text-2xl lg:text-3xl font-medium mb-8 drop-shadow-md max-w-lg leading-tight">
          Save big on the latest gadgets and electronics for the season.
        </p>
        <button className="bg-[#00d5fa] hover:bg-[#00c4e6] text-black font-bold py-3 px-8 lg:py-4 lg:px-10 rounded-full text-lg lg:text-xl w-fit transition-all transform active:scale-95 shadow-2xl">
          Shop Electronics
        </button>
      </div>

      
      <button 
        aria-label="Previous Slide"
        className="absolute left-2 lg:left-4 top-1/2 -translate-y-1/2 z-30 text-[#0095ff] hover:text-white transition-colors drop-shadow-md"
      >
        <ChevronLeft size={64} lg:size={100} strokeWidth={1} />
      </button>
      
      <button 
        aria-label="Next Slide"
        className="absolute right-2 lg:right-4 top-1/2 -translate-y-1/2 z-30 text-[#0095ff] hover:text-white transition-colors drop-shadow-md"
      >
        <ChevronRight size={64} lg:size={100} strokeWidth={1} />
      </button>

      
      <div className="absolute bottom-6 lg:bottom-10 left-1/2 -translate-x-1/2 flex gap-3 z-30">
        <div className="w-3 h-3 rounded-full bg-blue-500 shadow-md"></div>
        {[1, 2, 3].map((i) => (
          <div key={i} className="w-3 h-3 rounded-full bg-gray-400/60 hover:bg-gray-200 cursor-pointer transition-colors shadow-md"></div>
        ))}
      </div>
    </section>
  );
};

export default Hero;