import React from 'react';
import { ScreenId } from '../types';
import { ASSETS, MENU_TEASERS } from '../data/coffeeData';
import { ArrowRight, Compass, Sparkles, Coffee } from 'lucide-react';

interface HomeViewProps {
  onNavigate: (screen: ScreenId) => void;
  onOpenReserve: () => void;
}

export const HomeView: React.FC<HomeViewProps> = ({ onNavigate, onOpenReserve }) => {
  return (
    <div className="bg-[#F5F2ED] text-[#1A1A1A] overflow-hidden">
      
      {/* Editorial Hero Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-20 border-b border-[#1A1A1A]/10 relative">
        
        <div className="flex flex-col md:flex-row justify-between items-start gap-12">
          
          {/* Left Title & Statement */}
          <div className="flex-1 flex flex-col justify-center max-w-3xl">
            <div className="flex items-center gap-3 mb-6">
              <span className="text-[10px] font-bold uppercase tracking-[0.3em] bg-[#1A1A1A] text-[#F5F2ED] px-3 py-1">
                Issue No. 04 — Flagship Edition
              </span>
              <span className="text-[10px] font-semibold uppercase tracking-widest text-[#1A1A1A]/50">
                Faisalabad Roasters
              </span>
            </div>

            {/* Extreme Editorial Title */}
            <h1 className="font-serif text-6xl sm:text-8xl md:text-9xl lg:text-[130px] leading-[0.85] tracking-tighter mb-10 select-none">
              <div className="italic font-normal text-[#1A1A1A]">Specialty</div>
              <div className="relative left-8 sm:left-20 font-black text-[#1A1A1A]">& Roastery.</div>
            </h1>

            <div className="max-w-md ml-4 sm:ml-20 text-sm leading-relaxed text-[#1A1A1A]/80 border-l border-[#1A1A1A] pl-6 space-y-4">
              <p className="font-sans">
                A curated exploration of single-origin beans, precision extraction, and the architecture of flavor. Handcrafted specialty pours and luxury Viennese breakfast in the heart of Faisalabad.
              </p>
              
              <div className="flex flex-wrap items-center gap-6 pt-2">
                <button
                  onClick={() => onNavigate('menu')}
                  className="flex items-center gap-3 bg-[#1A1A1A] text-[#F5F2ED] px-6 py-3.5 text-[10px] uppercase tracking-widest font-bold hover:bg-[#1A1A1A]/80 transition-all editorial-shadow group"
                >
                  <span>Explore Artisanal Menu</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </button>

                <button
                  onClick={onOpenReserve}
                  className="flex items-center gap-2 border border-[#1A1A1A] px-6 py-3.5 text-[10px] uppercase tracking-widest font-bold hover:bg-[#1A1A1A] hover:text-[#F5F2ED] transition-all"
                >
                  <span>Book Reserve Table</span>
                </button>
              </div>
            </div>
          </div>

          {/* Right Hero Image Frame */}
          <div className="w-full md:w-[420px] relative flex flex-col justify-end">
            <div className="absolute -top-6 -right-6 w-32 h-32 border border-[#1A1A1A]/20 transform rotate-12 hidden sm:block pointer-events-none" />
            
            <div className="relative border border-[#1A1A1A] bg-[#FAF8F5] p-3 editorial-shadow">
              <div className="overflow-hidden aspect-4/5 relative group">
                <img
                  src={ASSETS.heroLatteMarble}
                  alt="Artisanal Latte Art"
                  className="w-full h-full object-cover grayscale contrast-115 group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute top-3 right-3 bg-[#1A1A1A] text-[#F5F2ED] text-[9px] uppercase tracking-widest px-2.5 py-1 font-mono">
                  Fig. 01 — Silk Foam
                </div>
              </div>
              
              <div className="pt-4 pb-2 px-2 flex justify-between items-baseline border-t border-[#1A1A1A]/10 mt-3">
                <div>
                  <span className="text-[9px] uppercase tracking-widest text-[#1A1A1A]/50 block">Origin Profile</span>
                  <span className="text-xs font-serif italic font-bold">Ethiopia Yirgacheffe Grade 1</span>
                </div>
                <span className="text-[10px] font-mono font-bold">92 Pts</span>
              </div>
            </div>
          </div>

        </div>

      </section>

      {/* Editorial Index / Quick Philosophy */}
      <section className="border-b border-[#1A1A1A]/10 bg-[#FAF8F5] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            <div className="border border-[#1A1A1A]/15 p-8 bg-[#F5F2ED] relative group hover:border-[#1A1A1A] transition-colors">
              <span className="text-4xl font-serif italic text-[#1A1A1A]/20 absolute top-4 right-6 font-black">01</span>
              <Compass className="w-6 h-6 mb-6 text-[#1A1A1A]" />
              <h3 className="font-serif text-xl font-bold mb-3">Direct Trade Sourcing</h3>
              <p className="font-sans text-xs text-[#1A1A1A]/70 leading-relaxed">
                We partner directly with high-altitude micro-lots across Colombia, Yemen, and Kenya, ensuring ethical harvest practices and exceptional terroir transparency.
              </p>
            </div>

            <div className="border border-[#1A1A1A]/15 p-8 bg-[#F5F2ED] relative group hover:border-[#1A1A1A] transition-colors">
              <span className="text-4xl font-serif italic text-[#1A1A1A]/20 absolute top-4 right-6 font-black">02</span>
              <Coffee className="w-6 h-6 mb-6 text-[#1A1A1A]" />
              <h3 className="font-serif text-xl font-bold mb-3">Small-Batch Drum Roasting</h3>
              <p className="font-sans text-xs text-[#1A1A1A]/70 leading-relaxed">
                Roasted daily in Faisalabad on our vintage industrial drum. We calibrate heat curves to highlight delicate florals and rich caramel sweetness without bitterness.
              </p>
            </div>

            <div className="border border-[#1A1A1A]/15 p-8 bg-[#F5F2ED] relative group hover:border-[#1A1A1A] transition-colors">
              <span className="text-4xl font-serif italic text-[#1A1A1A]/20 absolute top-4 right-6 font-black">03</span>
              <Sparkles className="w-6 h-6 mb-6 text-[#1A1A1A]" />
              <h3 className="font-serif text-xl font-bold mb-3">Artisanal Patisserie</h3>
              <p className="font-sans text-xs text-[#1A1A1A]/70 leading-relaxed">
                From crispy Speculoos Belgian Waffles to classic Tiramisu cups, every dessert is baked from scratch daily to complement our signature dark espresso notes.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* Curated Selections Teaser */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-b border-[#1A1A1A]/10">
        
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 pb-6 border-b border-[#1A1A1A]/20">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#1A1A1A]/50 block mb-2">
              Curated Index
            </span>
            <h2 className="font-serif text-4xl sm:text-6xl font-black tracking-tight italic">
              Seasonal Releases
            </h2>
          </div>
          <button
            onClick={() => onNavigate('menu')}
            className="mt-6 md:mt-0 flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-[#1A1A1A] border border-[#1A1A1A] px-5 py-2.5 hover:bg-[#1A1A1A] hover:text-[#F5F2ED] transition-colors self-start md:self-auto"
          >
            <span>View Full Menu Catalogue (24 Items)</span>
            <ArrowRight className="w-3 h-3" />
          </button>
        </div>

        {/* Menu Teaser Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {MENU_TEASERS.map((teaser, idx) => (
            <div 
              key={teaser.id}
              onClick={() => onNavigate('menu')}
              className="border border-[#1A1A1A]/20 bg-[#FAF8F5] p-4 cursor-pointer group hover:border-[#1A1A1A] transition-all editorial-shadow flex flex-col justify-between"
            >
              <div>
                <div className="aspect-square border border-[#1A1A1A]/10 overflow-hidden mb-5 relative">
                  <img
                    src={teaser.image}
                    alt={teaser.title}
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500"
                  />
                  <div className="absolute bottom-2 left-2 bg-[#1A1A1A]/80 text-[#F5F2ED] text-[9px] font-mono px-2 py-0.5">
                    Sec. 0{idx + 1}
                  </div>
                </div>

                <h3 className="font-serif text-2xl font-bold italic mb-3 underline decoration-1 underline-offset-4">
                  {teaser.title}
                </h3>

                <ul className="space-y-2 mb-6 border-t border-[#1A1A1A]/10 pt-3">
                  {teaser.items.map((item, itemIdx) => (
                    <li key={itemIdx} className="flex justify-between items-baseline text-xs font-sans">
                      <span className="text-[#1A1A1A]/80 truncate pr-2">{item.name}</span>
                      <span className="font-mono text-[11px] font-semibold text-[#1A1A1A] shrink-0">{item.price}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-[#1A1A1A]/20 text-[10px] font-bold uppercase tracking-widest text-[#1A1A1A] group-hover:pl-1 transition-all">
                <span>Explore Section</span>
                <span>→</span>
              </div>
            </div>
          ))}
        </div>

      </section>

      {/* The Faisalabad Roastery Feature Callout */}
      <section className="py-24 bg-[#FAF8F5] border-b border-[#1A1A1A]/10 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-6 relative">
            <div className="border border-[#1A1A1A] p-4 bg-[#F5F2ED] editorial-shadow">
              <img
                src={ASSETS.roasteryInterior}
                alt="Faisalabad Roastery Lounge"
                className="w-full h-[400px] object-cover grayscale contrast-110"
              />
              <div className="pt-3 flex justify-between items-center text-[10px] font-mono border-t border-[#1A1A1A]/15 mt-3">
                <span>Ref: MAIN_LOUNGE_ARCH</span>
                <span>Kohinoor City Flagship</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-6">
            <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#1A1A1A]/50 block">
              Architectural Profile
            </span>
            <h2 className="font-serif text-5xl sm:text-7xl font-black italic tracking-tight leading-none">
              The Sanctuary of Light & Steam.
            </h2>
            <p className="font-sans text-sm text-[#1A1A1A]/80 leading-relaxed">
              Designed with towering window arches and natural marble bars, our flagship reserve in Kohinoor City is built for those who appreciate intentional stillness. Watch our roastmasters calibrate profiles in real-time or settle into our lounge armchairs with a pour over.
            </p>
            
            <div className="pt-4 grid grid-cols-2 gap-6 border-t border-[#1A1A1A]/20">
              <div>
                <span className="text-[9px] uppercase tracking-widest text-[#1A1A1A]/50 block mb-1">Seating Options</span>
                <span className="text-xs font-semibold">Marble Bar, Window Arches, Private Lounge</span>
              </div>
              <div>
                <span className="text-[9px] uppercase tracking-widest text-[#1A1A1A]/50 block mb-1">Roasting Schedule</span>
                <span className="text-xs font-semibold">Daily at 10:00 AM & 4:00 PM</span>
              </div>
            </div>

            <div className="pt-4 flex gap-4">
              <button
                onClick={() => onNavigate('roastery')}
                className="bg-[#1A1A1A] text-[#F5F2ED] px-6 py-3 text-[10px] uppercase tracking-widest font-bold hover:bg-[#1A1A1A]/80 transition-colors"
              >
                Inside The Roastery
              </button>
              <button
                onClick={() => onNavigate('gallery')}
                className="border border-[#1A1A1A] px-6 py-3 text-[10px] uppercase tracking-widest font-bold hover:bg-[#1A1A1A] hover:text-[#F5F2ED] transition-colors"
              >
                Visual Gallery
              </button>
            </div>
          </div>

        </div>
      </section>

      {/* Editorial Quote Accents */}
      <section className="py-20 max-w-5xl mx-auto px-4 text-center">
        <div className="h-px w-24 bg-[#1A1A1A] mx-auto mb-10" />
        <blockquote className="font-serif text-3xl sm:text-5xl italic font-normal tracking-tight leading-snug max-w-4xl mx-auto mb-8">
          "Coffee is the architecture of shadow and warmth — an invitation to pause amidst the velocity of modern life."
        </blockquote>
        <cite className="font-sans text-[10px] uppercase tracking-[0.3em] font-bold text-[#1A1A1A]/60 not-italic">
          — Roastmaster Muneeb, Founder
        </cite>
        <div className="h-px w-24 bg-[#1A1A1A] mx-auto mt-10" />
      </section>

    </div>
  );
};
