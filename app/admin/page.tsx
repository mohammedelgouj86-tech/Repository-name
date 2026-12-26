'tsx';
import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import AdminContent from '@/components/AdminContent';
import { StoreProvider } from '@/lib/storeContext';

export default function AdminPage() {
  return (
    <StoreProvider>
      <div className="min-h-screen flex flex-col bg-[#0b0b0b] text-[#f4e8c1]" dir="rtl">
        <Header />
        <main className="flex-grow">
          <AdminContent />
        </main>
        <Footer />
      </div>
    </StoreProvider>
  );
}
