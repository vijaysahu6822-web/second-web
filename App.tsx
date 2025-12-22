
import React, { useState, useCallback, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Collections from './components/Collections';
import About from './components/About';
import BestSellers from './components/BestSellers';
import Footer from './components/Footer';
import Cart from './components/Cart';
import ProductPage from './components/ProductPage';
import Checkout from './components/Checkout';
import { Product, CartItem } from './types';
import { PRODUCTS } from './constants';
import { CheckCircle } from 'lucide-react';

const App: React.FC = () => {
  const [view, setView] = useState<'home' | string>('home');
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [orderSuccess, setOrderSuccess] = useState(false);

  const handleAddToCart = useCallback((product: Product, size: string = 'L') => {
    setCartItems(prev => {
      const existing = prev.find(item => item.id === product.id && item.size === size);
      if (existing) {
        return prev.map(item => 
          (item.id === product.id && item.size === size) ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1, size }];
    });
    setIsCartOpen(true);
  }, []);

  const handleRemoveFromCart = useCallback((id: string) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
  }, []);

  const handleNavigate = (newView: string) => {
    setView(newView);
    window.scrollTo(0, 0);
  };

  const totalItems = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  // Success Overlay
  if (orderSuccess) {
    return (
      <div className="fixed inset-0 z-[200] bg-black flex items-center justify-center p-6 text-center">
        <div className="max-w-md animate-in zoom-in duration-500">
          <div className="w-24 h-24 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-8 shadow-[0_0_30px_rgba(34,197,94,0.6)]">
            <CheckCircle size={48} className="text-black" />
          </div>
          <h2 className="text-5xl font-black text-white font-oswald uppercase mb-4 italic">Order Placed</h2>
          <p className="text-zinc-500 mb-10 text-sm uppercase tracking-widest leading-relaxed">
            Welcome to the verse. Your style journey has begun. Confirmation sent to your email.
          </p>
          <button 
            onClick={() => { setOrderSuccess(false); setView('home'); setCartItems([]); }}
            className="w-full h-16 border border-white text-white font-black uppercase tracking-widest hover:bg-white hover:text-black transition-all"
          >
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen bg-black text-white selection:bg-green-500 selection:text-black">
      <Header 
        onCartClick={() => setIsCartOpen(true)} 
        cartCount={totalItems} 
      />

      <main>
        {view === 'home' && (
          <>
            <Hero />
            <div className="relative py-24 bg-black px-6 overflow-hidden">
              <div className="max-w-7xl mx-auto flex flex-col items-center text-center">
                <p className="text-green-500 font-bold tracking-[0.4em] uppercase text-xs mb-8">Motion Preview</p>
                <h2 className="text-5xl md:text-8xl font-black text-white font-oswald uppercase leading-none mb-12">
                  STYLE THAT <span className="text-outline">MOVES</span>
                </h2>
                <div className="relative w-full aspect-video bg-zinc-900 overflow-hidden group rounded-3xl">
                  <img 
                    src="https://images.unsplash.com/photo-1523398002811-999ca8dec234?q=80&w=1200&auto=format&fit=crop" 
                    alt="Motion look" 
                    className="w-full h-full object-cover grayscale opacity-50 group-hover:scale-105 transition-transform duration-1000"
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-20 h-20 rounded-full border border-white/20 flex items-center justify-center bg-black/40 backdrop-blur-md group-hover:scale-110 transition-transform">
                      <div className="w-0 h-0 border-t-8 border-t-transparent border-l-12 border-l-white border-b-8 border-b-transparent ml-1" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <Collections />
            <About />
            <div id="shop">
              <BestSellers onAddToCart={(p) => handleNavigate(`product-${p.id}`)} />
            </div>
          </>
        )}

        {view.startsWith('product-') && (
          <ProductPage 
            product={PRODUCTS.find(p => p.id === view.split('-')[1]) || PRODUCTS[0]} 
            onAddToCart={handleAddToCart}
            onNavigate={handleNavigate}
          />
        )}

        {view === 'checkout' && (
          <Checkout 
            items={cartItems} 
            onNavigate={handleNavigate}
            onSuccess={() => setOrderSuccess(true)}
          />
        )}
      </main>

      <Footer />

      <Cart 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)} 
        items={cartItems}
        onRemove={handleRemoveFromCart}
        onCheckout={() => { setIsCartOpen(false); setView('checkout'); }}
      />
    </div>
  );
};

export default App;
