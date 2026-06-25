import React, { useState } from 'react';
import { CartItem } from '../types';
import { X, Plus, Minus, Trash2, ArrowRight, CheckCircle2, ShoppingBag } from 'lucide-react';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (itemId: string, delta: number) => void;
  onClearCart: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onClearCart
}) => {
  const [checkingOut, setCheckingOut] = useState(false);
  const [orderComplete, setOrderComplete] = useState(false);

  if (!isOpen) return null;

  const total = items.reduce((acc, curr) => acc + (curr.item.priceNum * curr.quantity), 0);

  const handleCheckout = () => {
    setCheckingOut(true);
    setTimeout(() => {
      setCheckingOut(false);
      setOrderComplete(true);
      onClearCart();
    }, 1500);
  };

  const handleDone = () => {
    setOrderComplete(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-[#1A1A1A]/75 backdrop-blur-xs animate-fade-in">
      <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-[#F5F2ED] text-[#1A1A1A] border-l-2 border-[#1A1A1A] flex flex-col justify-between editorial-shadow">
          
          {/* Header */}
          <div className="p-6 sm:p-8 border-b border-[#1A1A1A] flex items-center justify-between bg-[#FAF8F5]">
            <div className="flex items-center gap-3">
              <ShoppingBag className="w-5 h-5 text-[#1A1A1A]" />
              <div>
                <span className="text-[9px] font-mono uppercase tracking-widest opacity-50 block">Dispatch / Ledger</span>
                <h2 className="font-serif text-2xl font-black italic tracking-tight">Active Order</h2>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 border border-[#1A1A1A]/20 hover:border-[#1A1A1A] hover:bg-[#1A1A1A] hover:text-[#F5F2ED] transition-colors"
              aria-label="Close cart"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Body Content */}
          <div className="flex-1 overflow-y-auto p-6 sm:p-8 space-y-6">
            {orderComplete ? (
              <div className="text-center py-16 space-y-6">
                <div className="w-16 h-16 bg-[#1A1A1A] text-[#F5F2ED] rounded-full flex items-center justify-center mx-auto editorial-shadow">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="font-serif text-3xl font-black italic">Order Dispatched.</h3>
                <p className="font-sans text-xs text-[#1A1A1A]/80 leading-relaxed max-w-xs mx-auto">
                  Your artisanal pour or dessert order has been queued at our espresso bar. Please present token #ORD-{Math.floor(100 + Math.random() * 900)} at the pickup counter.
                </p>
                <button
                  onClick={handleDone}
                  className="bg-[#1A1A1A] text-[#F5F2ED] px-8 py-3 text-[10px] uppercase tracking-widest font-bold hover:bg-[#1A1A1A]/80 transition-colors"
                >
                  Close Ledger
                </button>
              </div>
            ) : items.length === 0 ? (
              <div className="text-center py-20 space-y-4 opacity-60">
                <p className="font-serif text-2xl italic">Ledger is currently empty.</p>
                <p className="font-sans text-xs max-w-xs mx-auto">
                  Select items from our seasonal catalog or Viennese breakfast menu to begin composing your order.
                </p>
              </div>
            ) : (
              <ul className="space-y-6 divide-y divide-[#1A1A1A]/15">
                {items.map(({ item, quantity }, idx) => (
                  <li key={item.id} className="pt-6 first:pt-0 flex justify-between items-start gap-4">
                    <div className="space-y-1 flex-1">
                      <div className="flex items-baseline gap-2">
                        <span className="font-mono text-[10px] opacity-40">0{idx + 1}.</span>
                        <h4 className="font-serif text-base font-bold tracking-tight">{item.name}</h4>
                      </div>
                      <span className="font-mono text-[11px] text-[#1A1A1A]/70 block">{item.priceFormatted} each</span>
                    </div>

                    {/* Quantity Controls */}
                    <div className="flex items-center gap-3 border border-[#1A1A1A]/30 bg-[#FAF8F5] p-1">
                      <button
                        onClick={() => onUpdateQuantity(item.id, -1)}
                        className="p-1 hover:bg-[#1A1A1A] hover:text-[#F5F2ED] transition-colors"
                        aria-label="Decrease quantity"
                      >
                        {quantity === 1 ? <Trash2 className="w-3 h-3 text-red-600" /> : <Minus className="w-3 h-3" />}
                      </button>
                      <span className="font-mono text-xs font-bold w-4 text-center">{quantity}</span>
                      <button
                        onClick={() => onUpdateQuantity(item.id, 1)}
                        className="p-1 hover:bg-[#1A1A1A] hover:text-[#F5F2ED] transition-colors"
                        aria-label="Increase quantity"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>

                    <span className="font-mono text-xs font-bold w-18 text-right shrink-0">
                      Rs {Math.round(item.priceNum * quantity).toLocaleString()}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Footer Checkout Summary */}
          {!orderComplete && items.length > 0 && (
            <div className="p-6 sm:p-8 border-t border-[#1A1A1A] bg-[#FAF8F5] space-y-4">
              <div className="space-y-2 font-mono text-xs border-b border-[#1A1A1A]/15 pb-4">
                <div className="flex justify-between text-[#1A1A1A]/70">
                  <span>Subtotal</span>
                  <span>Rs {Math.round(total).toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-[#1A1A1A]/70">
                  <span>Tax & Service (5%)</span>
                  <span>Rs {Math.round(total * 0.05).toLocaleString()}</span>
                </div>
                <div className="flex justify-between font-bold text-sm text-[#1A1A1A] pt-2">
                  <span>Total Due</span>
                  <span className="font-serif italic text-lg text-rose-800">Rs {Math.round(total * 1.05).toLocaleString()}</span>
                </div>
              </div>

              <button
                onClick={handleCheckout}
                disabled={checkingOut}
                className="w-full bg-[#1A1A1A] text-[#F5F2ED] py-4 text-[10px] uppercase tracking-widest font-bold hover:bg-[#1A1A1A]/85 transition-all editorial-shadow flex items-center justify-center gap-2"
              >
                {checkingOut ? (
                  <span>Processing Ledger...</span>
                ) : (
                  <>
                    <span>Confirm Order & Pay</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </>
                )}
              </button>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};
