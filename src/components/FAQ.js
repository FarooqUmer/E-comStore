import React, { useState } from 'react';

const FAQ_DATA = [
  { q: "What is the standard delivery timeline?", a: "Shipping takes 2-3 business days across active regional distribution setups." },
  { q: "Are these smart devices officially approved?", a: "Yes, all hardware assets are 100% authentic, verified via legal compliance registers and APIs." },
  { q: "Can I return a high-performance device product?", a: "We offer a flexible 7-day testing and verification fallback return policy on structural device bugs." }
];

export const FAQs = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  return (
    <div className="max-w-3xl mx-auto px-6 py-16 animate-fadeIn">
      <div className="text-center mb-12 space-y-2">
        <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight">Frequently Asked Questions</h1>
        <p className="text-gray-500 text-sm">Got queries? We have laid down technical architecture answers.</p>
      </div>

      <div className="space-y-4">
        {FAQ_DATA.map((item, index) => (
          <div key={index} className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm">
            <button 
              onClick={() => setActiveIndex(activeIndex === index ? null : index)}
              className="w-full p-5 text-left font-bold text-gray-900 flex justify-between items-center bg-gray-50/50 hover:bg-gray-50 transition-colors"
            >
              <span>{item.q}</span>
              <span className="text-blue-600 text-xl">{activeIndex === index ? '−' : '+'}</span>
            </button>
            {activeIndex === index && (
              <div className="p-5 text-sm text-gray-500 bg-white border-t border-gray-100 leading-relaxed">
                {item.a}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};