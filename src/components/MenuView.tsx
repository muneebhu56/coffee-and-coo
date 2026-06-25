import React, { useState } from 'react';
import { MenuItem } from '../types';
import { FULL_MENU_ITEMS, ASSETS } from '../data/coffeeData';
import { Plus, Check, Sparkles, Filter } from 'lucide-react';

interface MenuViewProps {
  onAddToCart: (item: MenuItem) => void;
}

export const MenuView: React.FC<MenuViewProps> = ({ onAddToCart }) => {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [addedIds, setAddedIds] = useState<{ [key: string]: boolean }>({});

  const categories: { id: string; label: string }[] = [
    { id: 'all', label: 'Complete Catalogue' },
    { id: 'specials', label: 'Specials' },
    { id: 'hot-sips', label: 'Warm Sips' },
    { id: 'iced-coffee', label: 'Coffee On Ice' },
    { id: 'boba-chillers', label: 'Boba Journey & Chillers' },
    { id: 'sandwiches-burgers', label: 'Signature Sandwiches & Burgers' },
    { id: 'pizza', label: 'Gourmet Italian Pizza' },
    { id: 'fried-fantasy', label: 'Fried Fantasy, Shawarma & Fries' },
    { id: 'desserts', label: 'Artisanal Desserts' },
  ];

  const CATEGORY_LABELS: { [key: string]: string } = {
    'specials': 'Specials',
    'hot-sips': 'Warm Sips',
    'iced-coffee': 'Coffee On Ice',
    'boba-chillers': 'Boba Journey & Chillers',
    'sandwiches-burgers': 'Signature Sandwiches & Burgers',
    'pizza': 'Gourmet Italian Pizza',
    'fried-fantasy': 'Fried Fantasy, Shawarma & Fries',
    'desserts': 'Artisanal Desserts'
  };

  const filteredItems = activeCategory === 'all' 
    ? FULL_MENU_ITEMS 
    : FULL_MENU_ITEMS.filter(item => item.category === activeCategory);

  const spotlightItem = FULL_MENU_ITEMS.find(i => i.name.includes('Spanish Latte')) || FULL_MENU_ITEMS[0];
  const isSpotlightAdded = !!addedIds[spotlightItem.id];

  const handleAdd = (item: MenuItem) => {
    onAddToCart(item);
    setAddedIds(prev => ({ ...prev, [item.id]: true }));
    setTimeout(() => {
      setAddedIds(prev => ({ ...prev, [item.id]: false }));
    }, 1500);
  };

  return (
    <div className="bg-[#F5F2ED] text-[#1A1A1A] py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto min-h-screen">
      
      {/* Editorial Catalogue Header */}
      <div className="border-b border-[#1A1A1A] pb-8 mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#1A1A1A]/50 block mb-1">
            Section 03 / Culinary & Extraction
          </span>
          <h1 className="font-serif text-5xl sm:text-7xl font-black italic tracking-tighter">
            Artisanal Menu.
          </h1>
        </div>
        <div className="max-w-md text-xs font-sans text-[#1A1A1A]/70 leading-relaxed">
          Crafted with organic grass-fed dairy, artisanal sourdough, and strictly single-origin specialty coffee beans. Pricing inclusive of service charges.
        </div>
      </div>

      {/* Category Filter Tabs */}
      <div className="flex flex-wrap items-center gap-2 sm:gap-4 mb-16 border-b border-[#1A1A1A]/10 pb-6">
        <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-[#1A1A1A]/40 mr-2">
          <Filter className="w-3.5 h-3.5" />
          <span>Filter By:</span>
        </div>
        {categories.map(cat => {
          const isActive = activeCategory === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-4 py-2 text-[10px] uppercase tracking-widest font-bold transition-all border ${
                isActive
                  ? 'bg-[#1A1A1A] text-[#F5F2ED] border-[#1A1A1A] editorial-shadow'
                  : 'bg-[#FAF8F5] text-[#1A1A1A] border-[#1A1A1A]/20 hover:border-[#1A1A1A]'
              }`}
            >
              {cat.label}
            </button>
          );
        })}
      </div>

      {/* Signature Spotlight Callout: Iced Special Spanish Latte */}
      {(activeCategory === 'all' || activeCategory === 'specials' || activeCategory === 'iced-coffee') && (
        <div className="mb-20 border border-[#1A1A1A] bg-[#FAF8F5] p-8 sm:p-12 editorial-shadow relative overflow-hidden grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="absolute top-0 right-0 w-80 h-full bg-[#1A1A1A]/5 transform skew-x-12 pointer-events-none hidden md:block" />
          
          <div className="lg:col-span-7 space-y-4 relative z-10">
            <div className="flex items-center gap-2">
              <span className="bg-[#1A1A1A] text-[#F5F2ED] text-[9px] font-mono uppercase tracking-widest px-2.5 py-1">
                Roastmaster Spotlight
              </span>
              <span className="text-[10px] font-bold uppercase tracking-widest text-[#1A1A1A]/50">
                Summer Release #01
              </span>
            </div>
            
            <h2 className="font-serif text-3xl sm:text-5xl font-black italic tracking-tight underline underline-offset-8 decoration-1">
              Iced Special Spanish Latte
            </h2>
            
            <p className="font-sans text-sm text-[#1A1A1A]/80 leading-relaxed max-w-xl">
              A sublime architectural balance of sweetened condensed milk, double ristretto shots of high-density Ethiopian Arabica, cold organic whole milk, and an infusion of genuine Spanish saffron strands over crystal ice cubes.
            </p>

            <div className="flex items-center gap-6 pt-4">
              <span className="font-serif text-3xl font-black italic">Rs: 1250</span>
              <button
                onClick={() => handleAdd(spotlightItem)}
                disabled={isSpotlightAdded}
                className={`flex items-center gap-2 px-6 py-3 text-[10px] uppercase tracking-widest font-bold transition-all editorial-shadow ${
                  isSpotlightAdded
                    ? 'bg-[#1A1A1A] text-[#F5F2ED] border border-[#1A1A1A]'
                    : 'bg-[#1A1A1A] text-[#F5F2ED] hover:bg-[#1A1A1A]/85'
                }`}
              >
                {isSpotlightAdded ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span>Added To Order</span>
                  </>
                ) : (
                  <>
                    <Plus className="w-4 h-4" />
                    <span>Add Signature To Order</span>
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 relative z-10 flex justify-center">
            <div className="w-full max-w-sm aspect-4/3 border border-[#1A1A1A] overflow-hidden relative editorial-shadow">
              <img
                src={ASSETS.menuOverheadSlate}
                alt="Iced Spanish Latte"
                className="w-full h-full object-cover grayscale contrast-115 hover:scale-105 transition-transform duration-700"
              />
            </div>
          </div>
        </div>
      )}

      {/* Editorial Menu Catalogue Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-12">
        {filteredItems.map((item, idx) => {
          const isAdded = !!addedIds[item.id];
          return (
            <div 
              key={item.id} 
              className="border-b border-[#1A1A1A]/15 pb-8 flex justify-between items-start gap-6 group"
            >
              <div className="flex-1 space-y-2">
                <div className="flex items-baseline gap-3">
                  <span className="font-mono text-[10px] text-[#1A1A1A]/40 font-bold">
                    {String(idx + 1).padStart(2, '0')}.
                  </span>
                  <h3 className="font-serif text-xl sm:text-2xl font-bold tracking-tight text-[#1A1A1A] group-hover:italic transition-all">
                    {item.name}
                  </h3>
                  {item.isPopular && (
                    <span className="text-[9px] uppercase tracking-widest font-mono bg-[#1A1A1A]/10 text-[#1A1A1A] px-2 py-0.5">
                      Popular
                    </span>
                  )}
                  {item.isSignature && (
                    <span className="text-[9px] uppercase tracking-widest font-mono bg-[#1A1A1A] text-[#F5F2ED] px-2 py-0.5">
                      Signature
                    </span>
                  )}
                </div>

                <p className="font-sans text-xs text-[#1A1A1A]/70 leading-relaxed pr-4">
                  {item.description}
                </p>
                
                <span className="text-[9px] uppercase font-mono tracking-widest text-[#1A1A1A]/40 block pt-1">
                  Category: {CATEGORY_LABELS[item.category] || item.category}
                </span>
              </div>

              {/* Price & Add Action */}
              <div className="flex flex-col items-end gap-3 shrink-0">
                <span className="font-serif text-lg font-bold italic text-[#1A1A1A]">
                  {item.priceFormatted}
                </span>

                <button
                  onClick={() => handleAdd(item)}
                  disabled={isAdded}
                  className={`p-2.5 border text-xs transition-all flex items-center gap-1.5 ${
                    isAdded
                      ? 'bg-[#1A1A1A] text-[#F5F2ED] border-[#1A1A1A]'
                      : 'bg-[#FAF8F5] text-[#1A1A1A] border-[#1A1A1A]/30 hover:border-[#1A1A1A] hover:bg-[#1A1A1A] hover:text-[#F5F2ED]'
                  }`}
                  aria-label={`Add ${item.name} to cart`}
                >
                  {isAdded ? (
                    <>
                      <Check className="w-3.5 h-3.5 animate-scale-in" />
                      <span className="text-[9px] font-mono uppercase tracking-wider font-bold">Added</span>
                    </>
                  ) : (
                    <>
                      <Plus className="w-3.5 h-3.5" />
                      <span className="text-[9px] font-mono uppercase tracking-wider font-bold">Order</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Editorial Footer Section Divider */}
      <div className="border-t border-[#1A1A1A] mt-20 pt-6 flex justify-between items-center text-[10px] font-mono uppercase tracking-widest opacity-50">
        <span>Catalogue Count: {filteredItems.length} Pours & Dishes</span>
        <span>Next: The Faisalabad Roastery Experience</span>
      </div>

    </div>
  );
};
