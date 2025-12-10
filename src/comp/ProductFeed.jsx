import React, { useState, useEffect } from 'react';

export default function Store() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);


  useEffect(() => {
    fetch('https://fakestoreapi.com/products')
      .then((res) => res.json())
      .then((data) => setProducts(data));
  }, []);

  
  const addToBasket = (product) => {
    setCart([...cart, product]);
  };


  const removeFromBasket = (indexToRemove) => {
    setCart(cart.filter((_, index) => index !== indexToRemove));
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6 md:p-12 font-sans">
      
      
      <div className="max-w-7xl mx-auto mb-10">
        <div className="bg-white border border-gray-300 rounded-sm p-6 shadow-sm">
          <h2 className="text-2xl font-bold text-black mb-4">
            Cart List ({cart.length} items)
          </h2>

          {cart.length === 0 ? (
            <p className="text-gray-500">Cart is empty</p>
          ) : (
            <div className="space-y-2">
              {cart.map((item, index) => (
                
                <div 
                  key={index} 
                  className="flex justify-between items-center bg-gray-50 p-4 rounded border border-gray-100"
                >
                  <span className="font-medium text-black">
                    
                    {item.title} - ${item.price}
                  </span>
                  
                  
                  <button
                    onClick={() => removeFromBasket(index)}
                    className="bg-red-500 hover:bg-red-600 text-white text-sm font-medium py-1 px-3 rounded transition-colors"
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

    
      <div className="max-w-7xl mx-auto">
        <h2 className="text-2xl font-bold text-black mb-6">Available Products</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <div key={product.id} className="bg-white border border-gray-300 rounded-lg p-4 flex flex-col justify-between">
              <div className="h-48 flex items-center justify-center mb-4 p-2">
                <img src={product.image} alt={product.title} className="h-full max-w-full object-contain" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-gray-900 mb-1 line-clamp-1">{product.title}</h3>
                <p className="text-gray-500 text-sm mb-4">${product.price}</p>
              </div>
              <button
                onClick={() => addToBasket(product)}
                className="w-full bg-blue-500 hover:bg-blue-600 text-white font-medium py-2 px-4 rounded"
              >
                Add to Basket
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}