'tsx';
import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import CartCheckoutContent from '@/components/CartCheckoutContent';
import { StoreProvider } from '@/lib/storeContext';

export default function CartPage() {
  return (
    <StoreProvider>
      <div className="min-h-screen flex flex-col bg-[#0b0b0b] text-[#f4e8c1]" dir="rtl">
        <Header />
        <main className="flex-grow">
          <CartCheckoutContent />
        </main>
        <Footer />
      </div>
    </StoreProvider>
  );
}
