import React, { useState, useEffect } from 'react';

export const Shop = ({ addToCart }) => {
  const [devices, setDevices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('https://fakestoreapi.com/products/category/electronics')
      .then((res) => res.json())
      .then((data) => {
        setDevices(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center py-24">
        <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <div className="mb-10">
        <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">Full Tech Catalog</h1>
        <p className="text-sm text-gray-500 mt-1">Browse through our complete dynamic inventory spectrum.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-gray-200 bg-white shadow-sm divide-y sm:divide-y-0 sm:divide-x divide-gray-200">
        {devices.map((device) => (
          <div key={device.id} className="p-6 flex flex-col justify-between hover:shadow-xl transition-all duration-300 bg-white">
            <div className="w-full aspect-square flex items-center justify-center p-4 mb-6">
              <img src={device.image} alt={device.title} className="max-h-36 object-contain mix-blend-multiply" />
            </div>
            <div className="space-y-3">
              <h3 className="text-sm font-bold text-gray-900 line-clamp-2 min-h-[40px] leading-snug">
                {device.title}
              </h3>
              <div className="text-sm font-semibold text-gray-900 pt-2 flex items-center justify-between">
                <span>Price: <span className="text-black-600 font-extrabold">${device.price}</span></span>
                <button 
                  onClick={() => addToCart(device)}
                  className="text-xs bg-gray-900 hover:bg-blue-600 text-white px-3 py-2 transition-colors font-bold uppercase tracking-wider rounded-none"
                >
                  Add To Cart
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};