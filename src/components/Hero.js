import React from 'react';

export const Hero = ({ setCurrentPage }) => {
  return (
    <div className="relative bg-[#ebe6df] overflow-hidden min-h-[520px] flex items-center border-b border-gray-200">
      <div 
        className="absolute inset-0 opacity-15" 
        style={{
          backgroundImage: `
            linear-gradient(to right, #7a756e 1px, transparent 1px),
            linear-gradient(to bottom, #7a756e 1px, transparent 1px)
          `,
          backgroundSize: '40px 40px'
        }}
      ></div>
      
      <div className="max-w-7xl mx-auto px-6 w-full relative z-10 grid grid-cols-1 md:grid-cols-2 gap-8 items-center py-16">
        <div className="space-y-6 max-w-xl text-left">
          <h1 className="text-5xl sm:text-6xl md:text-7xl font-serif text-[#0f172a] tracking-tight leading-none font-medium">
            Future Tech. <br />
            <span className="italic font-serif font-normal text-[#334155] text-4xl md:text-5xl block mt-2">
              CURATED BY EVO
            </span>
          </h1>
          
          <p className="text-sm md:text-base text-[#475569] leading-relaxed font-sans font-medium pt-2 max-w-lg">
            Upgrade your workspace setup with elite hardware. From high-performance devices to minimal desktop gear, we bring together pure engineering precision and seamless performance.
          </p>
          
          <div className="pt-4">
            <button 
              onClick={() => setCurrentPage('shop')}
              className="px-8 py-4 bg-[#0f172a] hover:bg-blue-600 text-white font-sans font-bold text-xs tracking-widest uppercase rounded-none transition-all duration-300 shadow-lg hover:shadow-blue-500/20"
            >
              DISCOVER INVENTORY
            </button>
          </div>
        </div>

        <div className="hidden md:flex justify-end relative">
          <div className="w-96 h-96 bg-gradient-to-tr from-[#0f172a]/5 to-transparent border border-[#0f172a]/10 flex flex-col items-center justify-center p-8 select-none relative group transition-all duration-500 hover:border-blue-500/30">
            <img 
              src="https://images.unsplash.com/photo-1531297484001-80022131f5a1?auto=format&fit=crop&w=500&q=80" 
              alt="Premium Tech Concept" 
              className="w-full h-full object-cover opacity-80 mix-blend-multiply transform group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute bottom-4 left-4 text-[10px] font-mono tracking-widest text-[#475569]/60 bg-[#ebe6df]/80 px-2 py-0.5">SYS_STATUS: ACTIVE</div>
          </div>
        </div>
      </div>
    </div>
  );
};