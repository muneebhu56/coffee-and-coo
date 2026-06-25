import React from 'react';
import { ASSETS } from '../data/coffeeData';
import { Award, ShieldCheck, HeartHandshake, History, Flame } from 'lucide-react';

export const HeritageView: React.FC = () => {
  return (
    <div className="bg-[#F5F2ED] text-[#1A1A1A] py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto min-h-screen">
      
      {/* Editorial Navigation Subheader */}
      <div className="flex justify-between items-end border-b border-[#1A1A1A] pb-6 mb-12">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#1A1A1A]/50 block mb-1">
            Archive / Section 02
          </span>
          <h1 className="font-serif text-5xl sm:text-7xl font-black italic tracking-tighter">
            Our Story & Heritage.
          </h1>
        </div>
        <div className="hidden sm:block text-right font-mono text-xs opacity-60">
          Est. Faisalabad — 2018
        </div>
      </div>

      {/* Hero Narrative Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-20 items-center">
        
        <div className="lg:col-span-7 space-y-6 text-sm leading-relaxed text-[#1A1A1A]/80">
          <h2 className="font-serif text-3xl sm:text-4xl font-bold italic text-[#1A1A1A] leading-tight underline decoration-1 underline-offset-8 mb-4">
            A Legacy of Liquid Gold in Faisalabad
          </h2>
          <p className="font-sans first-letter:text-6xl first-letter:font-serif first-letter:italic first-letter:font-black first-letter:mr-3 first-letter:float-left">
            What began as a quiet obsession with high-altitude arabica in a small basement roastery has evolved into Faisalabad’s premier specialty coffee institution. We recognized that the bustling industrial heart of Pakistan deserved more than commodity dark roasts—it deserved a sanctuary where the nuanced craftsmanship of coffee could be celebrated as an art form.
          </p>
          <p className="font-sans">
            Every cup we pour is a testament to direct trade sourcing. We bypass commercial auction lots to negotiate directly with multi-generational farmers in Huila Colombia, Yirgacheffe Ethiopia, and Haraz Yemen. This ensures fair compensation for harvesters and uncompromising bean density for our espresso profiles.
          </p>
          
          <div className="border-l-2 border-[#1A1A1A] pl-6 py-2 my-6 font-serif text-lg italic text-[#1A1A1A]">
            "Our philosophy is simple: honor the terroir of the bean, roast with mathematical precision, and serve with effortless hospitality."
          </div>
        </div>

        <div className="lg:col-span-5 relative">
          <div className="border border-[#1A1A1A] p-4 bg-[#FAF8F5] editorial-shadow transform -rotate-1">
            <div className="aspect-4/5 overflow-hidden border border-[#1A1A1A]/10 relative">
              <img
                src={ASSETS.baristaPourClose}
                alt="Artisan Barista Pouring V60"
                className="w-full h-full object-cover grayscale contrast-120"
              />
              <div className="absolute top-2 right-2 bg-[#1A1A1A] text-[#F5F2ED] text-[9px] uppercase px-2 py-0.5 font-mono">
                Archive_Img #409
              </div>
            </div>
            <div className="pt-3 font-mono text-[10px] flex justify-between opacity-70">
              <span>Calibrating Water Temp: 93°C</span>
              <span>V60 Extraction</span>
            </div>
          </div>
        </div>

      </div>

      {/* Passion for the Perfect Roast */}
      <section className="border-t border-[#1A1A1A]/20 pt-16 mb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          
          <div className="order-2 md:order-1 border border-[#1A1A1A] p-4 bg-[#FAF8F5] editorial-shadow">
            <img
              src={ASSETS.vintageRoasterBeans}
              alt="Vintage Drum Roaster"
              className="w-full h-80 object-cover grayscale contrast-115"
            />
            <div className="pt-3 font-sans text-xs text-center italic border-t border-[#1A1A1A]/10 mt-3">
              Fig. 02 — Our restored 1984 industrial cast-iron drum roaster in action.
            </div>
          </div>

          <div className="order-1 md:order-2 space-y-6">
            <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#1A1A1A]/50 block">
              The Technique
            </span>
            <h3 className="font-serif text-3xl sm:text-5xl font-black italic tracking-tight">
              Passion for the Perfect Roast.
            </h3>
            <p className="font-sans text-sm text-[#1A1A1A]/80 leading-relaxed">
              Commercial coffee roasting relies on automated high-heat flash roasting that chars the bean's cellulose. At Coffee & Co., we practice slow drum roasting. By controlling conductive and convective heat transfer over 12 to 14 minute cycles, we allow caramelization reactions (Maillard) to unfold gradually.
            </p>
            <div className="grid grid-cols-2 gap-6 pt-4 border-t border-[#1A1A1A]/15">
              <div>
                <Flame className="w-5 h-5 mb-2 text-[#1A1A1A]" />
                <h4 className="font-serif font-bold text-sm">Thermal Profiling</h4>
                <p className="text-xs text-[#1A1A1A]/70 mt-1">Real-time thermocouple data tracking rate of rise (RoR).</p>
              </div>
              <div>
                <History className="w-5 h-5 mb-2 text-[#1A1A1A]" />
                <h4 className="font-serif font-bold text-sm">Degassing Window</h4>
                <p className="text-xs text-[#1A1A1A]/70 mt-1">Rested strictly 7–10 days post-roast for peak CO₂ balance.</p>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Editorial Bento: Mission, Vision, Values */}
      <section className="border-t border-[#1A1A1A]/20 pt-16 pb-12">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-[10px] font-bold uppercase tracking-widest text-[#1A1A1A]/50">Manifesto</span>
          <h2 className="font-serif text-4xl sm:text-5xl font-black italic mt-2">Core Foundations</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Mission */}
          <div className="border border-[#1A1A1A] bg-[#FAF8F5] p-8 editorial-shadow flex flex-col justify-between relative overflow-hidden">
            <div className="absolute -right-4 -bottom-4 text-8xl font-serif font-black italic opacity-5 select-none">M</div>
            <div>
              <Award className="w-6 h-6 mb-6 text-[#1A1A1A]" />
              <span className="text-[10px] font-bold uppercase tracking-widest text-[#1A1A1A]/50 block mb-2">01. Purpose</span>
              <h3 className="font-serif text-2xl font-bold italic mb-4">Our Mission</h3>
              <p className="font-sans text-xs text-[#1A1A1A]/80 leading-relaxed">
                To elevate the daily coffee ritual in Pakistan by delivering world-class single-origin coffees, transparently sourced and extracted with meticulous precision, while cultivating a warm community space for creatives and professionals.
              </p>
            </div>
            <div className="pt-6 mt-6 border-t border-[#1A1A1A]/15 font-mono text-[10px] uppercase font-bold">
              Uncompromising Quality
            </div>
          </div>

          {/* Vision */}
          <div className="border border-[#1A1A1A] bg-[#FAF8F5] p-8 editorial-shadow flex flex-col justify-between relative overflow-hidden">
            <div className="absolute -right-4 -bottom-4 text-8xl font-serif font-black italic opacity-5 select-none">V</div>
            <div>
              <ShieldCheck className="w-6 h-6 mb-6 text-[#1A1A1A]" />
              <span className="text-[10px] font-bold uppercase tracking-widest text-[#1A1A1A]/50 block mb-2">02. Future</span>
              <h3 className="font-serif text-2xl font-bold italic mb-4">Our Vision</h3>
              <p className="font-sans text-xs text-[#1A1A1A]/80 leading-relaxed">
                To establish Faisalabad as a benchmark city on the global specialty coffee map, pioneering sustainable direct-trade partnerships and educating the next generation of Pakistani roastmasters and competitive baristas.
              </p>
            </div>
            <div className="pt-6 mt-6 border-t border-[#1A1A1A]/15 font-mono text-[10px] uppercase font-bold">
              Global Standards
            </div>
          </div>

          {/* Values */}
          <div className="border border-[#1A1A1A] bg-[#FAF8F5] p-8 editorial-shadow flex flex-col justify-between relative overflow-hidden">
            <div className="absolute -right-4 -bottom-4 text-8xl font-serif font-black italic opacity-5 select-none">C</div>
            <div>
              <HeartHandshake className="w-6 h-6 mb-6 text-[#1A1A1A]" />
              <span className="text-[10px] font-bold uppercase tracking-widest text-[#1A1A1A]/50 block mb-2">03. Ethos</span>
              <h3 className="font-serif text-2xl font-bold italic mb-4">Our Values</h3>
              <p className="font-sans text-xs text-[#1A1A1A]/80 leading-relaxed">
                Radical transparency from farm to cup, relentless curiosity in flavor experimentation, architectural beauty in our physical spaces, and genuine human connection with every guest who steps through our arched wooden doors.
              </p>
            </div>
            <div className="pt-6 mt-6 border-t border-[#1A1A1A]/15 font-mono text-[10px] uppercase font-bold">
              Radical Hospitality
            </div>
          </div>

        </div>
      </section>

      {/* Editorial Footer Section Divider */}
      <div className="border-t border-[#1A1A1A] mt-12 pt-6 flex justify-between items-center text-[10px] font-mono uppercase tracking-widest opacity-50">
        <span>End of Section 02</span>
        <span>Next: Artisanal Menu Catalogue</span>
      </div>

    </div>
  );
};
