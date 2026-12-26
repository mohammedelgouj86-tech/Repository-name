'tsx';
import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { StoreProvider } from '@/lib/storeContext';

export default function ReturnsPage() {
  return (
    <StoreProvider>
      <div className="min-h-screen flex flex-col bg-[#0b0b0b] text-[#f4e8c1]" dir="rtl">
        <Header />
        <main className="flex-grow max-w-4xl mx-auto px-4 py-16">
          <h1 className="text-3xl font-serif font-bold text-white mb-6 border-b border-zinc-800 pb-4">سياسة الاسترجاع والاستبدال</h1>
          <div className="bg-[#141414] p-8 rounded-2xl border border-zinc-800 text-zinc-300 text-sm leading-relaxed space-y-4">
            <p>رضاكم هو غايتنا القصوى. نحن نضمن جودة جميع عطورنا الملكية الأصلية.</p>
            <ul className="list-disc list-inside space-y-2 text-xs">
              <li>يمكن استبدال أو استرجاع المنتجات خلال 7 أيام من تاريخ الاستلام.</li>
              <li>يشرط أن يكون المنتج في تغليفه الأصلي وغير مستخدم وبحفلتها الأصلية.</li>
              <li>في حال وجود أي خطأ أو تلف في المنتج المستلم، تتحمل الشركة كافة مصاريف الشحن والاستبدال.</li>
            </ul>
          </div>
        </main>
        <Footer />
      </div>
    </StoreProvider>
  );
}
