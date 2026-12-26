'use client';

'tsx';
'use client';

import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { useStore } from '@/lib/storeContext';
import Link from 'next/link';
import { Star, ShoppingBag, Search, Filter } from "@/components/ui/lucide";

export default function ShopContent() {
  const { products, addToCart } = useStore();
  const searchParams = useSearchParams();
  const categoryParam = searchParams.get('category');

  const [selectedCategory, setSelectedCategory] = useState<string>(categoryParam || 'all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [sortBy, setSortBy] = useState<string>('featured');

  useEffect(() => {
    if (categoryParam) {
      setSelectedCategory(categoryParam);
    }
  }, [categoryParam]);

  let filtered = products.filter(product => {
    if (selectedCategory !== 'all' && product.category !== selectedCategory) {
      return false;
    }
    if (searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase();
      return product.nameAr.toLowerCase().includes(q) || product.name.toLowerCase().includes(q) || product.descriptionAr.toLowerCase().includes(q);
    }
    return true;
  });

  if (sortBy === 'price-low') {
    filtered.sort((a, b) => a.price - b.price);
  } else if (sortBy === 'price-high') {
    filtered.sort((a, b) => b.price - a.price);
  } else if (sortBy === 'rating') {
    filtered.sort((a, b) => b.rating - a.rating);
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Page Title */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-serif font-bold text-white mb-3">تشكيلة العطور الفاخرة</h1>
        <p className="text-sm text-zinc-400">تصفح مجموعتنا الحصرية من العطور الملكية المصنوعة خصيصاً لذوقك</p>
      </div>

      {/* Filters & Search Bar */}
      <div className="bg-[#141414] p-6 rounded-2xl border border-[#d4af37]/30 mb-10 flex flex-col md:flex-row gap-4 items-center justify-between shadow-xl">
        <div className="flex flex-wrap gap-2 w-full md:w-auto">
          {[
            { id: 'all', label: 'جميع العطور' },
            { id: 'men', label: 'عطور الرجال' },
            { id: 'women', label: 'عطور النساء' },
            { id: 'gulf', label: 'العطور الخليجية' },
            { id: 'unisex', label: 'للجنسين' },
          ].map(cat => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
                selectedCategory === cat.id
                  ? 'bg-[#d4af37] text-black shadow-lg'
                  : 'bg-[#1e1e1e] text-zinc-300 hover:bg-[#282828] border border-zinc-800'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-4 w-full md:w-auto">
          <div className="relative flex-grow md:w-64">
            <Search size={16} className="absolute right-3.5 top-3 text-zinc-400" />
            <input
              type="text"
              placeholder="ابحث عن عطر..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="w-full bg-[#1a1a1a] border border-zinc-800 rounded-xl pr-10 pl-4 py-2 text-xs text-white focus:border-[#d4af37] focus:outline-none"
            />
          </div>

          <select
            value={sortBy}
            onChange={e => setSortBy(e.target.value)}
            className="bg-[#1a1a1a] border border-zinc-800 rounded-xl px-4 py-2 text-xs text-white focus:border-[#d4af37] focus:outline-none"
          >
            <option value="featured">المميزة</option>
            <option value="price-low">السعر: من الأقل للأعلى</option>
            <option value="price-high">السعر: من الأعلى للأقل</option>
            <option value="rating">الأعلى تقييماً</option>
          </select>
        </div>
      </div>

      {/* Products Grid */}
      {filtered.length === 0 ? (
        <div className="text-center py-24 bg-[#141414] rounded-2xl border border-zinc-800">
          <p className="text-lg text-zinc-400 mb-4">لم نتمكن من العثور على عطور تطابق بحثك.</p>
          <button
            onClick={() => { setSelectedCategory('all'); setSearchQuery(''); }}
            className="px-6 py-2.5 bg-[#d4af37] text-black font-bold text-xs rounded-xl"
          >
            إعادة ضبط البحث
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filtered.map(product => (
            <div key={product.id} className="bg-[#161616] rounded-2xl border border-[#d4af37]/20 overflow-hidden flex flex-col group hover:border-[#d4af37] transition-all shadow-xl">
              <div className="relative h-64 overflow-hidden bg-black">
                <img src={product.images[0]} alt={product.nameAr} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                {product.compareAtPrice && (
                  <span className="absolute top-3 right-3 bg-[#d4af37] text-black font-bold text-[10px] px-2.5 py-1 rounded-full uppercase tracking-wider">
                    تخفيض
                  </span>
                )}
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
                    className="p-2.5 rounded-xl bg-[#d4af37] text-black hover:bg-[#aa820a] transition-colors font-semibold"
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
