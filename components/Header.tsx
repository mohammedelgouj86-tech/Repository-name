'use client';

import React from 'react';
import Link from 'next/link';
import { useStore } from '@/lib/storeContext';
import { ShoppingBag, Search, Phone, ShieldCheck, Truck, Sparkles, User, Menu, X, Globe } from "@/components/ui/lucide";
import { useState } from 'react';

export default function Header() {
  const { settings, cartCount } = useStore();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [lang, setLang] = useState<'ar' | 'fr'>('ar');

  return (
    <header className="sticky top-0 z-50 bg-[#0b0b0b]/95 backdrop-blur-md text-[#f4e8c1] border-b border-[#d4af37]/30 font-sans">
      {/* Top Banner */}
      <div className="bg-[#d4af37] text-black text-xs py-1.5 px-4 text-center font-semibold tracking-wider">
        ✨ توصيل مجاني لجميع مدن المغرب ابتداءً من طلبات 500 درهم | الدفع عند الاستلام ✨
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">

          {/* Mobile Menu Button */}
          <div className="flex items-center md:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-[#d4af37] hover:text-white p-2 focus:outline-none"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
            </button>
          </div>

          {/* Logo */}
          <div className="flex-shrink-0 flex items-center gap-3">
            <Link href="/" className="flex flex-col items-center md:items-start">
              <span className="text-2xl font-serif font-bold tracking-widest text-[#d4af37]">
                {settings.storeName}
              </span>
              <span className="text-[10px] tracking-[0.2em] text-[#c5a880] uppercase">
                {settings.storeNameAr}
              </span>
            </Link>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium tracking-wide">
            <Link href="/" className="hover:text-[#d4af37] transition-colors">الرئيسية</Link>
            <Link href="/shop?category=men" className="hover:text-[#d4af37] transition-colors">عطور الرجال</Link>
            <Link href="/shop?category=women" className="hover:text-[#d4af37] transition-colors">عطور النساء</Link>
            <Link href="/shop?category=gulf" className="hover:text-[#d4af37] transition-colors">العطور الخليجية</Link>
            <Link href="/shop?category=unisex" className="hover:text-[#d4af37] transition-colors">للجنسين</Link>
            <Link href="/offers" className="text-[#d4af37] flex items-center gap-1 font-semibold">
              <Sparkles size={14} /> العروض الخاصة
            </Link>
          </nav>

          {/* Actions: Cart, Admin, Language */}
          <div className="flex items-center gap-4">
            <Link
              href="/cart"
              className="relative p-2.5 rounded-full bg-[#1a1a1a] border border-[#d4af37]/40 hover:border-[#d4af37] transition-all text-[#d4af37]"
              title="سلة التسوق"
            >
              <ShoppingBag size={20} />
              {cartCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-[#d4af37] text-black font-bold text-[10px] w-5 h-5 rounded-full flex items-center justify-center shadow-md">
                  {cartCount}
                </span>
              )}
            </Link>

            <Link
              href="/admin"
              className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-[#d4af37] to-[#aa820a] text-black font-semibold text-xs tracking-wider uppercase hover:opacity-90 transition-opacity shadow-lg"
            >
              <User size={15} /> لوحة التحكم
            </Link>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#121212] border-b border-[#d4af37]/30 px-4 pt-4 pb-6 space-y-3">
          <Link
            href="/"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-base font-medium border-b border-zinc-800 hover:text-[#d4af37]"
          >
            الرئيسية
          </Link>
          <Link
            href="/shop?category=men"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-base font-medium border-b border-zinc-800 hover:text-[#d4af37]"
          >
            عطور الرجال
          </Link>
          <Link
            href="/shop?category=women"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-base font-medium border-b border-zinc-800 hover:text-[#d4af37]"
          >
            عطور النساء
          </Link>
          <Link
            href="/shop?category=gulf"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-base font-medium border-b border-zinc-800 hover:text-[#d4af37]"
          >
            العطور الخليجية
          </Link>
          <Link
            href="/shop?category=unisex"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-base font-medium border-b border-zinc-800 hover:text-[#d4af37]"
          >
            للجنسين
          </Link>
          <Link
            href="/offers"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-base font-medium border-b border-zinc-800 text-[#d4af37]"
          >
            ✨ العروض الخاصة
          </Link>
          <Link
            href="/admin"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center justify-center gap-2 w-full mt-4 py-3 bg-[#d4af37] text-black font-bold rounded-lg"
          >
            <User size={18} /> لوحة التحكم الإدارية
          </Link>
        </div>
      )}
    </header>
  );
}
