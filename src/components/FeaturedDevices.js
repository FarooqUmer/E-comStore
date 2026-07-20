import React, { useState, useEffect } from 'react';

export const FeaturedDevices = ({ addToCart, setCurrentPage }) => {
  const [devices, setDevices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('https://fakestoreapi.com/products/category/electronics?limit=4')
      .then((res) => res.json())
      .then((data) => {
        setDevices(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching devices:", err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center py-20">
        <div className="animate-spin rounded-none h-10 w-10 border-b-2 border-gray-600"></div>
      </div>
    );
  }

  return (
    <section className="bg-[#e2e8f0] py-12 px-4 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 border-b border-gray-300 pb-6">
        <div>
          <h2 className="text-4xl font-black text-gray-800 tracking-tight uppercase">Featured Devices</h2>
          <p className="text-gray-500 mt-2 text-sm max-w-md">
            Explore next-generation tech and flagship electronics driven dynamically via API.
          </p>
        </div>
        <button 
          onClick={() => setCurrentPage('shop')}
          className="mt-4 md:mt-0 px-6 py-2.5 bg-gray-800 hover:bg-gray-900 text-white rounded-none font-bold text-xs tracking-widest uppercase transition-all"
        >
          View All Devices
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-gray-300 bg-[#f8fafc] divide-y sm:divide-y-0 sm:divide-x divide-gray-300">
        {devices.map((device) => (
          <div 
            key={device.id} 
            className="group relative flex flex-col justify-between p-6 hover:bg-gray-100 transition-colors duration-300"
          >
            <div className="w-full aspect-square flex items-center justify-center p-4 mb-6">
              <img 
                src={device.image} 
                alt={device.title} 
                className="max-h-36 object-contain mix-blend-multiply transition-transform duration-300" 
              />
            </div>

            <div className="space-y-3">
              <div>
                <h3 className="text-sm font-bold text-gray-700 line-clamp-2 min-h-[40px] leading-snug">
                  {device.title}
                </h3>
              </div>
              <div className="text-sm font-semibold text-gray-800 pt-2 flex items-center justify-between border-t border-gray-200">
                <span>Price: <span className="text-gray-900 font-extrabold">${device.price}</span></span>
                <button 
                  onClick={() => addToCart(device)}
                  className="text-[10px] bg-gray-800 hover:bg-gray-900 text-white px-3 py-2 transition-colors font-black uppercase tracking-widest rounded-none"
                >
                  Add
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};