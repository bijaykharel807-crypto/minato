import React from 'react';

export default function CategoryShowcase() {

  const categories = [
    {
      title: "Kitchen & Dining",
      type: "quad",
      items: [
        { label: "Cookware", img: "https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=400&q=80" },
        { label: "Dinnerware", img: "https://images.unsplash.com/photo-1584346133934-a3afd2a33c4c?w=400&q=80" },
        { label: "Utensils", img: "https://images.unsplash.com/photo-1590794056226-79ef3a8147e1?w=400&q=80" },
        { label: "Small Appliances", img: "https://images.unsplash.com/photo-1584269600464-37b1b58a9fe7?w=400&q=80" },
      ],
      linkText: "Shop Kitchen",
    },
    {
      title: "Health & Personal Care",
      type: "single",
      singleImg: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=600&q=80",
      linkText: "Explore Health & Beauty",
    },
    {
      title: "Sports & Outdoors",
      type: "quad",
      items: [
        { label: "Camping Gear", img: "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=400&q=80" },
        { label: "Fitness Equipment", img: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=400&q=80" },
        { label: "Outdoor Apparel", img: "https://images.unsplash.com/photo-1551632811-561732d1e306?w=400&q=80" },
        { label: "Water Sports", img: "https://th.bing.com/th/id/R.216b09df170698c2f06a624d6ed21f02?rik=0s0MJEXJ%2f3UVQw&pid=ImgRaw&r=0" },
      ],
      linkText: "Shop All Sports",
    },
    {
      title: "Baby Products",
      type: "single",
      singleImg: "https://tse3.mm.bing.net/th/id/OIP.8G0RcGk6bUtJZFGs6lbj3wHaEK?cb=ucfimg2&ucfimg=1&rs=1&pid=ImgDetMain&o=7&rm=3",
      linkText: "Browse Baby",
    },
  ];

  return (
    <div className="bg-[#EAEDED] py-10 px-4 min-h-screen font-sans">
      
      <div className="max-w-[1480px] mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        
        {categories.map((category, index) => (
        
          <div key={index} className="bg-white p-5 flex flex-col shadow-sm border border-gray-200 h-full">
            
    
            <h2 className="text-[21px] font-bold text-[#0F1111] mb-3 leading-tight">
              {category.title}
            </h2>

            
            <div className="flex-grow">
              {category.type === 'quad' ? (
                
                <div className="grid grid-cols-2 gap-3 h-full">
                  {category.items.map((item, subIndex) => (
                    
                    <div key={subIndex} className="relative group cursor-pointer overflow-hidden bg-gray-100">
                      <img 
                        src={item.img} 
                        alt={item.label} 
                        className="w-full aspect-square object-cover transition-opacity group-hover:opacity-90" 
                      />
                    
                      <div className="absolute bottom-2 left-2 bg-black/80 text-white text-[11px] px-2 py-0.5 rounded-sm">
                        {item.label}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                
                <div className="h-full cursor-pointer overflow-hidden">
                  <img 
                    src={category.singleImg} 
                    alt={category.title} 
                    className="w-full h-full min-h-[275px] object-cover rounded-sm hover:opacity-95 transition-opacity" 
                  />
                </div>
              )}
            </div>

            
            <a 
              href="#" 
              className="mt-4 text-[13px] text-[#007185] hover:text-[#C7511F] hover:underline font-medium transition-colors inline-block"
            >
              {category.linkText} →
            </a>

          </div>
        ))}
        
      </div>
    </div>
  );
}


