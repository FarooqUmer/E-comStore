import React from 'react';

export const Categories = () => {
  const categories = [
    {
      id: 1,
      title: 'Smartphones',
      image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=150&h=150&q=80'
    },
    {
      id: 2,
      title: 'Laptops',
      image: 'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?auto=format&fit=crop&w=150&h=150&q=80'
    },
    {
      id: 3,
      title: 'Audio Gear',
      image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=150&h=150&q=80'
    },
    {
      id: 4,
      title: 'Wearables',
      image: 'https://images.unsplash.com/photo-1579586337278-3befd40fd17a?auto=format&fit=crop&w=150&h=150&q=80'
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
        {categories.map((category) => (
          <div 
            key={category.id} 
            className="flex flex-col items-center justify-center p-6 bg-[#f8fafc] border border-gray-300 hover:shadow-md transition-all duration-300 cursor-pointer"
          >
            {/* 🎯 Grayscale Filter removed completely */}
            <div className="w-24 h-24 rounded-full overflow-hidden border border-gray-300 flex-shrink-0 shadow-sm">
              <img 
                src={category.image} 
                alt={category.title} 
                className="w-full h-full object-cover"
              />
            </div>
            <h3 className="text-sm font-black text-gray-700 mt-4 tracking-wide uppercase">
              {category.title}
            </h3>
          </div>
        ))}
      </div>
    </div>
  );
};