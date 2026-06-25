import React, { useState } from 'react';
import { ScreenId } from '../types';
import { ASSETS } from '../data/coffeeData';
import { ShoppingBag, Calendar, Menu as MenuIcon, X } from 'lucide-react';

interface NavbarProps {
  currentScreen: ScreenId;
  onNavigate: (screen: ScreenId) => void;
  cartCount: number;
  onOpenCart: () => void;
  onOpenReserve: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentScreen,
  onNavigate,
  cartCount,
  onOpenCart,
  onOpenReserve
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems: { id: ScreenId; label: string }[] = [
    { id: 'home', label: 'Home' },
    { id: 'heritage', label: 'Our Story' },
    { id: 'menu', label: 'Menu' },
    { id: 'roastery', label: 'Roastery' },
    { id: 'gallery', label: 'Reserve & Gallery' },
  ];

  const handleNavClick = (id: ScreenId) => {
    onNavigate(id);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-40 bg-[#F5F2ED]/95 backdrop-blur-md border-b border-[#1A1A1A]/10 transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo */}
          <div 
            onClick={() => handleNavClick('home')} 
            className="flex items-center gap-3 cursor-pointer group"
          >
            <div className="w-10 h-10 rounded-full overflow-hidden border border-[#1A1A1A] shadow-xs group-hover:scale-105 transition-transform">
              <img 
                src={ASSETS.logo} 
                alt="Coffee & Co. Logo" 
                className="w-full h-full object-cover grayscale contrast-125" 
              />
            </div>
            <div className="flex flex-col">
              <span className="font-display text-xl tracking-tighter text-[#1A1A1A] font-black italic group-hover:opacity-75 transition-opacity">
                COFFEE & CO.
              </span>
              <span className="text-[9px] uppercase tracking-[0.25em] text-[#1A1A1A]/60 font-sans font-semibold -mt-1">
                Issue No. 04 — Roasters
              </span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {navItems.map((item) => {
              const isActive = currentScreen === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`relative font-sans text-[10px] uppercase tracking-widest font-bold transition-colors py-2 ${
                    isActive 
                      ? 'text-[#1A1A1A] underline underline-offset-4 decoration-2' 
                      : 'text-[#1A1A1A]/70 hover:text-[#1A1A1A]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-4">
            {/* Reserve CTA */}
            <button
              onClick={onOpenReserve}
              className="hidden lg:flex items-center gap-2 bg-[#1A1A1A] text-[#F5F2ED] px-5 py-2.5 text-[10px] uppercase tracking-widest font-bold hover:bg-[#1A1A1A]/80 transition-all shadow-xs"
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>Book Table</span>
            </button>

            {/* Cart Button */}
            <button
              onClick={onOpenCart}
              className="relative p-2.5 border border-[#1A1A1A]/20 hover:border-[#1A1A1A] bg-[#F5F2ED] text-[#1A1A1A] transition-colors"
              aria-label="View Cart"
            >
              <ShoppingBag className="w-4 h-4 text-[#1A1A1A]" />
              {cartCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-[#1A1A1A] text-[#F5F2ED] font-sans text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-[#1A1A1A] hover:bg-[#1A1A1A]/5 rounded-lg transition-colors"
              aria-label="Toggle Navigation"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#F5F2ED] border-b border-[#1A1A1A]/20 px-6 py-6 animate-fade-in shadow-lg">
          <nav className="flex flex-col gap-4">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`text-left font-display text-lg italic py-2 border-b border-[#1A1A1A]/10 ${
                  currentScreen === item.id ? 'text-[#1A1A1A] font-black' : 'text-[#1A1A1A]/80 font-normal'
                }`}
              >
                {item.label}
              </button>
            ))}
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenReserve();
              }}
              className="mt-2 w-full flex items-center justify-center gap-2 bg-[#1A1A1A] text-[#F5F2ED] py-3 text-[10px] uppercase tracking-widest font-bold"
            >
              <Calendar className="w-4 h-4" />
              <span>Book Table</span>
            </button>
          </nav>
        </div>
      )}
    </header>
  );
};
