'tsx';
import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { StoreProvider } from '@/lib/storeContext';
import Link from 'next/link';

export default function StaticPage({ title, content }: { title: string; content: string }) {
  return (
    <StoreProvider>
      <div className="min-h-screen flex flex-col bg-[#0b0b0b] text-[#f4e8c1]" dir="rtl">
        <Header />
        <main className="flex-grow max-w-4xl mx-auto px-4 py-16">
          <h1 className="text-3xl font-serif font-bold text-white mb-8 border-b border-zinc-800 pb-4">{title}</h1>
          <div className="bg-[#141414] p-8 rounded-2xl border border-zinc-800 text-zinc-300 text-sm leading-relaxed space-y-4">
            <p>{content}</p>
          </div>
        </main>
        <Footer />
      </div>
    </StoreProvider>
  );
}
