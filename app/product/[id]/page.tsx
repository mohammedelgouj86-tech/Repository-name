'use client';

import React, { Suspense } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { useStore, StoreProvider } from '@/lib/storeContext';
import { useParams } from 'next/navigation';
import { Star, ShoppingBag, Truck, ShieldCheck, ArrowRight } from "@/components/ui/lucide";
import Link from 'next/link';

function ProductDetailContent() {
  const params = useParams();
  const { products, addToCart } = useStore();

  const productId = params?.id as string;
  const product = products.find(p => p.id === productId) || products[0];

  if (!product) return <div className="py-20 text-center text-white">العطر غير موجود</div>;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 animate-fade-in">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        {/* Images */}
        <div className="space-y-4">
          <div className="h-[450px] rounded-3xl overflow-hidden border border-[#d4af37]/30 bg-black group">
            <img src={product.images[0]} alt={product.nameAr} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
          </div>
        </div>

        {/* Details */}
        <div className="space-y-6 text-right">
          <div>
            <span className="text-xs uppercase text-[#d4af37] font-semibold tracking-widest px-3 py-1 rounded bg-[#1a1a1a] border border-[#d4af37]/30 inline-block mb-3">
              {product.size}
            </span>
            <h1 className="text-3xl sm:text-4xl font-serif font-bold text-white mb-2">{product.nameAr}</h1>
            <p className="text-sm text-zinc-400">{product.name}</p>
          </div>

          <div className="flex items-center gap-2 text-amber-400 text-sm">
            <Star size={16} fill="currentColor" />
            <span className="font-bold text-white">{product.rating}</span>
            <span className="text-zinc-500">({product.reviewsCount} تقييم)</span>
          </div>

          <div className="flex items-baseline gap-4">
            <span className="text-3xl font-bold text-[#d4af37]">{product.price} درهم</span>
            {product.compareAtPrice && (
              <span className="text-lg text-zinc-500 line-through">{product.compareAtPrice} درهم</span>
            )}
          </div>

          <p className="text-sm text-zinc-300 leading-relaxed border-y border-zinc-800 py-4">
            {product.descriptionAr}
          </p>

          <div className="space-y-3 pt-2">
            <button
              onClick={() => addToCart(product)}
              className="w-full py-4 rounded-xl bg-gradient-to-r from-[#d4af37] to-[#aa820a] text-black font-bold text-sm tracking-wider uppercase shadow-xl hover:opacity-95 transition-all flex items-center justify-center gap-2"
            >
              <ShoppingBag size={18} /> إضافة إلى سلة التسوق
            </button>

            <Link
              href="/cart"
              className="w-full py-4 rounded-xl bg-[#1a1a1a] border border-[#d4af37]/40 text-[#d4af37] font-bold text-sm tracking-wider uppercase hover:bg-[#242424] transition-all flex items-center justify-center gap-2 text-center"
            >
              إتمام الطلب الآن (الدفع عند الاستلام) <ArrowRight size={16} />
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-4 pt-6 border-t border-zinc-800 text-xs text-zinc-400">
            <div className="flex items-center gap-2">
              <Truck size={18} className="text-[#d4af37]" />
              <span>توصيل سريع لجميع مدن المغرب</span>
            </div>
            <div className="flex items-center gap-2">
              <ShieldCheck size={18} className="text-[#d4af37]" />
              <span>ضمان الأصالة والجودة الملكية</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ProductPage() {
  return (
    <StoreProvider>
      <div className="min-h-screen flex flex-col bg-[#0b0b0b] text-[#f4e8c1]" dir="rtl">
        <Header />
        <main className="flex-grow">
          <Suspense fallback={<div className="py-20 text-center text-white">جاري التحميل...</div>}>
            <ProductDetailContent />
          </Suspense>
        </main>
        <Footer />
      </div>
    </StoreProvider>
  );
}
