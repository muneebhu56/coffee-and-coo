import React, { useState } from 'react';
import { GALLERY_ITEMS, LOCATIONS } from '../data/coffeeData';
import { Instagram, MapPin, Clock, Phone, ArrowUpRight, Calendar } from 'lucide-react';

interface GalleryViewProps {
  onOpenReserve: () => void;
}

export const GalleryView: React.FC<GalleryViewProps> = ({ onOpenReserve }) => {
  const [filter, setFilter] = useState<string>('All');

  const categories = ['All', 'The Craft', 'The Space', 'The Cuisine', 'The Community'];

  const filteredItems = filter === 'All'
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter(item => item.category === filter);

  return (
    <div className="bg-[#F5F2ED] text-[#1A1A1A] py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto min-h-screen">
      
      {/* Editorial Header */}
      <div className="border-b border-[#1A1A1A] pb-8 mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#1A1A1A]/50 block mb-1">
            Archive / Section 05
          </span>
          <h1 className="font-serif text-5xl sm:text-7xl font-black italic tracking-tighter">
            Visual Gallery & Reserve.
          </h1>
        </div>
        <button
          onClick={onOpenReserve}
          className="flex items-center gap-2 bg-[#1A1A1A] text-[#F5F2ED] px-6 py-3.5 text-[10px] uppercase tracking-widest font-bold hover:bg-[#1A1A1A]/80 transition-all editorial-shadow self-start md:self-auto"
        >
          <Calendar className="w-3.5 h-3.5" />
          <span>Book Table Experience</span>
        </button>
      </div>

      {/* Filter Index */}
      <div className="flex flex-wrap items-center gap-2 sm:gap-4 mb-12 border-b border-[#1A1A1A]/10 pb-6">
        <span className="text-[10px] font-mono uppercase tracking-widest text-[#1A1A1A]/40 mr-2">Curated Category:</span>
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`px-4 py-1.5 text-[10px] uppercase tracking-widest font-bold transition-all border ${
              filter === cat
                ? 'bg-[#1A1A1A] text-[#F5F2ED] border-[#1A1A1A]'
                : 'bg-transparent text-[#1A1A1A] border-[#1A1A1A]/20 hover:border-[#1A1A1A]'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Editorial Masonry Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-24">
        {filteredItems.map((item, idx) => (
          <div
            key={item.id}
            className="border border-[#1A1A1A] bg-[#FAF8F5] p-3 editorial-shadow flex flex-col justify-between group"
          >
            <div>
              <div className="overflow-hidden aspect-4/3 relative mb-4 border border-[#1A1A1A]/10">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover grayscale contrast-110 group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute top-2 right-2 bg-[#1A1A1A]/90 text-[#F5F2ED] text-[9px] uppercase tracking-widest px-2 py-0.5 font-mono">
                  Img_Ref: 40{idx + 1}-A
                </div>
              </div>

              <div className="flex justify-between items-baseline mb-2">
                <span className="text-[9px] uppercase font-mono tracking-widest text-[#1A1A1A]/50">{item.category}</span>
                <span className="font-serif italic font-bold text-xs">Fig. 0{idx + 1}</span>
              </div>

              <h3 className="font-serif text-xl font-bold tracking-tight mb-2 underline decoration-1 underline-offset-4">
                {item.title}
              </h3>

              <p className="font-sans text-xs text-[#1A1A1A]/70 leading-relaxed mb-4">
                {item.caption}
              </p>
            </div>

            <div className="pt-3 border-t border-[#1A1A1A]/15 text-[10px] font-mono uppercase tracking-widest flex justify-between items-center opacity-60">
              <span>Faisalabad Roasters Archive</span>
              <span>2024</span>
            </div>
          </div>
        ))}
      </div>

      {/* Flagship Locations Guide */}
      <section className="mb-24 border-t border-[#1A1A1A]/20 pt-16">
        <div className="mb-12">
          <span className="text-[10px] font-bold uppercase tracking-widest text-[#1A1A1A]/50">Physical Sanctuaries</span>
          <h2 className="font-serif text-4xl font-black italic mt-1">Visit Our Lounges</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {LOCATIONS.map((loc, idx) => (
            <div key={loc.id} className="border border-[#1A1A1A] bg-[#FAF8F5] p-8 editorial-shadow grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
              <div className="sm:col-span-5 aspect-square border border-[#1A1A1A]/10 overflow-hidden relative">
                <img src={loc.image} alt={loc.name} className="w-full h-full object-cover grayscale" />
                <span className="absolute bottom-2 left-2 bg-[#1A1A1A] text-[#F5F2ED] font-mono text-[9px] px-2 py-0.5">Loc. 0{idx + 1}</span>
              </div>
              <div className="sm:col-span-7 space-y-3 font-sans text-xs">
                <h3 className="font-serif text-2xl font-bold italic mb-2">{loc.name}</h3>
                <div className="flex items-start gap-2 text-[#1A1A1A]/80">
                  <MapPin className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{loc.address}</span>
                </div>
                <div className="flex items-start gap-2 text-[#1A1A1A]/80">
                  <Clock className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{loc.hours}</span>
                </div>
                <div className="flex items-center gap-2 text-[#1A1A1A]/80">
                  <Phone className="w-4 h-4 shrink-0" />
                  <span>{loc.phone}</span>
                </div>
                <button
                  onClick={onOpenReserve}
                  className="mt-3 inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest bg-[#1A1A1A] text-[#F5F2ED] px-4 py-2 hover:bg-[#1A1A1A]/80 transition-colors"
                >
                  <span>Reserve Table Here</span>
                  <ArrowUpRight className="w-3 h-3" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Instagram Community Callout */}
      <section className="border border-[#1A1A1A] bg-[#1A1A1A] text-[#F5F2ED] p-12 editorial-shadow text-center relative overflow-hidden">
        <div className="max-w-2xl mx-auto space-y-6 relative z-10">
          <div className="inline-flex items-center gap-2 border border-[#F5F2ED]/30 px-3 py-1 rounded-full text-[10px] uppercase tracking-widest">
            <Instagram className="w-3.5 h-3.5" />
            <span>@coffeeco.fsd</span>
          </div>
          <h3 className="font-serif text-4xl sm:text-6xl font-black italic tracking-tight">
            17K+ Coffee Lovers
          </h3>
          <p className="font-sans text-xs text-[#F5F2ED]/80 leading-relaxed">
            Tag your morning ritual or Roastery pour with #CoffeeCoFSD for a chance to be featured in our permanent physical gallery print index.
          </p>
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#F5F2ED] text-[#1A1A1A] px-6 py-3 text-[10px] uppercase tracking-widest font-bold hover:bg-[#F5F2ED]/90 transition-colors"
          >
            <span>Follow Our Chronicle</span>
            <ArrowUpRight className="w-3 h-3" />
          </a>
        </div>
      </section>

    </div>
  );
};
