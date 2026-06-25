import React, { useState } from 'react';
import { ReservationFormData } from '../types';
import { X, Calendar, Clock, Users, MapPin, CheckCircle2 } from 'lucide-react';

interface ReserveModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ReserveModal: React.FC<ReserveModalProps> = ({ isOpen, onClose }) => {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState<ReservationFormData>({
    date: new Date().toISOString().split('T')[0],
    time: '19:00',
    guests: 2,
    seating: 'Marble Bar',
    specialRequests: '',
    fullName: '',
    phone: ''
  });

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleReset = () => {
    setSubmitted(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1A1A1A]/80 backdrop-blur-xs animate-fade-in">
      <div className="relative w-full max-w-xl bg-[#F5F2ED] text-[#1A1A1A] border-2 border-[#1A1A1A] p-8 sm:p-12 editorial-shadow max-h-[90vh] overflow-y-auto">
        
        {/* Close Action */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 p-2 border border-[#1A1A1A]/20 hover:border-[#1A1A1A] hover:bg-[#1A1A1A] hover:text-[#F5F2ED] transition-colors"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {submitted ? (
          <div className="text-center py-12 space-y-6">
            <div className="w-16 h-16 bg-[#1A1A1A] text-[#F5F2ED] rounded-full flex items-center justify-center mx-auto editorial-shadow">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            
            <span className="text-[10px] font-mono uppercase tracking-[0.3em] opacity-60 block">
              Booking Confirmed — Ref #FSD-{Math.floor(1000 + Math.random() * 9000)}
            </span>
            
            <h3 className="font-serif text-3xl sm:text-4xl font-black italic">
              Table Reserved.
            </h3>

            <div className="border border-[#1A1A1A]/20 p-6 bg-[#FAF8F5] text-left font-sans text-xs space-y-2 max-w-sm mx-auto">
              <div className="flex justify-between">
                <span className="opacity-60">Guest Name:</span>
                <span className="font-bold">{formData.fullName || 'Valued Guest'}</span>
              </div>
              <div className="flex justify-between">
                <span className="opacity-60">Schedule:</span>
                <span className="font-bold">{formData.date} at {formData.time}</span>
              </div>
              <div className="flex justify-between">
                <span className="opacity-60">Party Size:</span>
                <span className="font-bold">{formData.guests} Guests ({formData.seating})</span>
              </div>
              <div className="flex justify-between border-t border-[#1A1A1A]/10 pt-2 mt-2">
                <span className="opacity-60">Location:</span>
                <span className="font-mono text-[11px] font-bold">Faisalabad Flagship</span>
              </div>
            </div>

            <p className="text-xs text-[#1A1A1A]/70">
              A preliminary confirmation SMS has been dispatched to your contact number. Please arrive 5 minutes prior to seating.
            </p>

            <button
              onClick={handleReset}
              className="bg-[#1A1A1A] text-[#F5F2ED] px-8 py-3.5 text-[10px] uppercase tracking-widest font-bold hover:bg-[#1A1A1A]/80 transition-colors w-full sm:w-auto"
            >
              Return To Catalogue
            </button>
          </div>
        ) : (
          <div>
            <div className="mb-8 border-b border-[#1A1A1A] pb-6">
              <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#1A1A1A]/50 block mb-1">
                Hospitality Desk / Form 01
              </span>
              <h2 className="font-serif text-4xl sm:text-5xl font-black italic tracking-tight">
                Table Reservation.
              </h2>
              <p className="font-sans text-xs text-[#1A1A1A]/70 mt-2">
                Secure your table or bar experience at our Kohinoor City Roastery Reserve.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6 font-sans text-xs">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-[10px] uppercase tracking-widest font-bold mb-2">Full Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="Muneeb Ali"
                    value={formData.fullName}
                    onChange={e => setFormData({...formData, fullName: e.target.value})}
                    className="w-full bg-[#FAF8F5] border border-[#1A1A1A]/30 p-3 text-xs focus:border-[#1A1A1A] focus:outline-hidden"
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase tracking-widest font-bold mb-2">Phone Number *</label>
                  <input
                    type="tel"
                    required
                    placeholder="+92 300 1234567"
                    value={formData.phone}
                    onChange={e => setFormData({...formData, phone: e.target.value})}
                    className="w-full bg-[#FAF8F5] border border-[#1A1A1A]/30 p-3 text-xs focus:border-[#1A1A1A] focus:outline-hidden"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                <div>
                  <label className="block text-[10px] uppercase tracking-widest font-bold mb-2 flex items-center gap-1">
                    <Calendar className="w-3 h-3" /> Date *
                  </label>
                  <input
                    type="date"
                    required
                    value={formData.date}
                    onChange={e => setFormData({...formData, date: e.target.value})}
                    className="w-full bg-[#FAF8F5] border border-[#1A1A1A]/30 p-3 text-xs focus:border-[#1A1A1A] focus:outline-hidden"
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase tracking-widest font-bold mb-2 flex items-center gap-1">
                    <Clock className="w-3 h-3" /> Time *
                  </label>
                  <select
                    value={formData.time}
                    onChange={e => setFormData({...formData, time: e.target.value})}
                    className="w-full bg-[#FAF8F5] border border-[#1A1A1A]/30 p-3 text-xs focus:border-[#1A1A1A] focus:outline-hidden"
                  >
                    {['08:30', '10:00', '11:30', '13:00', '15:00', '17:00', '19:00', '20:30', '22:00'].map(t => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] uppercase tracking-widest font-bold mb-2 flex items-center gap-1">
                    <Users className="w-3 h-3" /> Guests
                  </label>
                  <select
                    value={formData.guests}
                    onChange={e => setFormData({...formData, guests: Number(e.target.value)})}
                    className="w-full bg-[#FAF8F5] border border-[#1A1A1A]/30 p-3 text-xs focus:border-[#1A1A1A] focus:outline-hidden"
                  >
                    {[1, 2, 3, 4, 5, 6, 8, 10].map(n => (
                      <option key={n} value={n}>{n} {n === 1 ? 'Person' : 'People'}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[10px] uppercase tracking-widest font-bold mb-2 flex items-center gap-1">
                  <MapPin className="w-3 h-3" /> Seating Preference
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {(['Marble Bar', 'Lounge Armchairs', 'Window Arch', 'Roastery View'] as const).map(seat => (
                    <button
                      type="button"
                      key={seat}
                      onClick={() => setFormData({...formData, seating: seat})}
                      className={`p-2.5 text-[10px] font-bold uppercase tracking-wider border transition-all ${
                        formData.seating === seat
                          ? 'bg-[#1A1A1A] text-[#F5F2ED] border-[#1A1A1A]'
                          : 'bg-[#FAF8F5] text-[#1A1A1A] border-[#1A1A1A]/20 hover:border-[#1A1A1A]'
                      }`}
                    >
                      {seat}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-[10px] uppercase tracking-widest font-bold mb-2">Special Notes or Dietary Preferences</label>
                <textarea
                  rows={2}
                  placeholder="Anniversary celebration, oat milk preference, quiet booth..."
                  value={formData.specialRequests}
                  onChange={e => setFormData({...formData, specialRequests: e.target.value})}
                  className="w-full bg-[#FAF8F5] border border-[#1A1A1A]/30 p-3 text-xs focus:border-[#1A1A1A] focus:outline-hidden"
                />
              </div>

              <div className="pt-4 border-t border-[#1A1A1A]/20 flex flex-col sm:flex-row gap-4">
                <button
                  type="submit"
                  className="flex-1 bg-[#1A1A1A] text-[#F5F2ED] py-4 text-[10px] uppercase tracking-widest font-bold hover:bg-[#1A1A1A]/80 transition-all editorial-shadow text-center"
                >
                  Confirm Instant Booking →
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="px-6 py-4 border border-[#1A1A1A]/30 text-[10px] uppercase tracking-widest font-bold hover:bg-[#1A1A1A]/10 transition-colors"
                >
                  Cancel
                </button>
              </div>

            </form>
          </div>
        )}

      </div>
    </div>
  );
};
