
import React, { useState } from 'react';


const MAX_RATING = 5;
const MIN_RATING = 1;

function Product({ id, title, price, description, category, image }) {
  return (
    <div className="relative flex flex-col m-5 bg-white z-30 p-10 shadow-md rounded-md h-full">
      
      <p className="absolute top-2 right-2 text-xs italic text-gray-400">
        {category}
      </p>

      
      <img 
        src={image} 
        alt="" 
        className="h-52 w-full object-contain mb-5 hover:scale-105 transition-transform duration-200 ease-out" 
      />

      
      <h4 className="my-3 font-bold line-clamp-1">{title}</h4>

      
      <div className="flex text-yellow-500 mb-2">
        ⭐⭐⭐⭐
      </div>

      
      <p className="text-xs my-2 line-clamp-2 text-gray-600">
        {description}
      </p>

      
      <div className="mb-5 font-bold">
        ${price}
      </div>

    
      <button className="mt-auto p-2 text-xs md:text-sm bg-gradient-to-b from-yellow-200 to-yellow-400 border border-yellow-300 rounded-sm focus:outline-none focus:ring-2 focus:ring-yellow-500 active:from-yellow-500 font-bold">
        Add to Basket
      </button>
    </div>
  );
}

export default Product;