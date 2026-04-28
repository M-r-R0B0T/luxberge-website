"use client";

import Link from 'next/link';
import { useState, Suspense } from 'react';
import { usePathname, useSearchParams } from 'next/navigation';
import { useCart } from '@/context/CartContext';

function NavBarContent() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const currentCategory = searchParams.get('category');
  const { items, removeItem } = useCart();

  const totalQuantity = items.reduce((sum, item) => sum + item.quantity, 0);
  
  // Calculate a dummy subtotal assuming price is a string like "$1,250"
  const subtotal = items.reduce((sum, item) => {
    const numPrice = parseInt(item.price.replace(/[^0-9]/g, ''), 10) || 0;
    return sum + (numPrice * item.quantity);
  }, 0);

  // Generate mailto link
  const generateMailto = () => {
    const email = "contact@luxberge.com";
    const subject = encodeURIComponent("Requesting Quote for Luxberge Products");
    const bodyText = items.map(
      (item) => `- ${item.quantity}x ${item.name} (${item.finish}) [${item.price} each]`
    ).join("%0D%0A");
    
    const body = encodeURIComponent(
      `Hello Luxberge Team,\n\nI would like to request a quote for the following items:\n\n`
    ) + bodyText + encodeURIComponent(`\n\nPlease let me know the next steps.\n\nThank you.`);

    return `mailto:${email}?subject=${subject}&body=${body}`;
  };

  return (
    <>
      <nav className="bg-white text-black uppercase tracking-[0.2em] text-sm docked full-width top-0 border-b border-black flat no shadows flex justify-between items-center w-full px-12 py-6 max-w-[1920px] mx-auto z-50 sticky">
        {/* Brand Logo */}
        <div className="text-2xl font-bold tracking-[0.3em] text-black flex-1 text-left">
          <Link href="/">LUXBERGE</Link>
        </div>

        {/* Navigation Links */}
        <div className="hidden md:flex gap-8 items-center flex-1 justify-center">
          <Link 
            href="/collections" 
            className={`transition-colors duration-300 ${pathname === '/collections' && !currentCategory ? 'text-black font-bold border-b border-black pb-1' : 'text-zinc-500 hover:text-black'}`}
          >
            Collections
          </Link>
          <Link 
            href="/collections?category=Faucets" 
            className={`transition-colors duration-300 ${pathname === '/collections' && currentCategory === 'Faucets' ? 'text-black font-bold border-b border-black pb-1' : 'text-zinc-500 hover:text-black'}`}
          >
            Faucets
          </Link>
          <Link 
            href="/collections?category=Basins" 
            className={`transition-colors duration-300 ${pathname === '/collections' && currentCategory === 'Basins' ? 'text-black font-bold border-b border-black pb-1' : 'text-zinc-500 hover:text-black'}`}
          >
            Basins
          </Link>
          <Link 
            href="/collections?category=Toilets" 
            className={`transition-colors duration-300 ${pathname === '/collections' && currentCategory === 'Toilets' ? 'text-black font-bold border-b border-black pb-1' : 'text-zinc-500 hover:text-black'}`}
          >
            Toilets
          </Link>
          <Link 
            href="/about" 
            className={`transition-colors duration-300 ${pathname === '/about' ? 'text-black font-bold border-b border-black pb-1' : 'text-zinc-500 hover:text-black'}`}
          >
            About
          </Link>
        </div>

        {/* Mobile Menu Icon */}
        <button 
          className="md:hidden text-black z-50 relative"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          <span className="material-symbols-outlined">{isMobileMenuOpen ? 'close' : 'menu'}</span>
        </button>

        {/* Trailing Actions */}
        <div className="flex items-center flex-1 justify-end hidden md:flex">
          <button 
            className="text-black hover:opacity-70 transition-opacity duration-300 relative"
            onClick={() => setIsCartOpen(true)}
          >
            <span className="material-symbols-outlined">shopping_bag</span>
            {totalQuantity > 0 && (
              <span className="absolute -top-1 -right-2 bg-primary text-white text-[10px] w-4 h-4 flex items-center justify-center font-bold">
                {totalQuantity}
              </span>
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 bg-white z-40 flex flex-col items-center justify-center space-y-8 uppercase tracking-[0.2em]">
          <Link href="/collections" onClick={() => setIsMobileMenuOpen(false)} className={`text-2xl transition-opacity ${pathname === '/collections' && !currentCategory ? 'text-black font-bold' : 'text-zinc-500 hover:opacity-70'}`}>Collections</Link>
          <Link href="/collections?category=Faucets" onClick={() => setIsMobileMenuOpen(false)} className={`text-2xl transition-opacity ${pathname === '/collections' && currentCategory === 'Faucets' ? 'text-black font-bold' : 'text-zinc-500 hover:opacity-70'}`}>Faucets</Link>
          <Link href="/collections?category=Basins" onClick={() => setIsMobileMenuOpen(false)} className={`text-2xl transition-opacity ${pathname === '/collections' && currentCategory === 'Basins' ? 'text-black font-bold' : 'text-zinc-500 hover:opacity-70'}`}>Basins</Link>
          <Link href="/collections?category=Toilets" onClick={() => setIsMobileMenuOpen(false)} className={`text-2xl transition-opacity ${pathname === '/collections' && currentCategory === 'Toilets' ? 'text-black font-bold' : 'text-zinc-500 hover:opacity-70'}`}>Toilets</Link>
          <Link href="/about" onClick={() => setIsMobileMenuOpen(false)} className={`text-2xl transition-opacity ${pathname === '/about' ? 'text-black font-bold' : 'text-zinc-500 hover:opacity-70'}`}>About</Link>
          <button 
            onClick={() => {
              setIsMobileMenuOpen(false);
              setIsCartOpen(true);
            }} 
            className="mt-8 flex items-center gap-2 text-black hover:opacity-70"
          >
            <span className="material-symbols-outlined">shopping_bag</span> Quote ({totalQuantity})
          </button>
        </div>
      )}

      {/* Cart Modal */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          {/* Backdrop */}
          <div 
            className="absolute inset-0 bg-black/50 transition-opacity" 
            onClick={() => setIsCartOpen(false)}
          ></div>
          
          {/* Panel */}
          <div className="relative w-full max-w-md bg-white h-full shadow-2xl flex flex-col border-l border-black">
            <div className="p-8 border-b border-black flex justify-between items-center">
              <h2 className="font-headline-md text-headline-md text-black uppercase">Your Request</h2>
              <button onClick={() => setIsCartOpen(false)} className="text-black hover:opacity-70">
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            
            <div className="flex-grow p-8 overflow-y-auto flex flex-col gap-8">
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-secondary">
                  <span className="material-symbols-outlined text-4xl mb-4">shopping_bag</span>
                  <p className="font-body-md text-body-md uppercase tracking-widest">No items added</p>
                </div>
              ) : (
                items.map((item, idx) => (
                  <div key={`${item.id}-${item.finish}-${idx}`} className="flex gap-6 border border-black p-4">
                    <div className="w-24 h-24 bg-surface-container flex items-center justify-center overflow-hidden">
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover mix-blend-multiply" />
                    </div>
                    <div className="flex flex-col justify-between flex-grow">
                      <div>
                        <h3 className="font-label-caps text-label-caps font-bold text-black uppercase">{item.name}</h3>
                        <p className="font-body-md text-body-md text-secondary">{item.finish}</p>
                        <p className="font-body-md text-body-md text-secondary text-sm">Qty: {item.quantity}</p>
                      </div>
                      <div className="flex justify-between items-end">
                        <span className="font-body-md text-body-md text-black">{item.price}</span>
                        <button 
                          onClick={() => removeItem(item.id, item.finish)}
                          className="text-sm uppercase underline underline-offset-2 hover:opacity-70"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            <div className="p-8 border-t border-black bg-surface-container-lowest">
              <div className="flex justify-between mb-6">
                <span className="font-headline-md text-headline-md text-black uppercase">Est. Total</span>
                <span className="font-headline-md text-headline-md text-black">
                  ${subtotal.toLocaleString()}
                </span>
              </div>
              <a 
                href={items.length > 0 ? generateMailto() : '#'}
                className={`flex justify-center items-center w-full py-4 font-label-caps text-label-caps uppercase tracking-widest border transition-colors ${
                  items.length > 0 
                    ? 'bg-primary text-white hover:bg-surface-container-high hover:text-black border-black' 
                    : 'bg-surface-container text-secondary border-outline cursor-not-allowed'
                }`}
                onClick={(e) => {
                  if (items.length === 0) e.preventDefault();
                }}
              >
                REQUEST QUOTE VIA EMAIL
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default function NavBar() {
  return (
    <Suspense fallback={<nav className="bg-white h-[90px] w-full border-b border-black sticky top-0 z-50"></nav>}>
      <NavBarContent />
    </Suspense>
  );
}
