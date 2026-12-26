'use client';

import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { useStore, StoreProvider } from '@/lib/storeContext';
import { Star, ShoppingBag, Sparkles, ArrowRight } from "@/components/ui/lucide";
import Link from 'next/link';

function OffersContent() {
  const { products, addToCart } = useStore();
  const offerProducts = products.filter(p => p.compareAtPrice && p.compareAtPrice > p.price);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-12 animate-fade-in">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#1f1a10] border border-[#d4af37]/50 text-[#d4af37] text-xs font-semibold tracking-widest uppercase mb-4 shadow-lg">
          <Sparkles size={14} /> عروض العطور الملكية الحصرية
        </div>
        <h1 className="text-4xl font-serif font-bold text-white mb-3">العروض الخاصة والخصومات</h1>
        <p className="text-sm text-zinc-400">تخفيضات لفترة محدودة على أرقى العطور الفاخرة في المغرب</p>
      </div>

      {offerProducts.length === 0 ? (
        <div className="text-center py-20 bg-[#141414] rounded-2xl border border-zinc-800">
          <p className="text-zinc-400 text-sm mb-4">لا توجد عروض خاصة متاحة حالياً.</p>
          <Link href="/shop" className="px-6 py-2.5 bg-[#d4af37] text-black font-bold text-xs rounded-xl">
            تصفح جميع العطور
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {offerProducts.map(product => (
            <div key={product.id} className="bg-[#141414] rounded-2xl border border-[#d4af37]/30 overflow-hidden flex flex-col group hover:border-[#d4af37] transition-all shadow-xl">
              <div className="relative h-64 overflow-hidden bg-black">
                <img src={product.images[0]} alt={product.nameAr} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                <span className="absolute top-3 right-3 bg-gradient-to-r from-[#d4af37] to-[#aa820a] text-black font-bold text-[10px] px-3 py-1 rounded-full uppercase tracking-wider shadow-lg">
                  تخفيض ملكي
                </span>
              </div>
              <div className="p-5 flex flex-col flex-grow justify-between">
                <div>
                  <span className="text-[10px] uppercase text-[#c5a880] tracking-widest block mb-1">{product.size}</span>
                  <Link href={`/product/${product.id}`}>
                    <h3 className="text-lg font-serif font-bold text-white hover:text-[#d4af37] transition-colors mb-2">{product.nameAr}</h3>
                  </Link>
                  <div className="flex items-center gap-1 text-amber-400 mb-3 text-xs">
                    <Star size={14} fill="currentColor" />
                    <span className="font-semibold text-white">{product.rating}</span>
                    <span className="text-zinc-500">({product.reviewsCount})</span>
                  </div>
                </div>
                <div className="flex items-center justify-between pt-4 border-t border-zinc-800">
                  <div>
                    <span className="text-xl font-bold text-[#d4af37]">{product.price} درهم</span>
                    {product.compareAtPrice && (
                      <span className="text-xs text-zinc-500 line-through mr-2">{product.compareAtPrice} درهم</span>
                    )}
                  </div>
                  <button
                    onClick={() => addToCart(product)}
                    className="p-2.5 rounded-xl bg-[#d4af37] text-black hover:bg-[#aa820a] transition-colors font-semibold shadow-lg"
                    title="إضافة للسلة"
                  >
                    <ShoppingBag size={18} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default function OffersPage() {
  return (
    <StoreProvider>
      <div className="min-h-screen flex flex-col bg-[#0b0b0b] text-[#f4e8c1]" dir="rtl">
        <Header />
        <main className="flex-grow">
          <OffersContent />
        </main>
        <Footer />
      </div>
    </StoreProvider>
  );
}
