import React from 'react';

export const About = () => {
  return (
    <div className="max-w-4xl mx-auto px-6 py-16 text-center space-y-8 animate-fadeIn">
      <div className="space-y-4">
        <span className="text-xs font-bold uppercase tracking-widest text-black bg-blue-50 px-3 py-1 rounded-full">
          Who We Are
        </span>
        <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tight">
          About Evo Devices
        </h1>
      </div>
      <p className="text-gray-600 text-base md:text-lg leading-relaxed max-w-2xl mx-auto">
        Welcome to Evo, your premium gateway for next-generation hardware. We engineer top-tier consumer electronics interfaces, ensuring tech enthusiasts get seamless device displays with industry-standard compliance.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-8">
        <div className="p-6 bg-white border border-gray-100 rounded-xl shadow-sm">
          <div className="text-3xl mb-2">⚡</div>
          <h3 className="font-bold text-gray-900">Ultra Fast</h3>
          <p className="text-xs text-gray-400 mt-1">Instant network optimization pipelines.</p>
        </div>
        <div className="p-6 bg-white border border-gray-100 rounded-xl shadow-sm">
          <div className="text-3xl mb-2">🔒</div>
          <h3 className="font-bold text-gray-900">Secure Flows</h3>
          <p className="text-xs text-gray-400 mt-1">100% encrypted runtime architectures.</p>
        </div>
        <div className="p-6 bg-white border border-gray-100 rounded-xl shadow-sm">
          <div className="text-3xl mb-2">🛠️</div>
          <h3 className="font-bold text-gray-900">Verified Tech</h3>
          <p className="text-xs text-gray-400 mt-1">Official authenticated device registers.</p>
        </div>
      </div>
    </div>
  );
};