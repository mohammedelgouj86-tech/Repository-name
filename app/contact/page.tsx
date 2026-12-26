'tsx';
import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { StoreProvider } from '@/lib/storeContext';

export default function ContactPage() {
  return (
    <StoreProvider>
      <div className="min-h-screen flex flex-col bg-[#0b0b0b] text-[#f4e8c1]" dir="rtl">
        <Header />
        <main className="flex-grow max-w-4xl mx-auto px-4 py-16">
          <h1 className="text-3xl font-serif font-bold text-white mb-6 border-b border-zinc-800 pb-4">اتصل بنا</h1>
          <div className="bg-[#141414] p-8 rounded-2xl border border-zinc-800 text-zinc-300 text-sm leading-relaxed space-y-6">
            <p>يسعدنا دائماً التواصل معكم والإجابة على استفساراتكم حول عطورنا وطلباتكم.</p>
            <div className="space-y-3 text-xs">
              <p><strong className="text-white">صالة العرض الرئيسية:</strong> شارع محمد الخامس، المثلث الذهبي، الدار البيضاء، المغرب</p>
              <p><strong className="text-white">رقم الهاتف / الواتساب:</strong> <span dir="ltr">+212 600 000 000</span></p>
              <p><strong className="text-white">البريد الإلكتروني:</strong> contact@maisonroyale.ma</p>
              <p><strong className="text-white">أوقات العمل:</strong> الإثنين - السبت: 10:00 صباحاً - 10:00 مساءً</p>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    </StoreProvider>
  );
}
