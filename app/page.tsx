'tsx';
import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import HomeContent from '@/components/HomeContent';
import { StoreProvider } from '@/lib/storeContext';

export default function Home() {
  return (
    <StoreProvider>
      <div className="min-h-screen flex flex-col bg-[#0b0b0b] text-[#f4e8c1]">
        <Header />
        <main className="flex-grow">
          <HomeContent />
        </main>
        <Footer />
      </div>
    </StoreProvider>
  );
}
