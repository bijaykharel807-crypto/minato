import { MapPin, ShoppingCart, Home } from 'lucide-react';
import SearchBar from './SearchBar';

const Header = () => {
  return (
    <header className="bg-[#1a9fb4] text-white p-2 flex items-center justify-between gap-4 h-16">
    
      <div className="flex items-center gap-1 px-2 border border-transparent hover:border-white cursor-pointer py-1">
        <Home size={30} fill="white" />
        <span className="text-2xl font-bold tracking-tight">Explore</span>
      </div>


      <div className="flex items-center gap-1 px-2 border border-transparent hover:border-white cursor-pointer py-1">
        <MapPin size={18} className="mt-2" />
        <div className="flex flex-col">
          <span className="text-[12px] leading-tight opacity-90">Deliver to</span>
          <span className="text-sm font-bold leading-tight">Nepal</span>
        </div>
      </div>

      <SearchBar />

    
      <div className="flex items-center gap-5">
        <div className="px-2 border border-transparent hover:border-white cursor-pointer py-1">
          <p className="text-[12px] leading-tight">Returns</p>
          <p className="text-sm font-bold leading-tight">& Orders</p>
        </div>
        
        <div className="flex items-end gap-1 px-2 border border-transparent hover:border-white cursor-pointer py-1">
          <div className="relative">
            <ShoppingCart size={32} />
            <span className="absolute -top-1 left-1/2 -translate-x-1/2 text-orange-400 font-bold text-lg">0</span>
          </div>
          <span className="text-sm font-bold mb-1">Cart</span>
        </div>
      </div>
    </header>
  );
};

export default Header;