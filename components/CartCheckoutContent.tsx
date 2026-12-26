'use client';

'tsx';
'use client';

import React, { useState } from 'react';
import { useStore } from '@/lib/storeContext';
import { Trash2, Plus, Minus, ShoppingBag, ArrowRight, CheckCircle2, Send } from "@/components/ui/lucide";
import Link from 'next/link';

export default function CartCheckoutContent() {
  const { cart, updateQuantity, removeFromCart, cartTotal, settings, createOrder, generateWhatsAppLink } = useStore();

  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState(settings.cities[0] || 'الدار البيضاء (Casablanca)');
  const [address, setAddress] = useState('');
  const [notes, setNotes] = useState('');
  const [completedOrder, setCompletedOrder] = useState<any | null>(null);

  const shippingFee = cartTotal >= 500 || cartTotal === 0 ? 0 : settings.deliveryFee;
  const finalTotal = cartTotal + shippingFee;

  const handleSubmitOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName || !phone || !address) {
      alert('يرجى ملء جميع الحقول الإلزامية (الاسم، الهاتف، والعنوان)');
      return;
    }

    const order = createOrder({
      customerName,
      phone,
      city,
      address,
      notes,
      items: cart.map(item => ({
        productId: item.product.id,
        productName: item.product.nameAr,
        price: item.product.price,
        quantity: item.quantity
      })),
      totalAmount: finalTotal,
      shippingFee,
      paymentMethod: 'cod'
    });

    setCompletedOrder(order);
  };

  if (completedOrder) {
    const waLink = generateWhatsAppLink(completedOrder);
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center">
        <div className="bg-[#141414] p-10 rounded-3xl border border-[#d4af37]/40 shadow-2xl space-y-6">
          <div className="w-20 h-20 bg-[#d4af37]/20 text-[#d4af37] rounded-full flex items-center justify-center mx-auto border border-[#d4af37]">
            <CheckCircle2 size={40} />
          </div>
          <h1 className="text-3xl font-serif font-bold text-white">تم استلام طلبك بنجاح!</h1>
          <p className="text-sm text-zinc-300">
            رقم الطلب الخاص بك: <strong className="text-[#d4af37]">{completedOrder.id}</strong>
          </p>
          <p className="text-xs text-zinc-400 max-w-md mx-auto">
            شكراً لتسوقك معنا في {settings.storeNameAr}. لتأكيد الطلب بشكل سريع والتوصيل الفوري، يرجى النقر على زر الواتساب أدناه لإرسال تفاصيل الطلب مباشرة إلى فريق خدمة العملاء.
          </p>

          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={waLink}
              target="_blank"
              rel="noreferrer"
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-green-600 hover:bg-green-700 text-white font-bold text-sm tracking-wider uppercase shadow-xl flex items-center justify-center gap-2 transition-all"
            >
              <Send size={18} /> تأكيد عبر واتساب الآن
            </a>
            <Link
              href="/"
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-[#1a1a1a] border border-[#d4af37]/40 text-[#d4af37] font-bold text-sm tracking-wider uppercase hover:bg-[#242424] transition-all"
            >
              العودة للرئيسية
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-24 text-center space-y-6">
        <div className="w-24 h-24 bg-[#1a1a1a] text-[#d4af37] rounded-full flex items-center justify-center mx-auto border border-[#d4af37]/30">
          <ShoppingBag size={42} />
        </div>
        <h1 className="text-3xl font-serif font-bold text-white">سلة التسوق فارغة</h1>
        <p className="text-sm text-zinc-400">لم تقم بإضافة أي عطور إلى سلة التسوق حتى الآن.</p>
        <div>
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-[#d4af37] text-black font-bold text-xs uppercase tracking-wider shadow-lg hover:bg-[#aa820a] transition-all"
          >
            تصفح عطورنا الملكية <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl font-serif font-bold text-white mb-8 text-center">سلة التسوق وإتمام الطلب</h1>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Cart Items List */}
        <div className="lg:col-span-7 space-y-4">
          <h2 className="text-lg font-serif font-bold text-white mb-4">المنتجات المختارة ({cart.length})</h2>
          {cart.map(item => (
            <div key={item.product.id} className="bg-[#141414] p-4 rounded-2xl border border-zinc-800 flex items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <img src={item.product.images[0]} alt={item.product.nameAr} className="w-16 h-16 object-cover rounded-xl border border-zinc-700" />
                <div>
                  <h3 className="font-serif font-bold text-white text-sm">{item.product.nameAr}</h3>
                  <span className="text-xs text-[#d4af37]">{item.product.price} درهم</span>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex items-center border border-zinc-700 rounded-lg bg-[#1a1a1a]">
                  <button
                    onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                    className="p-1.5 text-zinc-400 hover:text-white"
                  >
                    <Minus size={14} />
                  </button>
                  <span className="px-3 text-xs font-bold text-white">{item.quantity}</span>
                  <button
                    onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                    className="p-1.5 text-zinc-400 hover:text-white"
                  >
                    <Plus size={14} />
                  </button>
                </div>

                <button
                  onClick={() => removeFromCart(item.product.id)}
                  className="p-2 text-red-400 hover:text-red-300 transition-colors"
                  title="حذف"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Checkout Form */}
        <div className="lg:col-span-5 bg-[#141414] p-6 rounded-2xl border border-[#d4af37]/30 shadow-xl">
          <h2 className="text-lg font-serif font-bold text-white mb-6">معلومات التوصيل (الدفع عند الاستلام)</h2>

          <form onSubmit={handleSubmitOrder} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-zinc-300 mb-1.5">الاسم الكامل *</label>
              <input
                type="text"
                required
                placeholder="مثال: يوسف العلوي"
                value={customerName}
                onChange={e => setCustomerName(e.target.value)}
                className="w-full bg-[#1a1a1a] border border-zinc-800 rounded-xl px-4 py-2.5 text-xs text-white focus:border-[#d4af37] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-zinc-300 mb-1.5">رقم الهاتف (للتأكيد) *</label>
              <input
                type="tel"
                required
                placeholder="06XXXXXXXX"
                value={phone}
                onChange={e => setPhone(e.target.value)}
                className="w-full bg-[#1a1a1a] border border-zinc-800 rounded-xl px-4 py-2.5 text-xs text-white focus:border-[#d4af37] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-zinc-300 mb-1.5">المدينة *</label>
              <select
                value={city}
                onChange={e => setCity(e.target.value)}
                className="w-full bg-[#1a1a1a] border border-zinc-800 rounded-xl px-4 py-2.5 text-xs text-white focus:border-[#d4af37] focus:outline-none"
              >
                {settings.cities.map((c, i) => (
                  <option key={i} value={c}>{c}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-zinc-300 mb-1.5">العنوان التفصيلي (الشارع، الحي، رقم المنزل) *</label>
              <textarea
                required
                rows={2}
                placeholder="شارع محمد الخامس، عمارة 12، الشقة 4"
                value={address}
                onChange={e => setAddress(e.target.value)}
                className="w-full bg-[#1a1a1a] border border-zinc-800 rounded-xl px-4 py-2.5 text-xs text-white focus:border-[#d4af37] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-zinc-300 mb-1.5">ملاحظات التوصيل (اختياري)</label>
              <input
                type="text"
                placeholder="وقت التوصيل المفضل أو علامات مميزة..."
                value={notes}
                onChange={e => setNotes(e.target.value)}
                className="w-full bg-[#1a1a1a] border border-zinc-800 rounded-xl px-4 py-2.5 text-xs text-white focus:border-[#d4af37] focus:outline-none"
              />
            </div>

            <div className="pt-4 border-t border-zinc-800 space-y-2 text-xs text-zinc-300">
              <div className="flex justify-between">
                <span>مجموع المنتجات:</span>
                <span className="font-bold text-white">{cartTotal} درهم</span>
              </div>
              <div className="flex justify-between">
                <span>رسوم التوصيل:</span>
                <span className="font-bold text-white">
                  {shippingFee === 0 ? <strong className="text-green-400">مجاني (توصيل مجاني)</strong> : `${shippingFee} درهم`}
                </span>
              </div>
              <div className="flex justify-between text-sm pt-2 border-t border-zinc-800 font-bold text-[#d4af37]">
                <span>المجموع الكلي:</span>
                <span>{finalTotal} درهم</span>
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-4 rounded-xl bg-gradient-to-r from-[#d4af37] to-[#aa820a] text-black font-bold text-sm tracking-wider uppercase shadow-xl hover:opacity-95 transition-all mt-4"
            >
              تأكيد الطلب والدفع عند الاستلام
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
