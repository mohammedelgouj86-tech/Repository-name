'tsx';
import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { StoreProvider } from '@/lib/storeContext';

export default function AboutPage() {
  return (
    <StoreProvider>
      <div className="min-h-screen flex flex-col bg-[#0b0b0b] text-[#f4e8c1]" dir="rtl">
        <Header />
        <main className="flex-grow max-w-4xl mx-auto px-4 py-16">
          <h1 className="text-3xl font-serif font-bold text-white mb-6 border-b border-zinc-800 pb-4">من نحن — ميزون رويال المغرب</h1>
          <div className="bg-[#141414] p-8 rounded-2xl border border-zinc-800 text-zinc-300 text-sm leading-relaxed space-y-6">
            <p>
              تأسست <strong className="text-[#d4af37]">ميزون رويال المغرب (Maison Royale Maroc)</strong> لتكون الوجهة الرائدة لعشاق الفخامة والأناقة العطرية الأصيلة في المملكة المغربية وخارجها.
            </p>
            <p>
              نستلهم إرثنا العطري من عمق التراث المغربي والعربي العريق، حيث نجمع بين نفحات العود الكمبودي المعتق، العنبر الأطلسي النقي، وأزهار دادس وفاس الملكية، لنقدم لكم تحفاً عطرية فريدة تدوم طويلاً وتترك انطباعاً لا يُنسى.
            </p>
            <p>
              نلتزم بأعلى معايير الجودة العالمية في صناعة وتعبئة عطورنا، ونحرص على توفير خدمة توصيل سريعة لجميع المدن المغربية مع ميزة الدفع عند الاستلام لضمان راحة وثقة عملائنا الكرام.
            </p>
          </div>
        </main>
        <Footer />
      </div>
    </StoreProvider>
  );
}
