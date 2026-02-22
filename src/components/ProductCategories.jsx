import React from 'react';

const CategoryCard = ({ title, imageUrl, linkText }) => {
  return (
    <div className="bg-white p-5 rounded-lg shadow-sm flex flex-col border border-gray-100 transition-shadow hover:shadow-md cursor-pointer">

      <h2 className="text-xl font-bold text-gray-900 mb-4 antialiased">
        {title}
      </h2>

    
      <div className="aspect-square overflow-hidden rounded-sm mb-5">
        <img 
          src={imageUrl} 
          alt={title} 
          className="w-full h-full object-cover transform transition-transform duration-500 hover:scale-105"
        />
      </div>

      
      <div className="mt-auto">
        <a 
          href="#" 
          className="text-blue-600 hover:text-orange-700 text-sm font-medium inline-flex items-center group"
        >
          {linkText}
          <span className="ml-1 transition-transform group-hover:translate-x-1">→</span>
        </a>
      </div>
    </div>
  );
};

const ProductCategories = () => {
  const categories = [
    {
      title: "Electronics Deals",
      imageUrl: "https://images.unsplash.com/photo-1498049794561-7780e7231661?auto=format&fit=crop&q=80&w=800",
      linkText: "Shop all electronics"
    },
    {
      title: "Home Essentials",
      imageUrl: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=800",
      linkText: "Explore home items"
    },
    {
      title: "Books & Media",
      imageUrl: "https://www.insidehighered.com/sites/default/files/media/books%20and%20social%20media%20ocampo_1.jpg",
      linkText: "Find your next read"
    },
    {
      title: "Fashion Trends",
      imageUrl: "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&q=80&w=800",
      linkText: "Discover styles"
    }
  ];

  return (
    <div className="bg-gray-100 min-h-screen p-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((cat, index) => (
            <CategoryCard key={index} {...cat} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProductCategories;