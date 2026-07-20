import React from 'react';

export const Navbar = () => {
  return (
    <nav className="bg-white border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
       
        <div className="flex items-center space-x-2 cursor-pointer">
          <div className="text-2xl font-black tracking-tighter text-blue-600 flex items-center">
            SmileStore<span className="text-gray-900 font-light">24</span>
            <span className="ml-1 text-sm bg-blue-50 text-blue-600 px-1.5 py-0.5 rounded-md font-bold">🛒</span>
          </div>
        </div>

     
        <div className="hidden md:flex items-center space-x-8 font-medium text-sm text-gray-600">
          <a href="#home" className="text-gray-900 hover:text-blue-600 transition-colors">Home</a>
          <a href="#about" className="hover:text-blue-600 transition-colors">About</a>
          <a href="#ai" className="hover:text-blue-600 transition-colors flex items-center gap-1">
            AI Assistant <span className="text-[10px] bg-indigo-100 text-indigo-600 px-1 py-0.5 rounded-full font-bold">NEW</span>
          </a>
          <a href="#shop" className="hover:text-blue-600 transition-colors">Shop</a>
          <a href="#faqs" className="hover:text-blue-600 transition-colors">FAQs</a>
        </div>
      </div>
    </nav>
  );
};