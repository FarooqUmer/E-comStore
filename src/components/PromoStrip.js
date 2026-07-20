import React from 'react';

export const PromoStrip = () => {
  return (
    <section className="bg-gray-50 border-y border-gray-200/60 py-16 text-center px-4">
      <div className="max-w-3xl mx-auto space-y-4">
        <h2 className="text-4xl font-extrabold text-gray-900 tracking-tight">
          Buy Online Now & Get 10% Off!
        </h2>
        <p className="text-gray-600 text-base max-w-xl mx-auto leading-relaxed">
          Shop online today and enjoy an exclusive 10% discount on your first premium tech purchase – limited time configuration offer!
        </p>
        <div className="pt-4">
          <button className="px-6 py-2.5 bg-blue-500 hover:bg-blue-600 text-white font-semibold text-sm rounded-lg shadow-md transition-all">
            Claim Your Discount
          </button>
        </div>
      </div>
    </section>
  );
};