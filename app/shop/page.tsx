'use client';

import React, { Suspense } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ShopContent from '@/components/ShopContent';
import { StoreProvider } from '@/lib/storeContext';

export default function ShopPage() {
  return (
    <StoreProvider>
      <div className="min-h-screen flex flex-col bg-[#0b0b0b] text-[#f4e8c1]" dir="rtl">
        <Header />
        <main className="flex-grow">
          <Suspense fallback={<div className="py-20 text-center text-white">جاري التحميل...</div>}>
            <ShopContent />
          </Suspense>
        </main>
        <Footer />
      </div>
    </StoreProvider>
  );
}
