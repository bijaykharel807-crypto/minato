import React from 'react';
import { Star } from 'lucide-react';

const ProductCard = () => {
  return (
    <div className="bg-white border border-gray-200 rounded-lg p-5 shadow-sm max-w-sm mx-auto">
      
      
      <div className="w-full h-64 border border-gray-100 rounded-sm mb-6 bg-white shadow-inner flex items-center justify-center">
        
        <span className="text-gray-300 text-xs">Product Image</span>
      </div>

    
      <div className="flex gap-0.5 text-[#febd69] mb-4">
        <Star size={18} fill="currentColor" />
        <Star size={18} fill="currentColor" />
        <Star size={18} fill="currentColor" />
        <Star size={18} fill="currentColor" />

        <Star size={18} className="text-gray-300" />
      </div>

    
      <div className="flex items-start text-black font-bold mb-6">
        <span className="text-sm mt-1">$</span>
        <span className="text-2xl ml-0.5"></span> 
      </div>

      {/* 4. "Add to Basket" Gradient Button */}
      <button className="w-full h-10 bg-gradient-to-b from-[#f7dfa1] to-[#f0c14b] border border-[#a88734] rounded-md shadow-sm active:from-[#f5d179] active:to-[#eeaa2c] transition-all flex items-center justify-center">
        <span className="text-sm font-semibold text-[#111]">Add to Basket</span>
      </button>
      
    </div>
  );
};

export default ProductCard;