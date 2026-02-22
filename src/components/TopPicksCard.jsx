import React from 'react';
import { Link } from 'react-router-dom';

const TopPicksCard = ({ title, items, linkText, linkTo }) => {
  return (
    <div className="bg-white p-5 flex flex-col h-full shadow-sm hover:shadow-md transition-shadow">
      <h3 className="text-xl font-bold text-[#0f1111] mb-3">{title}</h3>
      
      <div className="flex-grow">
        {Array.isArray(items) ? (
        
          <div className="grid grid-cols-2 gap-2 h-full">
            {items.map((item, index) => (
              <div key={index} className="relative group cursor-pointer overflow-hidden">
                <img 
                  src={item.image} 
                  alt={item.label} 
                  className="w-full h-32 lg:h-40 object-cover transition-transform duration-300 group-hover:scale-105" 
                />
                <div className="absolute bottom-2 left-2 bg-black/75 text-white text-[11px] font-bold px-2 py-1 rounded-sm">
                  {item.label}
                </div>
              </div>
            ))}
          </div>
        ) : (
          
          <div className="cursor-pointer overflow-hidden h-full">
            <img 
              src={items} 
              alt={title} 
              className="w-full h-[270px] lg:h-[330px] object-cover hover:opacity-90 transition-opacity" 
            />
          </div>
        )}
      </div>

      <Link 
        to={linkTo} 
        className="mt-4 text-sm text-[#007185] hover:text-[#c45500] hover:underline font-medium"
      >
        {linkText}
      </Link>
    </div>
  );
};

export default TopPicksCard;