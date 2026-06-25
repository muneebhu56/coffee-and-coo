/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { ScreenId, MenuItem, CartItem } from './types';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomeView } from './components/HomeView';
import { HeritageView } from './components/HeritageView';
import { MenuView } from './components/MenuView';
import { RoasteryView } from './components/RoasteryView';
import { GalleryView } from './components/GalleryView';
import { ReserveModal } from './components/ReserveModal';
import { CartDrawer } from './components/CartDrawer';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<ScreenId>('home');
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [reserveOpen, setReserveOpen] = useState(false);

  const cartCount = cartItems.reduce((acc, curr) => acc + curr.quantity, 0);

  const handleAddToCart = (item: MenuItem) => {
    setCartItems(prev => {
      const existing = prev.find(i => i.item.id === item.id);
      if (existing) {
        return prev.map(i => i.item.id === item.id ? { ...i, quantity: i.quantity + 1 } : i);
      }
      return [...prev, { item, quantity: 1 }];
    });
  };

  const handleUpdateQuantity = (itemId: string, delta: number) => {
    setCartItems(prev => {
      return prev.map(i => {
        if (i.item.id === itemId) {
          const newQty = i.quantity + delta;
          return newQty <= 0 ? null : { ...i, quantity: newQty };
        }
        return i;
      }).filter((i): i is CartItem => i !== null);
    });
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F2ED] text-[#1A1A1A] antialiased selection:bg-[#1A1A1A] selection:text-[#F5F2ED]">
      
      {/* Editorial Navbar */}
      <Navbar
        currentScreen={currentScreen}
        onNavigate={setCurrentScreen}
        cartCount={cartCount}
        onOpenCart={() => setCartOpen(true)}
        onOpenReserve={() => setReserveOpen(true)}
      />

      {/* Screen Router */}
      <main className="flex-1">
        {currentScreen === 'home' && (
          <HomeView
            onNavigate={setCurrentScreen}
            onOpenReserve={() => setReserveOpen(true)}
          />
        )}
        {currentScreen === 'heritage' && <HeritageView />}
        {currentScreen === 'menu' && <MenuView onAddToCart={handleAddToCart} />}
        {currentScreen === 'roastery' && <RoasteryView />}
        {currentScreen === 'gallery' && (
          <GalleryView onOpenReserve={() => setReserveOpen(true)} />
        )}
      </main>

      {/* Editorial Footer */}
      <Footer
        onNavigate={setCurrentScreen}
        onOpenReserve={() => setReserveOpen(true)}
      />

      {/* Overlays */}
      <ReserveModal
        isOpen={reserveOpen}
        onClose={() => setReserveOpen(false)}
      />

      <CartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        items={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onClearCart={handleClearCart}
      />

    </div>
  );
}

