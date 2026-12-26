'tsx';
import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { StoreProvider } from '@/lib/storeContext';

export default function DeliveryPage() {
  return (
    <StoreProvider>
      <div className="min-h-screen flex flex-col bg-[#0b0b0b] text-[#f4e8c1]" dir="rtl">
        <Header />
        <main className="flex-grow max-w-4xl mx-auto px-4 py-16">
          <h1 className="text-3xl font-serif font-bold text-white mb-6 border-b border-zinc-800 pb-4">سياسة التوصيل</h1>
          <div className="bg-[#141414] p-8 rounded-2xl border border-zinc-800 text-zinc-300 text-sm leading-relaxed space-y-4">
            <p>نقوم بالتوصيل السريع لجميع المدن والمناطق في المملكة المغربية عبر شركاء موثوقين.</p>
            <ul className="list-disc list-inside space-y-2 text-xs">
              <li><strong>مدة التوصيل:</strong> من 24 إلى 48 ساعة في المدن الكبرى (الدار البيضاء، الرباط، مراكش، طنجة، فاس)، ومن 2 إلى 4 أيام باقي المدن.</li>
              <li><strong>رسوم التوصيل:</strong> 30 درهم لجميع الطلبات، وتكون خدمة التوصيل <strong>مجانية</strong> للطلبات التي تفوق 500 درهم.</li>
              <li><strong>طريقة الدفع:</strong> الدفع نقداً عند استلام الطلب وفحصه بالكامل (Cash on Delivery).</li>
            </ul>
          </div>
        </main>
        <Footer />
      </div>
    </StoreProvider>
  );
}
