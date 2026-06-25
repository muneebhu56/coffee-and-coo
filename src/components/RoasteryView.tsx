import React from 'react';
import { ASSETS } from '../data/coffeeData';
import { Flame, Compass, Scale, ThermometerSnowflake, CheckCircle2 } from 'lucide-react';

export const RoasteryView: React.FC = () => {
  const origins = [
    { name: 'Huila Supremo Colombia', altitude: '1,750m', process: 'Washed Ferment', notes: 'Red apple, panela sweetness, vibrant citric acidity.' },
    { name: 'Haraz Red Yemen', altitude: '2,100m', process: 'Natural Sun-Dried', notes: 'Wild strawberry, dark chocolate, baking spices.' },
    { name: 'Sidama Ardi Ethiopia', altitude: '1,950m', process: 'Anaerobic Natural', notes: 'Jasmine florals, ripe peach, silky tea-like body.' }
  ];

  return (
    <div className="bg-[#F5F2ED] text-[#1A1A1A] py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto min-h-screen">
      
      {/* Editorial Header */}
      <div className="flex justify-between items-end border-b border-[#1A1A1A] pb-6 mb-12">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#1A1A1A]/50 block mb-1">
            Archive / Section 04
          </span>
          <h1 className="font-serif text-5xl sm:text-7xl font-black italic tracking-tighter">
            Faisalabad Roasters.
          </h1>
        </div>
        <div className="hidden sm:block text-right font-mono text-xs opacity-60">
          Small-Batch Cast Iron — Drum Roastery
        </div>
      </div>

      {/* Hero Roastery Statement Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-20 items-center">
        
        <div className="lg:col-span-6 relative">
          <div className="border border-[#1A1A1A] p-4 bg-[#FAF8F5] editorial-shadow">
            <div className="aspect-16/10 overflow-hidden border border-[#1A1A1A]/10 relative">
              <img
                src={ASSETS.vintageRoasterBeans}
                alt="Vintage Cast Iron Roaster"
                className="w-full h-full object-cover grayscale contrast-120"
              />
              <div className="absolute top-3 left-3 bg-[#1A1A1A] text-[#F5F2ED] text-[9px] uppercase px-2 py-1 font-mono">
                Drum_Ref: CAST_IRON_PRO_12
              </div>
            </div>
            <div className="pt-3 font-mono text-[10px] flex justify-between opacity-70 border-t border-[#1A1A1A]/10 mt-3">
              <span>Batch Capacity: 12.5 kg</span>
              <span>LPG Conductive Heat</span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6 space-y-6">
          <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#1A1A1A]/50 block">
            The Philosophy
          </span>
          <h2 className="font-serif text-4xl sm:text-5xl font-black italic tracking-tight leading-tight">
            The Alchemy of Heat & Terroir.
          </h2>
          <p className="font-sans text-sm text-[#1A1A1A]/80 leading-relaxed">
            Located in our Kohinoor City flagship reserve, our roasting facility operates on open view to guests. We believe transparency is the foundation of specialty coffee. Unlike industrial automated facilities, our roastmasters manually modulate airflow and fuel pressure across every single batch.
          </p>
          <p className="font-sans text-sm text-[#1A1A1A]/80 leading-relaxed">
            By meticulously tracking the bean's internal moisture evaporation (first crack) and sugar caramelization stages, we craft espresso blends with immense body and filter coffees with crystal-clear fruit clarity.
          </p>

          <div className="pt-2 flex items-center gap-6 font-mono text-xs border-t border-[#1A1A1A]/20">
            <div className="flex items-center gap-2">
              <Flame className="w-4 h-4 text-[#1A1A1A]" />
              <span>Roast Logging: Artisan v2.8</span>
            </div>
            <div className="flex items-center gap-2">
              <ThermometerSnowflake className="w-4 h-4 text-[#1A1A1A]" />
              <span>Quench Temp: Ambient Air</span>
            </div>
          </div>
        </div>

      </div>

      {/* The 4 Stages of Artisanal Roasting */}
      <section className="mb-24 border-t border-[#1A1A1A]/20 pt-16">
        <div className="mb-12">
          <span className="text-[10px] font-bold uppercase tracking-widest text-[#1A1A1A]/50">Methodology</span>
          <h3 className="font-serif text-4xl font-black italic mt-1">Thermal Progression</h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { step: '01', title: 'Drying Phase', desc: 'Raw green seeds absorb conductive heat until internal moisture hits boiling point. Grass aromas turn to warm hay.' },
            { step: '02', title: 'Maillard Reaction', desc: 'Amino acids and reducing sugars react. The bean shifts from yellow to light cinnamon brown. Aromatic complexity explodes.' },
            { step: '03', title: 'First Crack', desc: 'Internal steam and CO₂ pressure break the seed cell structure with an audible crack. Acidity and terroir develop.' },
            { step: '04', title: 'Development Window', desc: 'The final 90 seconds. We balance sugar caramelization against delicate floral acids before dropping beans into the cooling tray.' }
          ].map((stage, idx) => (
            <div key={idx} className="border border-[#1A1A1A]/20 bg-[#FAF8F5] p-6 relative group hover:border-[#1A1A1A] transition-colors editorial-shadow flex flex-col justify-between">
              <div>
                <span className="text-4xl font-serif font-black italic text-[#1A1A1A]/25 mb-4 block">{stage.step}</span>
                <h4 className="font-serif text-xl font-bold mb-3">{stage.title}</h4>
                <p className="font-sans text-xs text-[#1A1A1A]/70 leading-relaxed mb-6">{stage.desc}</p>
              </div>
              <div className="h-0.5 w-full bg-[#1A1A1A]/10 group-hover:bg-[#1A1A1A] transition-colors" />
            </div>
          ))}
        </div>
      </section>

      {/* Current Single Origin Reserves */}
      <section className="border-t border-[#1A1A1A]/20 pt-16 pb-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#1A1A1A]/50 block mb-1">
              Micro-Lot Inventory
            </span>
            <h3 className="font-serif text-4xl sm:text-5xl font-black italic tracking-tight">
              Single-Origin Offerings
            </h3>
          </div>
          <span className="font-mono text-xs text-[#1A1A1A]/60 mt-2 md:mt-0">Available for retail bean purchase in 250g bags.</span>
        </div>

        <div className="space-y-6">
          {origins.map((origin, idx) => (
            <div key={idx} className="border border-[#1A1A1A] bg-[#FAF8F5] p-6 sm:p-8 editorial-shadow grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
              <div className="md:col-span-1 font-serif text-3xl font-black italic opacity-30">
                0{idx + 1}
              </div>
              <div className="md:col-span-4">
                <span className="text-[9px] uppercase font-mono tracking-widest opacity-50 block">Terroir</span>
                <h4 className="font-serif text-2xl font-bold">{origin.name}</h4>
              </div>
              <div className="md:col-span-3">
                <span className="text-[9px] uppercase font-mono tracking-widest opacity-50 block">Elevation & Process</span>
                <span className="font-mono text-xs font-semibold">{origin.altitude} — {origin.process}</span>
              </div>
              <div className="md:col-span-4 border-t md:border-t-0 md:border-l border-[#1A1A1A]/15 pt-3 md:pt-0 md:pl-6">
                <span className="text-[9px] uppercase font-mono tracking-widest opacity-50 block">Tasting Notes</span>
                <p className="font-sans text-xs font-medium text-[#1A1A1A]/80 italic">"{origin.notes}"</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Editorial Footer Section Divider */}
      <div className="border-t border-[#1A1A1A] mt-20 pt-6 flex justify-between items-center text-[10px] font-mono uppercase tracking-widest opacity-50">
        <span>Roastery Status: Live Calibrations Daily</span>
        <span>Next: Visual Gallery & Instant Table Reservations</span>
      </div>

    </div>
  );
};
