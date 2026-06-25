import React, { useState } from 'react';
import { ScreenId } from '../types';
import { ASSETS, LOCATIONS } from '../data/coffeeData';
import { Instagram, Facebook, MapPin, Clock, Phone, ArrowRight, Check } from 'lucide-react';

interface FooterProps {
  onNavigate: (screen: ScreenId) => void;
  onOpenReserve: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onOpenReserve }) => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail('');
    }
  };

  return (
    <footer className="bg-[#F5F2ED] text-[#1A1A1A] pt-16 pb-12 border-t border-[#1A1A1A]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 pb-16 border-b border-[#1A1A1A]/10">
          
          {/* Col 1: Brand */}
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <img src={ASSETS.logo} alt="Logo" className="w-10 h-10 border border-[#1A1A1A] grayscale contrast-125" />
              <span className="font-display text-xl tracking-tighter text-[#1A1A1A] font-black italic">
                COFFEE & CO.
              </span>
            </div>
            <p className="font-sans text-xs leading-relaxed text-[#1A1A1A]/80">
              Sanctuary of structural minimalism where artisanal roasting heritage meets contemporary lifestyle. Brewed daily with precision.
            </p>
            <div className="flex items-center gap-4 text-[#1A1A1A]">
              <a href="#instagram" aria-label="Instagram" className="p-2 border border-[#1A1A1A]/20 hover:border-[#1A1A1A] hover:bg-[#1A1A1A] hover:text-[#F5F2ED] transition-colors">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#facebook" aria-label="Facebook" className="p-2 border border-[#1A1A1A]/20 hover:border-[#1A1A1A] hover:bg-[#1A1A1A] hover:text-[#F5F2ED] transition-colors">
                <Facebook className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Col 2: Explore */}
          <div className="space-y-4">
            <h4 className="font-sans text-[10px] uppercase tracking-widest text-[#1A1A1A] font-bold opacity-60">
              Index / Explore
            </h4>
            <ul className="space-y-2.5 font-sans text-xs">
              <li>
                <button onClick={() => { onNavigate('home'); window.scrollTo(0,0); }} className="hover:underline underline-offset-4 transition-colors">
                  01. Home Rituals
                </button>
              </li>
              <li>
                <button onClick={() => { onNavigate('heritage'); window.scrollTo(0,0); }} className="hover:underline underline-offset-4 transition-colors">
                  02. Our Story & Heritage
                </button>
              </li>
              <li>
                <button onClick={() => { onNavigate('menu'); window.scrollTo(0,0); }} className="hover:underline underline-offset-4 transition-colors">
                  03. Artisanal Menu
                </button>
              </li>
              <li>
                <button onClick={() => { onNavigate('roastery'); window.scrollTo(0,0); }} className="hover:underline underline-offset-4 transition-colors">
                  04. The Faisalabad Roastery
                </button>
              </li>
              <li>
                <button onClick={() => { onNavigate('gallery'); window.scrollTo(0,0); }} className="hover:underline underline-offset-4 transition-colors">
                  05. Space & Reserve
                </button>
              </li>
              <li>
                <button onClick={onOpenReserve} className="text-[#1A1A1A] font-bold hover:pl-1 transition-all pt-1 block uppercase text-[10px] tracking-widest">
                  → Book Table Experience
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Flagship Hours */}
          <div className="space-y-4">
            <h4 className="font-sans text-[10px] uppercase tracking-widest text-[#1A1A1A] font-bold opacity-60">
              Currently Showing
            </h4>
            <div className="space-y-3 font-sans text-xs text-[#1A1A1A]/80">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#1A1A1A] shrink-0 mt-0.5" />
                <span>{LOCATIONS[0].address}</span>
              </div>
              <div className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-[#1A1A1A] shrink-0 mt-0.5" />
                <span>{LOCATIONS[0].hours}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#1A1A1A] shrink-0" />
                <span>{LOCATIONS[0].phone}</span>
              </div>
            </div>
          </div>

          {/* Col 4: Newsletter */}
          <div className="space-y-4">
            <h4 className="font-sans text-[10px] uppercase tracking-widest text-[#1A1A1A] font-bold opacity-60">
              The Daily Pour Archive
            </h4>
            <p className="font-sans text-xs text-[#1A1A1A]/80 leading-relaxed">
              Subscribe to receive curated releases on rotating single-origins, shadow roast profiles, and private tasting invites.
            </p>
            {subscribed ? (
              <div className="flex items-center gap-2 bg-[#1A1A1A]/5 border border-[#1A1A1A]/20 px-4 py-3 text-[#1A1A1A] text-xs font-semibold">
                <Check className="w-4 h-4" />
                <span>Entered into the archive.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="space-y-2.5">
                <div className="relative">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter email address"
                    required
                    className="w-full bg-transparent border border-[#1A1A1A]/20 px-4 py-2.5 text-xs text-[#1A1A1A] placeholder:text-[#1A1A1A]/40 focus:outline-hidden focus:border-[#1A1A1A]"
                  />
                  <button
                    type="submit"
                    className="absolute right-1.5 top-1.5 bg-[#1A1A1A] hover:bg-[#1A1A1A]/80 text-[#F5F2ED] px-3 py-1 text-[10px] uppercase tracking-widest font-bold transition-colors flex items-center gap-1"
                  >
                    <span>Join</span>
                  </button>
                </div>
              </form>
            )}
          </div>

        </div>

        {/* Editorial Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-baseline justify-between font-sans gap-6">
          <div className="flex items-baseline gap-3">
            <span className="text-4xl font-black font-serif italic text-[#1A1A1A]">04</span>
            <span className="text-[10px] font-bold uppercase tracking-widest text-[#1A1A1A]/40">/ Artisanal Roasters Vol. IV</span>
          </div>

          <div className="flex items-center gap-6 text-[10px] uppercase tracking-widest font-semibold text-[#1A1A1A]/70">
            <a href="#privacy" className="hover:text-[#1A1A1A] transition-colors">Privacy Policy</a>
            <a href="#terms" className="hover:text-[#1A1A1A] transition-colors">Terms</a>
            <a href="#sustainability" className="hover:text-[#1A1A1A] transition-colors">Sourcing</a>
            <span>© {new Date().getFullYear()} Coffee & Co.</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
