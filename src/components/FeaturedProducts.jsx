import React, { useState } from 'react';
import { Star, Send, ShoppingCart } from 'lucide-react';

export default function FeaturedProducts() {
  const [products, setProducts] = useState([
    { id: 1, name: "Noise Cancelling Headphones", price: 299, rating: 0, image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=400" },
    { id: 2, name: "Smart Watch Pro", price: 399, rating: 0, image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=400" },
    { id: 3, name: "Ultra-Slim Laptop 14", price: 1299, rating: 0, image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?q=80&w=400" },
    { id: 4, name: "Mechanical Keyboard", price: 89, rating: 0, image: "https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?q=80&w=400" },
  ]);

  const handleRate = (id, rate) => {
    setProducts(products.map(p => p.id === id ? {...p, rating: rate} : p));
  };

  return (
    <section className="bg-gray-100 p-6 md:p-12">
      
      <div className="bg-white border border-gray-300 rounded-sm shadow-sm p-6 max-w-7xl mx-auto">
        <h2 className="text-2xl font-bold mb-8 text-[#0f1111]">Holiday Featured Products</h2>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map(p => (
            <div key={p.id} className="flex flex-col border border-gray-100 p-4 hover:shadow-lg transition-all">
              <img src={p.image} className="h-44 w-full object-cover mb-4 rounded-sm" />
              <h3 className="text-sm font-bold h-10 overflow-hidden line-clamp-2">{p.name}</h3>
              <div className="text-xl font-black mt-1 mb-3">${p.price}</div>
              
            
              <div className="flex gap-1 mb-4">
                {[1,2,3,4,5].map(num => (
                  <Star 
                    key={num} 
                    size={18} 
                    onClick={() => handleRate(p.id, num)}
                    className={`cursor-pointer transition-colors ${num <= p.rating ? "fill-yellow-400 text-yellow-400" : "text-gray-300 hover:text-yellow-200"}`} 
                  />
                ))}
              </div>

              
              <div className="flex gap-1 border-t pt-4">
                <input type="text" placeholder="Add a comment..." className="text-xs flex-1 outline-none border p-1.5 rounded bg-gray-50 focus:bg-white" />
                <button className="bg-[#1a9fb4] text-white p-1.5 rounded hover:bg-[#158091] transition-colors"><Send size={14} /></button>
              </div>

              <button className="mt-4 w-full bg-[#ffd814] hover:bg-[#f7ca00] py-2.5 rounded-full font-bold text-sm flex items-center justify-center gap-2 border border-[#fcd200]">
                <ShoppingCart size={16} /> Add to Cart
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}