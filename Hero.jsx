import { ChevronLeft, ChevronRight } from 'lucide-react';

const Hero = () => {
  return (
    <section className="relative h-[600px] w-full overflow-hidden bg-gray-200">
      
      <img 
        src="https://images.unsplash.com/photo-1547407139-3c921a66005c?q=80&w=2000" 
        alt="Holiday Banner" 
        className="absolute inset-0 w-full h-full object-cover"
      />

      
      <div className="relative z-10 h-full flex flex-col justify-center px-20 max-w-4xl">
        <h1 className="text-white text-[90px] font-black leading-[0.9] mb-4 drop-shadow-2xl">
          Holiday Tech <br /> Deals
        </h1>
        <p className="text-white text-3xl font-semibold mb-10 drop-shadow-md max-w-lg">
          Save big on the latest gadgets and electronics for the season.
        </p>
        <button className="bg-[#00d5fa] hover:bg-[#00b8d9] text-black font-bold py-4 px-10 rounded-full text-xl w-fit transition-transform active:scale-95 shadow-xl">
          Shop Electronics
        </button>
      </div>

      
      <button className="absolute left-4 top-1/2 -translate-y-1/2 z-20 text-[#0095ff] hover:text-white transition-colors">
        <ChevronLeft size={100} strokeWidth={1} />
      </button>
      <button className="absolute right-4 top-1/2 -translate-y-1/2 z-20 text-[#0095ff] hover:text-white transition-colors">
        <ChevronRight size={100} strokeWidth={1} />
      </button>

      
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-3 z-20">
        <div className="w-3 h-3 rounded-full bg-blue-500 shadow-md"></div>
        <div className="w-3 h-3 rounded-full bg-gray-400/60 hover:bg-gray-200 cursor-pointer transition-colors"></div>
        <div className="w-3 h-3 rounded-full bg-gray-400/60 hover:bg-gray-200 cursor-pointer transition-colors"></div>
        <div className="w-3 h-3 rounded-full bg-gray-400/60 hover:bg-gray-200 cursor-pointer transition-colors"></div>
      </div>
    </section>
  );
};

export default Hero;