'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useStore } from '@/lib/storeContext';
import { ShieldCheck, Truck, Clock, Phone, MapPin, Heart, Mail } from "@/components/ui/lucide";

export default function Footer() {
  const { settings } = useStore();
  const [year, setYear] = useState('2026');

  useEffect(() => {
    setYear(new Date().getFullYear().toString());
  }, []);

  return (
    <footer className="bg-[#080808] text-[#d4af37] border-t border-[#d4af37]/20 font-sans pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Features Bar */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-12 border-b border-zinc-800 text-center md:text-right">
          <div className="flex flex-col items-center md:items-start gap-2">
            <div className="p-3 rounded-full bg-[#1a1a1a] text-[#d4af37] border border-[#d4af37]/30">
              <Truck size={24} />
            </div>
            <h4 className="font-serif font-bold text-white text-lg">توصيل سريع لكل المغرب</h4>
            <p className="text-xs text-zinc-400">توصيل باب المنزل في الدار البيضاء، الرباط، مراكش وكل المدن.</p>
          </div>

          <div className="flex flex-col items-center md:items-start gap-2">
            <div className="p-3 rounded-full bg-[#1a1a1a] text-[#d4af37] border border-[#d4af37]/30">
              <ShieldCheck size={24} />
            </div>
            <h4 className="font-serif font-bold text-white text-lg">الدفع عند الاستلام</h4>
            <p className="text-xs text-zinc-400">أمان تام، لا تقم بالدفع إلا بعد استلام طلبك وفحصه.</p>
          </div>

          <div className="flex flex-col items-center md:items-start gap-2">
            <div className="p-3 rounded-full bg-[#1a1a1a] text-[#d4af37] border border-[#d4af37]/30">
              <Heart size={24} />
            </div>
            <h4 className="font-serif font-bold text-white text-lg">جودة ملكية مضمونة</h4>
            <p className="text-xs text-zinc-400">مكونات نادرة وعطور مركزة تدوم طويلاً.</p>
          </div>

          <div className="flex flex-col items-center md:items-start gap-2">
            <div className="p-3 rounded-full bg-[#1a1a1a] text-[#d4af37] border border-[#d4af37]/30">
              <Clock size={24} />
            </div>
            <h4 className="font-serif font-bold text-white text-lg">خدمة عملاء راقية</h4>
            <p className="text-xs text-zinc-400">دعم مباشر عبر الواتساب طوال أيام الأسبوع.</p>
          </div>
        </div>

        {/* Main Footer Links */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 py-12 border-b border-zinc-800 text-center md:text-right">
          <div>
            <h3 className="text-xl font-serif font-bold text-white mb-4 tracking-wider">{settings.storeName}</h3>
            <p className="text-xs text-zinc-400 leading-relaxed mb-4">
              وجهتك الأولى للعطور الفاخرة المستوحاة من أصالة التراث المغربي والعربي والنفحات العالمية الراقية.
            </p>
            <p className="text-xs text-[#d4af37] font-semibold">{settings.openingHours}</p>
          </div>

          <div>
            <h4 className="font-serif font-bold text-white text-base mb-4">روابط سريعة</h4>
            <ul className="space-y-2.5 text-xs text-zinc-400">
              <li><Link href="/shop" className="hover:text-[#d4af37] transition-colors">جميع العطور</Link></li>
              <li><Link href="/shop?category=men" className="hover:text-[#d4af37] transition-colors">عطور الرجال</Link></li>
              <li><Link href="/shop?category=women" className="hover:text-[#d4af37] transition-colors">عطور النساء</Link></li>
              <li><Link href="/shop?category=gulf" className="hover:text-[#d4af37] transition-colors">العطور الخليجية</Link></li>
              <li><Link href="/offers" className="hover:text-[#d4af37] transition-colors">العروض الخاصة</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif font-bold text-white text-base mb-4">معلومات وقوانين</h4>
            <ul className="space-y-2.5 text-xs text-zinc-400">
              <li><Link href="/about" className="hover:text-[#d4af37] transition-colors">من نحن</Link></li>
              <li><Link href="/contact" className="hover:text-[#d4af37] transition-colors">اتصل بنا</Link></li>
              <li><Link href="/delivery" className="hover:text-[#d4af37] transition-colors">سياسة التوصيل</Link></li>
              <li><Link href="/returns" className="hover:text-[#d4af37] transition-colors">سياسة الاسترجاع</Link></li>
              <li><Link href="/privacy" className="hover:text-[#d4af37] transition-colors">سياسة الخصوصية</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif font-bold text-white text-base mb-4">تواصل معنا</h4>
            <div className="space-y-3 text-xs text-zinc-400 flex flex-col items-center md:items-start">
              <div className="flex items-center gap-2">
                <MapPin size={16} className="text-[#d4af37] shrink-0" />
                <span>{settings.address}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone size={16} className="text-[#d4af37] shrink-0" />
                <span dir="ltr">{settings.phoneNumber}</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail size={16} className="text-[#d4af37] shrink-0" />
                <span>contact@maisonroyale.ma</span>
              </div>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-zinc-500 gap-4 text-center">
          <p>© {year} {settings.storeName}. جميع الحقوق محفوظة للمملكة المغربية.</p>
          <p className="text-[#d4af37]">صُمم بعناية فائقة لعشاق الفخامة والأناقة العطرية</p>
        </div>
      </div>
    </footer>
  );
}
