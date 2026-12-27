'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { useStore } from '@/lib/storeContext';
import { Sparkles, ShieldCheck, Truck, ArrowRight, Star, ShoppingBag } from "@/components/ui/lucide";

export default function HomeContent() {
  const { products, settings, addToCart } = useStore();
  const featuredProducts = products.filter(p => p.isFeatured);
  const [currentSlide, setCurrentSlide] = useState(0);

  const desktopVideoRef = useRef<HTMLVideoElement>(null);
  const mobileVideoRef = useRef<HTMLVideoElement>(null);

  // Auto carousel for featured perfumes
  useEffect(() => {
    if (featuredProducts.length === 0) return;
    const interval = setInterval(() => {
      setCurrentSlide(prev => (prev + 1) % Math.min(featuredProducts.length, 4));
    }, 5000);
    return () => clearInterval(interval);
  }, [featuredProducts.length]);

  // Handle video autoplay with promise catch
  useEffect(() => {
    const playVideo = async (videoEl: HTMLVideoElement | null) => {
      if (videoEl) {
        try {
          await videoEl.play();
        } catch (err) {
          console.log("Autoplay prevented or failed:", err);
        }
      }
    };
    playVideo(desktopVideoRef.current);
    playVideo(mobileVideoRef.current);
  }, []);

  return (
    <div className="flex flex-col min-h-screen bg-[#0b0b0b] text-[#f4e8c1]">
      {/* Cinematic Hero Section with Background Videos */}
      <section className="relative min-h-[90vh] flex items-center justify-center bg-[#0b0b0b] border-b border-[#d4af37]/30 overflow-hidden px-4 py-24">
        {/* Background Videos Container */}
        <div className="absolute inset-0 w-full h-full overflow-hidden z-0 pointer-events-none bg-black">
          {/* Desktop Video (16:9 / screens >= 768px) */}
          <video
            ref={desktopVideoRef}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            src="/videos/desktop.mp4"
            className="hidden md:block absolute inset-0 w-full h-full object-cover opacity-90"
            onError={(e) => console.error("Desktop video error:", e)}
          >
            <source src="/videos/desktop.mp4" type="video/mp4" />
            <source src="/videos/%D8%A7%D9%84%D8%A7%D9%81%D9%82%D9%8A.mp4" type="video/mp4" />
            متصفحك لا يدعم تشغيل الفيديو.
          </video>

          {/* Mobile Video (9:16 / screens < 768px) */}
          <video
            ref={mobileVideoRef}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            src="/videos/mobile.mp4"
            className="block md:hidden absolute inset-0 w-full h-full object-cover opacity-90"
            onError={(e) => console.error("Mobile video error:", e)}
          >
            <source src="/videos/mobile.mp4" type="video/mp4" />
            <source src="/videos/%D8%A7%D9%84%D8%B9%D9%85%D9%88%D8%AF%D9%8A.mp4" type="video/mp4" />
            متصفحك لا يدعم تشغيل الفيديو.
          </video>

          {/* Dark Gradient Overlay for optimal Arabic text clarity */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/85 z-10"></div>

          {/* Subtle gold pattern grid */}
          <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#d4af37_1px,transparent_1px)] [background-size:32px_32px] z-10"></div>
        </div>

        {/* Hero Content */}
        <div className="relative max-w-5xl mx-auto text-center space-y-8 z-20 animate-fade-in">
          <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[#1a1710]/80 backdrop-blur-md border border-[#d4af37]/50 text-[#d4af37] text-xs font-bold tracking-widest uppercase shadow-[0_0_20px_rgba(212,175,55,0.2)] animate-float">
            <Sparkles size={16} /> دار العطور الملكية الفاخرة في المغرب
          </div>

          <h1 className="text-4xl sm:text-6xl md:text-7xl font-serif font-bold tracking-tight text-white leading-[1.15]">
            عطور تنبض <span className="gold-gradient">بأصالة الفخامة</span> الملكية
          </h1>

          <p className="max-w-2xl mx-auto text-base sm:text-lg text-zinc-300 font-light leading-relaxed">
            اكتشف تشكيلة استثنائية من أرقى العطور الشرقية والفرنسية، مصنوعة من أجود زيوت العود، العنبر الأطلسي، وورد دادس وفاس الأصيل.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Link
              href="/shop"
              className="w-full sm:w-auto px-9 py-4 rounded-xl bg-gradient-to-r from-[#d4af37] via-[#f7efd2] to-[#aa820a] text-black font-bold text-sm tracking-wider uppercase shadow-[0_0_30px_rgba(212,175,55,0.3)] hover:scale-105 transition-all flex items-center justify-center gap-2"
            >
              تسوق العطور الملكية الآن <ArrowRight size={18} />
            </Link>
            <Link
              href="/offers"
              className="w-full sm:w-auto px-9 py-4 rounded-xl bg-[#141414]/80 backdrop-blur-md border border-[#d4af37]/50 text-[#d4af37] font-bold text-sm tracking-wider uppercase hover:bg-[#1f1a10] hover:border-[#d4af37] transition-all"
            >
              ✨ العروض الخاصة والخصومات
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Perfumes Carousel / Showcase */}
      {featuredProducts.length > 0 && (
        <section className="py-20 bg-gradient-to-b from-[#0b0b0b] to-[#121212] border-b border-[#d4af37]/20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <span className="text-xs text-[#d4af37] uppercase tracking-widest font-bold">معرض الفخامة</span>
              <h2 className="text-3xl font-serif font-bold text-white mt-1">العطور المختارة المميزة</h2>
              <p className="text-sm text-zinc-400 mt-2">عطور استثنائية حظيت بإعجاب وتفضيل نخبة عملائنا في المغرب</p>
            </div>

            <div className="relative max-w-4xl mx-auto bg-[#161616] border border-[#d4af37]/40 rounded-3xl overflow-hidden shadow-2xl p-6 sm:p-10">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                <div className="relative h-80 sm:h-96 rounded-2xl overflow-hidden bg-black group border border-zinc-800">
                  <img
                    src={featuredProducts[currentSlide]?.images[0] || 'https://images.unsplash.com/photo-1541643600914-78b084683601?q=80&w=800&auto=format&fit=crop'}
                    alt={featuredProducts[currentSlide]?.nameAr}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  {featuredProducts[currentSlide]?.compareAtPrice && (
                    <span className="absolute top-4 right-4 bg-[#d4af37] text-black font-bold text-xs px-3 py-1.5 rounded-full uppercase tracking-wider shadow-lg">
                      تخفيض ملكي
                    </span>
                  )}
                </div>

                <div className="space-y-6 text-right">
                  <div>
                    <span className="text-xs uppercase text-[#d4af37] tracking-widest font-bold bg-[#1f1a10] px-3 py-1 rounded border border-[#d4af37]/30 inline-block mb-3">
                      {featuredProducts[currentSlide]?.size}
                    </span>
                    <h3 className="text-3xl font-serif font-bold text-white mb-3">
                      {featuredProducts[currentSlide]?.nameAr}
                    </h3>
                    <div className="flex items-center gap-1 text-amber-400 mb-4 text-sm">
                      <Star size={16} fill="currentColor" />
                      <span className="font-bold text-white">{featuredProducts[currentSlide]?.rating}</span>
                      <span className="text-zinc-500">({featuredProducts[currentSlide]?.reviewsCount} تقييم)</span>
                    </div>
                    <p className="text-sm text-zinc-300 leading-relaxed line-clamp-3">
                      {featuredProducts[currentSlide]?.descriptionAr}
                    </p>
                  </div>

                  <div className="flex items-baseline gap-4 pt-2">
                    <span className="text-2xl font-bold text-[#d4af37]">{featuredProducts[currentSlide]?.price} درهم</span>
                    {featuredProducts[currentSlide]?.compareAtPrice && (
                      <span className="text-sm text-zinc-500 line-through">{featuredProducts[currentSlide]?.compareAtPrice} درهم</span>
                    )}
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3 pt-2">
                    <button
                      onClick={() => addToCart(featuredProducts[currentSlide])}
                      className="flex-1 py-3.5 rounded-xl bg-gradient-to-r from-[#d4af37] to-[#aa820a] text-black font-bold text-xs tracking-wider uppercase shadow-lg hover:opacity-95 transition-all flex items-center justify-center gap-2"
                    >
                      <ShoppingBag size={16} /> إضافة إلى السلة
                    </button>
                    <Link
                      href={`/product/${featuredProducts[currentSlide]?.id}`}
                      className="px-6 py-3.5 rounded-xl bg-[#1f1a10] border border-[#d4af37]/40 text-[#d4af37] font-bold text-xs tracking-wider uppercase hover:bg-[#2b2416] transition-all text-center"
                    >
                      التفاصيل
                    </Link>
                  </div>
                </div>
              </div>

              {/* Carousel Indicators */}
              <div className="flex justify-center gap-2 mt-8">
                {featuredProducts.slice(0, 4).map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentSlide(idx)}
                    className={`h-2 rounded-full transition-all ${currentSlide === idx ? 'w-8 bg-[#d4af37]' : 'w-2 bg-zinc-700'}`}
                    aria-label={`Slide ${idx + 1}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Premium Category Banners */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-serif font-bold text-white mb-3">التصنيفات الملكية الحصرية</h2>
          <p className="text-sm text-zinc-400">تخترنا لكم بعناية عطوراً تناسب كل ذوق رفيع ومناسبة</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { title: 'عطور الرجال', desc: 'هيبة وأناقة شرقية وغربية لا توصف', img: 'https://images.unsplash.com/photo-1541643600914-78b084683601?q=80&w=600&auto=format&fit=crop', cat: 'men' },
            { title: 'عطور النساء', desc: 'سحر الأنوثة والورود الملكية', img: 'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?q=80&w=600&auto=format&fit=crop', cat: 'women' },
            { title: 'العطور الخليجية', desc: 'أصالة العود المعتق والزعفران', img: 'https://images.unsplash.com/photo-1547887537-6158d64c35b3?q=80&w=600&auto=format&fit=crop', cat: 'gulf' },
            { title: 'للجنسين', desc: 'نفحات استثنائية متألقة', img: 'https://images.unsplash.com/photo-1595425970377-c9703cf48b6d?q=80&w=600&auto=format&fit=crop', cat: 'unisex' },
          ].map((c, i) => (
            <Link
              key={i}
              href={`/shop?category=${c.cat}`}
              className="group relative h-96 rounded-2xl overflow-hidden border border-[#d4af37]/30 shadow-2xl block"
            >
              <img src={c.img} alt={c.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent flex flex-col justify-end p-6">
                <span className="text-[10px] text-[#d4af37] font-bold uppercase tracking-widest mb-1">اكتشف المجموعة</span>
                <h3 className="text-2xl font-serif font-bold text-white mb-2 group-hover:text-[#d4af37] transition-colors">{c.title}</h3>
                <p className="text-xs text-zinc-300">{c.desc}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* All Featured Products Grid */}
      <section className="py-16 bg-[#111111] border-y border-[#d4af37]/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-center justify-between mb-12 gap-4">
            <div>
              <h2 className="text-3xl font-serif font-bold text-white mb-2">تشكيلة العطور الأكثر طلباً</h2>
              <p className="text-sm text-zinc-400">موصى بها بشدة لعملائنا الذواقين في جميع المدن المغربية</p>
            </div>
            <Link href="/shop" className="text-sm text-[#d4af37] hover:underline font-semibold flex items-center gap-1">
              عرض كل العطور <ArrowRight size={16} />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.slice(0, 4).map((product) => (
              <div key={product.id} className="bg-[#181818] rounded-2xl border border-[#d4af37]/30 overflow-hidden flex flex-col group hover:border-[#d4af37] transition-all shadow-xl">
                <div className="relative h-72 overflow-hidden bg-black">
                  <img src={product.images[0]} alt={product.nameAr} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                  {product.compareAtPrice && (
                    <span className="absolute top-3 right-3 bg-[#d4af37] text-black font-bold text-[10px] px-3 py-1 rounded-full uppercase tracking-wider shadow-lg">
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
        </div>
      </section>

      {/* Google Maps / Location Section */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6 text-right">
            <span className="text-xs text-[#d4af37] uppercase tracking-widest font-semibold px-3 py-1 rounded bg-[#1f1a10] border border-[#d4af37]/30">
              صالة العرض الرسمية
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-white">زوروا صالة عرضنا الفاخرة في الدار البيضاء</h2>
            <p className="text-sm text-zinc-300 leading-relaxed">
              يسعدنا استقبالكم في صالة عرضنا الرئيسية للتعرف عن قرب على تشكيلات العطور الملكية والاستمتاع بتجربة عطرية استثنائية بإشراف خبراء العطور لدينا.
            </p>
            <div className="space-y-3 text-xs text-zinc-400">
              <p><strong className="text-white">العنوان:</strong> {settings.address}</p>
              <p><strong className="text-white">الهاتف:</strong> <span dir="ltr">{settings.phoneNumber}</span></p>
              <p><strong className="text-white">أوقات العمل:</strong> {settings.openingHours}</p>
            </div>
            <div className="pt-2">
              <a
                href="https://maps.google.com"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#1a1a1a] border border-[#d4af37] text-[#d4af37] font-bold text-xs uppercase hover:bg-[#d4af37] hover:text-black transition-all shadow-xl"
              >
                احصل على الاتجاهات (Google Maps)
              </a>
            </div>
          </div>

          <div className="h-[400px] rounded-2xl overflow-hidden border border-[#d4af37]/40 shadow-2xl bg-zinc-900">
            <iframe
              src={settings.googleMapsUrl}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={true}
              loading="lazy"
              title="Store Location"
            ></iframe>
          </div>
        </div>
      </section>
    </div>
  );
}
