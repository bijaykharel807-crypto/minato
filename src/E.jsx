import React, { useEffect, useReducer, useState } from 'react';


const cartReducer = (state, action) => {
  switch (action.type) {
    case "addtocart":
    
      return { 
        ...state, 
        cart: [...state.cart, action.payload] 
      };

    case "remove":
      
      return { 
        ...state, 
        cart: state.cart.filter((item) => item.id !== action.payload.id) 
      };

    default:
      return state;
  }
};

function E() {
  const [products, setProducts] = useState([]);


  const [state, dispatch] = useReducer(cartReducer, { cart: [] });

  
  useEffect(() => {
    fetch('https://dummyjson.com/products')
      .then((res) => res.json())
      .then((data) => setProducts(data.products));
  }, []);

  return (
    <div className="p-5 bg-gray-100 min-h-screen">
      
      
      <div className="bg-white p-5 mb-10 border rounded shadow-md">
        <h2 className="text-2xl font-bold mb-4">
          Cart List ({state.cart.length} items)
        </h2>

        {state.cart.length === 0 ? (
          <p className="text-gray-500">Cart is empty</p>
        ) : (
          <ul className="space-y-2">
            {state.cart.map((item, index) => (
              <li key={index} className="flex justify-between items-center bg-gray-50 p-2 rounded">
                <span>{item.title} - <strong>${item.price}</strong></span>
                
                <button 
                  onClick={() => dispatch({ type: 'remove', payload: item })}
                  className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                >
                  Remove
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      <hr className="my-10 border-gray-300" />

      
      <h2 className="text-2xl font-bold mb-4">Available Products</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {products.map((product) => (
          <div key={product.id} className="bg-white p-4 border rounded shadow-sm flex flex-col">
            <img src={product.thumbnail} alt={product.title} className="h-40 object-contain mb-2" />
            <h3 className="font-bold text-sm mb-1">{product.title}</h3>
            <p className="text-gray-600 mb-3">${product.price}</p>
            
            <button 
              onClick={() => dispatch({ type: 'addtocart', payload: product })}
              className="mt-auto bg-blue-500 text-white py-2 rounded hover:bg-blue-600"
            >
              Add to Basket
            </button>
          </div>
        ))}
      </div>

    </div>
  );
}

export default E;