import React from 'react';

const CategoryCircles = () => {
  const categories = [
    { name: "Electronics", img: "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=200" },
    { name: "Fashion", img: "https://media.voguebusiness.com/photos/63615fb5d98674bd52c97141/2:3/w_2560%2Cc_limit/-nov-22-story%2520(1).jpg" },
    { name: "Home", img: "https://images.unsplash.com/photo-1484101403633-562f891dc89a?w=200" },
    { name: "Beauty", img: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=200" },
    { name: "Toys", img: "https://images.unsplash.com/photo-1532330393533-443990a51d10?w=200" },
    { name: "Sports", img: "https://images.unsplash.com/photo-1517649763962-0c623066013b?w=200" },
  ];

  return (
    <section className="bg-white py-10 px-4">
      <div className="max-w-7xl mx-auto border border-gray-200 p-8 rounded-sm shadow-sm">
        <h2 className="text-xl font-bold mb-8 text-gray-800 border-b pb-4">Shop by Category</h2>
        <div className="flex flex-wrap justify-center gap-8 md:gap-12">
          {categories.map((cat, index) => (
            <div key={index} className="flex flex-col items-center group cursor-pointer">
              <div className="w-24 h-24 md:w-32 md:h-32 rounded-full overflow-hidden border-2 border-transparent group-hover:border-[#1a9fb4] transition-all mb-3 shadow-md">
                <img 
                  src={cat.img} 
                  alt={cat.name} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
                />
              </div>
              <span className="text-sm font-bold text-gray-700 group-hover:text-[#1a9fb4] transition-colors">
                {cat.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategoryCircles;