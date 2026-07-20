import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Categories } from './components/Categories';
import { FeaturedDevices } from './components/FeaturedDevices';
import { About } from './components/About';
import { Shop } from './components/Shop';
import { FAQs } from './components/FAQ';

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [cart, setCart] = useState([]);
  const [orderSuccess, setOrderSuccess] = useState(false);

  const addToCart = (product) => {
    setCart((prevCart) => {
      const exists = prevCart.find((item) => item.id === product.id);
      if (exists) {
        return prevCart.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prevCart, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (productId) => {
    setCart((prevCart) =>
      prevCart
        .map((item) =>
          item.id === productId ? { ...item, quantity: item.quantity - 1 } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleCheckout = (e) => {
    e.preventDefault();
    setCart([]);
    setOrderSuccess(true);
    setCurrentPage('order-status');
  };

  const cartTotal = cart.reduce((total, item) => total + item.price * item.quantity, 0).toFixed(2);
  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);

  const renderPage = () => {
    switch(currentPage) {
      case 'about':
        return <About />;
      case 'shop':
        return <Shop addToCart={addToCart} />;
      case 'faqs':
        return <FAQs />;
      case 'cart':
        return renderCartPage();
      case 'order-status':
        return renderOrderStatusPage();
      case 'home':
      default:
        return (
          <>
            <Hero setCurrentPage={setCurrentPage} />
            <Categories />
            <FeaturedDevices addToCart={addToCart} />
          </>
        );
    }
  };
  
  const renderCartPage = () => (
    <div className="max-w-5xl mx-auto px-6 py-12">
      <h1 className="text-3xl font-black text-gray-800 mb-8 tracking-tight">Your Tech Cart</h1>
      
      {cart.length === 0 ? (
        <div className="text-center py-16 bg-[#f1f5f9] border border-gray-300 rounded-none space-y-4">
          <span className="text-5xl block">🛒</span>
          <p className="text-gray-500 font-medium">Your cart is empty. Add some absolute fire gear!</p>
          <button onClick={() => setCurrentPage('shop')} className="px-6 py-2.5 bg-gray-700 text-white font-bold text-xs tracking-wider uppercase rounded-none hover:bg-gray-800">Browse Shop</button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-4">
            {cart.map((item) => (
              <div key={item.id} className="flex items-center justify-between p-4 bg-[#f8fafc] border border-gray-300 shadow-sm rounded-none">
                <div className="flex items-center space-x-4">
                  <img src={item.image} alt={item.title} className="w-16 h-16 object-contain mix-blend-multiply" />
                  <div>
                    <h3 className="text-sm font-bold text-gray-800 line-clamp-1 max-w-xs">{item.title}</h3>
                    <p className="text-xs text-gray-600 font-extrabold mt-1">${item.price} x {item.quantity}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <button onClick={() => removeFromCart(item.id)} className="w-8 h-8 bg-gray-200 hover:bg-gray-300 text-gray-800 font-bold text-sm flex items-center justify-center">-</button>
                  <span className="font-mono text-sm font-bold">{item.quantity}</span>
                  <button onClick={() => addToCart(item)} className="w-8 h-8 bg-gray-200 hover:bg-gray-300 text-gray-800 font-bold text-sm flex items-center justify-center">+</button>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-[#f8fafc] border border-gray-300 p-6 shadow-sm h-fit space-y-6">
            <h2 className="text-lg font-black text-gray-800 border-b border-gray-200 pb-3">Order Summary</h2>
            <div className="flex justify-between items-center text-sm font-semibold">
              <span className="text-gray-500">Total Items:</span>
              <span className="text-gray-800">{cartCount}</span>
            </div>
            <div className="flex justify-between items-center border-b border-gray-200 pb-4 text-sm font-bold">
              <span className="text-gray-500">Order Total:</span>
              <span className="text-gray-800 text-lg font-black">${cartTotal}</span>
            </div>

            <form onSubmit={handleCheckout} className="space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-widest text-gray-400">Shipping Details</h3>
              <div>
                <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1">Full Name</label>
                <input required type="text" className="w-full p-2.5 border border-gray-300 text-sm focus:outline-none focus:border-gray-500 rounded-none bg-white" placeholder="Evo Developer" />
              </div>
              <div>
                <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1">Delivery Address</label>
                <input required type="text" className="w-full p-2.5 border border-gray-300 text-sm focus:outline-none focus:border-gray-500 rounded-none bg-white" placeholder="PWD Area, Islamabad" />
              </div>
              <button type="submit" className="w-full py-3 bg-gray-800 hover:bg-gray-900 text-white font-bold text-xs tracking-widest uppercase rounded-none transition-colors shadow-md">
                PLACE ORDER NOW
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );

  const renderOrderStatusPage = () => (
    <div className="max-w-md mx-auto px-6 py-20 text-center space-y-6 animate-fadeIn">
      <div className="w-20 h-20 bg-gray-100 text-gray-700 rounded-full flex items-center justify-center text-4xl mx-auto border border-gray-300 shadow-sm">
        ✓
      </div>
      <div className="space-y-2">
        <h1 className="text-3xl font-black text-gray-800 tracking-tight">Order Confirmed!</h1>
        <p className="text-sm text-gray-500 leading-relaxed">
          Awesome work! Your hardware booking request has been successfully processed in our simulated runtime pipeline.
        </p>
      </div>
      <div className="p-4 bg-gray-100 border border-gray-300 text-xs font-mono text-left space-y-1.5 text-gray-600">
        <div>STATUS: <span className="text-gray-700 font-bold">SUCCESS_201</span></div>
        <div>DISPATCH: <span className="font-bold text-gray-800">PENDING_REGIONAL_HUB</span></div>
        <div>PAYMENT: <span className="font-bold text-gray-800">CASH_ON_DELIVERY</span></div>
      </div>
      <button 
        onClick={() => { setOrderSuccess(false); setCurrentPage('home'); }} 
        className="px-8 py-3 bg-gray-800 text-white font-bold text-xs tracking-widest uppercase rounded-none hover:bg-gray-900"
      >
        Continue Shopping
      </button>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#e2e8f0] text-gray-800 antialiased selection:bg-gray-500 selection:text-white">
      <nav className="bg-[#f1f5f9] border-b border-gray-300 sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div onClick={() => setCurrentPage('home')} className="text-3xl font-black tracking-tighter text-gray-800 flex items-center cursor-pointer select-none">
            Evo<span className="ml-1 text-sm bg-gray-200 text-gray-700 px-1.5 py-0.5 rounded-none font-bold">🛒</span>
          </div>

          <div className="flex items-center space-x-6 sm:space-x-8 font-semibold text-sm">
            <button onClick={() => setCurrentPage('home')} className={`transition-colors py-2 ${currentPage === 'home' ? 'text-gray-900 border-b-2 border-gray-800' : 'text-gray-500 hover:text-gray-800'}`}>Home</button>
            <button onClick={() => setCurrentPage('about')} className={`transition-colors py-2 ${currentPage === 'about' ? 'text-gray-900 border-b-2 border-gray-800' : 'text-gray-500 hover:text-gray-800'}`}>About</button>
            <button onClick={() => setCurrentPage('shop')} className={`transition-colors py-2 ${currentPage === 'shop' ? 'text-gray-900 border-b-2 border-gray-800' : 'text-gray-500 hover:text-gray-800'}`}>Shop</button>
            <button onClick={() => setCurrentPage('faqs')} className={`transition-colors py-2 ${currentPage === 'faqs' ? 'text-gray-900 border-b-2 border-gray-800' : 'text-gray-500 hover:text-gray-800'}`}>FAQs</button>
            
            <button 
              onClick={() => setCurrentPage('cart')} 
              className={`relative flex items-center space-x-1 px-3 py-1.5 rounded-none transition-all duration-300 ${currentPage === 'cart' ? 'bg-gray-800 text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`}
            >
              <span className="text-base">💼</span>
              <span className="text-xs font-bold font-mono">{cartCount}</span>
            </button>
          </div>
        </div>
      </nav>

      <main className="min-h-[60vh]">{renderPage()}</main>

      <footer className="bg-[#f1f5f9] border-t border-gray-300 mt-20 py-12 text-sm text-gray-500 text-center">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-10 text-sm text-left mb-12">
          <div className="space-y-3">
            <h4 className="font-black text-gray-800 text-lg">Evo Tech</h4>
            <p className="text-gray-500 text-xs leading-relaxed">Your premium destination for high-performance devices, live state handling, and structural portfolio configurations.</p>
          </div>
          <div className="space-y-2">
            <h4 className="font-bold text-gray-800">Resources</h4>
            <div className="flex flex-col space-y-1.5 text-xs text-gray-500">
              <span onClick={() => setCurrentPage('shop')} className="hover:text-gray-800 cursor-pointer">Catalog Grid</span>
            </div>
          </div>
          <div className="space-y-2">
            <h4 className="font-bold text-gray-800">Company</h4>
            <div className="flex flex-col space-y-1.5 text-xs text-gray-500">
              <span onClick={() => setCurrentPage('about')} className="hover:text-gray-800 cursor-pointer">About System</span>
            </div>
          </div>
          <div className="space-y-2">
            <h4 className="font-bold text-gray-800">Quick Links</h4>
            <div className="flex flex-col space-y-1.5 text-xs text-gray-500">
              <span onClick={() => setCurrentPage('faqs')} className="hover:text-gray-800 cursor-pointer">FAQs Registry</span>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-6 border-t border-gray-200 pt-6 text-xs text-center text-gray-500">
          &copy; 2026 Evo Digital Hub. Powered cleanly using global declarative runtime state operations.
        </div>
      </footer>
    </div>
  );
}