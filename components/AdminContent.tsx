'use client';
import React, { useState } from 'react';
import { useStore } from '@/lib/storeContext';
import { Product, Order } from '@/lib/types';
import { LayoutDashboard, Package, ShoppingCart, Settings, Plus, Edit, Trash2, CheckCircle, Clock, Truck, ShieldCheck, X, Lock, Film, User } from "@/components/ui/lucide";

export default function AdminContent() {
  const { products, orders, settings, addProduct, updateProduct, deleteProduct, updateOrderStatus, updateSettings } = useStore();

  // Authentication State
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    if (typeof window !== 'undefined') {
      return sessionStorage.getItem('mr_admin_auth') === 'true';
    }
    return false;
  });
  const [usernameInput, setUsernameInput] = useState('');
  const [passwordInput, setPasswordInput] = useState('');
  const [loginError, setLoginError] = useState('');

  // Owner Account Management state
  const currentAdminUser = settings.adminUsername || 'admin';
  const currentAdminEmail = settings.adminEmail || 'admin@maisonroyale.ma';

  const [newUsername, setNewUsername] = useState(currentAdminUser);
  const [newEmail, setNewEmail] = useState(currentAdminEmail);
  const [currentPasswordForUpdate, setCurrentPasswordForUpdate] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setNewPasswordConfirm] = useState('');
  const [accountMessage, setAccountMessage] = useState({ text: '', type: '' });

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const activeUser = settings.adminUsername || 'admin';
    const activePassHash = settings.adminPasswordHash || 'maisonroyale2026'; // Default password

    if (usernameInput === activeUser && passwordInput === activePassHash) {
      setIsAuthenticated(true);
      sessionStorage.setItem('mr_admin_auth', 'true');
      setLoginError('');
    } else {
      setLoginError('اسم المستخدم أو كلمة المرور غير صحيحة. يرجى المحاولة مرة أخرى.');
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    sessionStorage.removeItem('mr_admin_auth');
  };

  const handleUpdateAccount = (e: React.FormEvent) => {
    e.preventDefault();
    const activePassHash = settings.adminPasswordHash || 'maisonroyale2026';

    if (currentPasswordForUpdate !== activePassHash) {
      setAccountMessage({ text: 'كلمة المرور الحالية غير صحيحة!', type: 'error' });
      return;
    }

    if (newPassword && newPassword !== confirmPassword) {
      setAccountMessage({ text: 'كلمة المرور الجديدة غير متطابقة!', type: 'error' });
      return;
    }

    updateSettings({
      adminUsername: newUsername,
      adminEmail: newEmail,
      ...(newPassword ? { adminPasswordHash: newPassword } : {})
    });

    setCurrentPasswordForUpdate('');
    setNewPassword('');
    setNewPasswordConfirm('');
    setAccountMessage({ text: 'تم تحديث بيانات حساب المالك بنجاح!', type: 'success' });
  };

  const [activeTab, setActiveTab] = useState<'dashboard' | 'products' | 'orders' | 'videos' | 'settings' | 'account'>('dashboard');

  // Product modal state
  const [isProductModalOpen, setIsProductModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  // Form fields for product
  const [nameAr, setNameAr] = useState('');
  const [name, setName] = useState('');
  const [descriptionAr, setDescriptionAr] = useState('');
  const [price, setPrice] = useState(1200);
  const [compareAtPrice, setCompareAtPrice] = useState(1500);
  const [category, setCategory] = useState<'men' | 'women' | 'unisex' | 'gulf'>('men');
  const [size, setSize] = useState('100ml Eau de Parfum');
  const [stock, setStock] = useState(20);
  const [image, setImage] = useState('https://images.unsplash.com/photo-1541643600914-78b084683601?q=80&w=800&auto=format&fit=crop');
  const [isFeatured, setIsFeatured] = useState(true);

  // Settings form state
  const [whatsapp, setWhatsapp] = useState(settings.whatsappNumber);
  const [storeName, setStoreName] = useState(settings.storeName);
  const [storeNameAr, setStoreNameAr] = useState(settings.storeNameAr);
  const [address, setAddress] = useState(settings.address);
  const [deliveryFee, setDeliveryFee] = useState(settings.deliveryFee);

  const openAddProductModal = () => {
    setEditingProduct(null);
    setNameAr('');
    setName('');
    setDescriptionAr('');
    setPrice(1200);
    setCompareAtPrice(1500);
    setCategory('men');
    setSize('100ml Eau de Parfum');
    setStock(20);
    setImage('https://images.unsplash.com/photo-1541643600914-78b084683601?q=80&w=800&auto=format&fit=crop');
    setIsFeatured(true);
    setIsProductModalOpen(true);
  };

  const openEditProductModal = (p: Product) => {
    setEditingProduct(p);
    setNameAr(p.nameAr);
    setName(p.name);
    setDescriptionAr(p.descriptionAr);
    setPrice(p.price);
    setCompareAtPrice(p.compareAtPrice || p.price + 300);
    setCategory(p.category);
    setSize(p.size);
    setStock(p.stock);
    setImage(p.images[0] || '');
    setIsFeatured(p.isFeatured);
    setIsProductModalOpen(true);
  };

  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingProduct) {
      updateProduct({
        ...editingProduct,
        nameAr,
        name: name || nameAr,
        descriptionAr,
        description: descriptionAr,
        price: Number(price),
        compareAtPrice: Number(compareAtPrice),
        category,
        size,
        stock: Number(stock),
        images: [image],
        isFeatured
      });
    } else {
      addProduct({
        nameAr,
        name: name || nameAr,
        descriptionAr,
        description: descriptionAr,
        price: Number(price),
        compareAtPrice: Number(compareAtPrice),
        costPrice: Number(price) * 0.4,
        category,
        size,
        images: [image],
        stock: Number(stock),
        isFeatured,
        isNewArrival: true,
        brand: 'Maison Royale',
        rating: 5.0,
        reviewsCount: 1
      });
    }
    setIsProductModalOpen(false);
  };

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    updateSettings({
      whatsappNumber: whatsapp,
      storeName,
      storeNameAr,
      address,
      deliveryFee: Number(deliveryFee)
    });
    alert('تم حفظ إعدادات المتجر بنجاح!');
  };

  const totalSales = orders.reduce((sum, o) => sum + o.totalAmount, 0);

  if (!isAuthenticated) {
    return (
      <div className="max-w-md mx-auto my-20 px-4">
        <div className="bg-[#141414] border border-[#d4af37]/40 rounded-3xl p-8 shadow-2xl space-y-6">
          <div className="text-center space-y-2">
            <div className="w-12 h-12 rounded-2xl bg-[#d4af37]/20 border border-[#d4af37]/40 flex items-center justify-center mx-auto text-[#d4af37]">
              <Lock size={24} />
            </div>
            <h1 className="text-2xl font-serif font-bold text-white">تسجيل دخول الإدارة</h1>
            <p className="text-xs text-zinc-400">منطقة محمية خاصة بمالك ومتجر Maison Royale Maroc</p>
          </div>

          {loginError && (
            <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-xs text-center">
              {loginError}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-zinc-300 mb-1.5">اسم المستخدم</label>
              <input
                type="text"
                required
                value={usernameInput}
                onChange={e => setUsernameInput(e.target.value)}
                placeholder="admin"
                className="w-full bg-[#1a1a1a] border border-zinc-800 rounded-xl px-4 py-3 text-xs text-white focus:border-[#d4af37] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-zinc-300 mb-1.5">كلمة المرور</label>
              <input
                type="password"
                required
                value={passwordInput}
                onChange={e => setPasswordInput(e.target.value)}
                placeholder="••••••••••••"
                className="w-full bg-[#1a1a1a] border border-zinc-800 rounded-xl px-4 py-3 text-xs text-white focus:border-[#d4af37] focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3.5 bg-gradient-to-r from-[#d4af37] via-[#f7efd2] to-[#aa820a] text-black font-bold text-xs rounded-xl shadow-lg hover:opacity-95 transition-all uppercase tracking-wider mt-2"
            >
              تسجيل الدخول الآمن
            </button>
          </form>

          <div className="pt-4 border-t border-zinc-800 text-center text-[10px] text-zinc-500">
            اسم المستخدم الافتراضي: <code className="text-[#d4af37]">{settings.adminUsername || 'admin'}</code> | كلمة المرور: <code className="text-[#d4af37]">maisonroyale2026</code>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-8 pb-6 border-b border-zinc-800 gap-4">
        <div>
          <h1 className="text-3xl font-serif font-bold text-white">لوحة التحكم الإدارية</h1>
          <p className="text-xs text-zinc-400">إدارة المنتجات، الطلبات، إعدادات المتجر وحساب المالك</p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {[
            { id: 'dashboard', label: 'الرئيسية', icon: LayoutDashboard },
            { id: 'products', label: 'المنتجات', icon: Package },
            { id: 'orders', label: 'الطلبات', icon: ShoppingCart },
            { id: 'videos', label: 'الفيديوهات', icon: Film },
            { id: 'settings', label: 'الإعدادات', icon: Settings },
            { id: 'account', label: 'حساب المالك', icon: User },
          ].map(tab => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                  activeTab === tab.id
                    ? 'bg-[#d4af37] text-black shadow-lg'
                    : 'bg-[#161616] text-zinc-300 hover:bg-[#202020] border border-zinc-800'
                }`}
              >
                <Icon size={16} /> {tab.label}
              </button>
            );
          })}
          <button
            onClick={handleLogout}
            className="px-4 py-2.5 rounded-xl text-xs font-semibold bg-red-500/20 border border-red-500/30 text-red-300 hover:bg-red-500/30 transition-all"
          >
            خروج
          </button>
        </div>
      </div>

      {activeTab === 'dashboard' && (
        <div className="space-y-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-[#141414] p-6 rounded-2xl border border-[#d4af37]/30 shadow-xl">
              <span className="text-xs text-zinc-400 block mb-1">إجمالي المبيعات</span>
              <h3 className="text-2xl font-bold text-[#d4af37]">{totalSales} درهم</h3>
            </div>
            <div className="bg-[#141414] p-6 rounded-2xl border border-[#d4af37]/30 shadow-xl">
              <span className="text-xs text-zinc-400 block mb-1">إجمالي الطلبات</span>
              <h3 className="text-2xl font-bold text-white">{orders.length} طلب</h3>
            </div>
            <div className="bg-[#141414] p-6 rounded-2xl border border-[#d4af37]/30 shadow-xl">
              <span className="text-xs text-zinc-400 block mb-1">المنتجات في المتجر</span>
              <h3 className="text-2xl font-bold text-white">{products.length} عطر</h3>
            </div>
            <div className="bg-[#141414] p-6 rounded-2xl border border-[#d4af37]/30 shadow-xl">
              <span className="text-xs text-zinc-400 block mb-1">حالة المتجر</span>
              <h3 className="text-2xl font-bold text-green-400">يعمل بنجاح (COD)</h3>
            </div>
          </div>

          <div className="bg-[#141414] p-6 rounded-2xl border border-zinc-800">
            <h3 className="text-lg font-serif font-bold text-white mb-4">أحدث الطلبات الواردة</h3>
            {orders.length === 0 ? (
              <p className="text-xs text-zinc-400 py-6 text-center">لا توجد طلبات جديدة حتى الآن.</p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-right text-xs">
                  <thead>
                    <tr className="border-b border-zinc-800 text-zinc-400">
                      <th className="py-3 px-4">رقم الطلب</th>
                      <th className="py-3 px-4">العميل</th>
                      <th className="py-3 px-4">المدينة</th>
                      <th className="py-3 px-4">الهاتف</th>
                      <th className="py-3 px-4">المجموع</th>
                      <th className="py-3 px-4">الحالة</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-800 text-zinc-300">
                    {orders.slice(0, 5).map(o => (
                      <tr key={o.id}>
                        <td className="py-3 px-4 font-bold text-[#d4af37]">{o.id}</td>
                        <td className="py-3 px-4 text-white">{o.customerName}</td>
                        <td className="py-3 px-4">{o.city}</td>
                        <td className="py-3 px-4" dir="ltr">{o.phone}</td>
                        <td className="py-3 px-4 font-bold">{o.totalAmount} درهم</td>
                        <td className="py-3 px-4">
                          <span className="px-2.5 py-1 rounded-full text-[10px] bg-amber-500/20 text-amber-300 border border-amber-500/30">
                            {o.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      )}

      {activeTab === 'products' && (
        <div className="space-y-6">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-serif font-bold text-white">إدارة العطور والمنتجات</h2>
            <button
              onClick={openAddProductModal}
              className="flex items-center gap-2 px-5 py-2.5 bg-[#d4af37] text-black font-bold text-xs rounded-xl shadow-lg hover:bg-[#aa820a] transition-all"
            >
              <Plus size={16} /> إضافة عطر جديد
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.map(product => (
              <div key={product.id} className="bg-[#141414] rounded-2xl border border-zinc-800 overflow-hidden flex flex-col justify-between">
                <div>
                  <img src={product.images[0]} alt={product.nameAr} className="w-full h-48 object-cover" />
                  <div className="p-4 space-y-1">
                    <span className="text-[10px] text-[#d4af37] uppercase">{product.category}</span>
                    <h3 className="font-serif font-bold text-white text-base">{product.nameAr}</h3>
                    <p className="text-xs text-zinc-400 font-bold">{product.price} درهم</p>
                    <p className="text-[10px] text-zinc-500">المخزون: {product.stock} قطع</p>
                  </div>
                </div>
                <div className="p-4 pt-0 flex items-center justify-between border-t border-zinc-800 mt-2">
                  <button
                    onClick={() => openEditProductModal(product)}
                    className="flex items-center gap-1 text-xs text-[#d4af37] hover:underline"
                  >
                    <Edit size={14} /> تعديل
                  </button>
                  <button
                    onClick={() => { if(confirm('هل أنت متأكد من حذف هذا العطر؟')) deleteProduct(product.id); }}
                    className="flex items-center gap-1 text-xs text-red-400 hover:underline"
                  >
                    <Trash2 size={14} /> حذف
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'orders' && (
        <div className="space-y-6">
          <h2 className="text-xl font-serif font-bold text-white">إدارة الطلبات الواردة</h2>
          {orders.length === 0 ? (
            <div className="bg-[#141414] p-12 rounded-2xl border border-zinc-800 text-center text-zinc-400">
              لا توجد طلبات مسجلة حتى الآن.
            </div>
          ) : (
            <div className="space-y-4">
              {orders.map(o => (
                <div key={o.id} className="bg-[#141414] p-6 rounded-2xl border border-zinc-800 space-y-4">
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 pb-4 border-b border-zinc-800">
                    <div>
                      <span className="text-sm font-bold text-[#d4af37]">طلب #{o.id}</span>
                      <p className="text-xs text-zinc-400">{new Date(o.createdAt).toLocaleString('ar-MA')}</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <select
                        value={o.status}
                        onChange={e => updateOrderStatus(o.id, e.target.value as any)}
                        className="bg-[#1a1a1a] border border-zinc-700 rounded-lg px-3 py-1.5 text-xs text-white"
                      >
                        <option value="pending">قيد الانتظار</option>
                        <option value="confirmed">تم التأكيد</option>
                        <option value="shipped">تم الشحن</option>
                        <option value="delivered">تم التوصيل</option>
                        <option value="cancelled">ملغي</option>
                      </select>
                      <span className="font-bold text-white text-sm">{o.totalAmount} درهم</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs text-zinc-300">
                    <div>
                      <p><strong className="text-white">العميل:</strong> {o.customerName}</p>
                      <p><strong className="text-white">الهاتف:</strong> <span dir="ltr">{o.phone}</span></p>
                    </div>
                    <div>
                      <p><strong className="text-white">المدينة:</strong> {o.city}</p>
                      <p><strong className="text-white">العنوان:</strong> {o.address}</p>
                    </div>
                  </div>

                  <div className="pt-2 border-t border-zinc-800">
                    <p className="text-xs font-bold text-[#d4af37] mb-2">المنتجات:</p>
                    <ul className="space-y-1 text-xs text-zinc-300">
                      {o.items.map((item, idx) => (
                        <li key={idx}>- {item.productName} ({item.quantity}x) : {item.price * item.quantity} درهم</li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {activeTab === 'videos' && (
        <div className="bg-[#141414] p-8 rounded-2xl border border-[#d4af37]/30 max-w-2xl mx-auto shadow-xl space-y-6">
          <div>
            <h2 className="text-xl font-serif font-bold text-white mb-2">إدارة فيديوهات الواجهة الرئيسية (Hero Section)</h2>
            <p className="text-xs text-zinc-400">يتم تحميل وعرض الفيديوهات تلقائياً في خلفية الصفحة الرئيسية للشاشات الكبيرة والهواتف.</p>
          </div>

          <div className="space-y-6 pt-4">
            <div className="p-5 rounded-2xl bg-[#1a1a1a] border border-zinc-800 space-y-3">
              <h3 className="text-sm font-bold text-[#d4af37]">🎬 فيديو الحاسوب (Desktop Horizontal)</h3>
              <p className="text-xs text-zinc-400">الملف الحالي المستخدم: <code className="text-white bg-black px-2 py-1 rounded">/videos/desktop.mp4</code></p>
              <div className="text-[11px] text-zinc-400 bg-black/40 p-3 rounded-xl border border-zinc-800">
                لإستبدال الفيديو، قم بوضع ملف الفيديو الجديد باسم <code className="text-[#d4af37]">desktop.mp4</code> داخل مجلد <code className="text-[#d4af37]">public/videos/</code> مباشرة عبر الخادم أو مستودع الكود.
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-[#1a1a1a] border border-zinc-800 space-y-3">
              <h3 className="text-sm font-bold text-[#d4af37]">📱 فيديو الهاتف (Mobile Vertical)</h3>
              <p className="text-xs text-zinc-400">الملف الحالي المستخدم: <code className="text-white bg-black px-2 py-1 rounded">/videos/mobile.mp4</code></p>
              <div className="text-[11px] text-zinc-400 bg-black/40 p-3 rounded-xl border border-zinc-800">
                لإستبدال الفيديو، قم بوضع ملف الفيديو الجديد باسم <code className="text-[#d4af37]">mobile.mp4</code> داخل مجلد <code className="text-[#d4af37]">public/videos/</code> مباشرة عبر الخادم أو مستودع الكود.
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'account' && (
        <div className="bg-[#141414] p-8 rounded-2xl border border-[#d4af37]/30 max-w-2xl mx-auto shadow-xl space-y-6">
          <div>
            <h2 className="text-xl font-serif font-bold text-white mb-2">إدارة حساب مالك المتجر (Owner Account)</h2>
            <p className="text-xs text-zinc-400">تعديل اسم المستخدم، البريد الإلكتروني، وتغيير كلمة المرور الخاصة بلوحة التحكم.</p>
          </div>

          {accountMessage.text && (
            <div className={`p-4 rounded-xl text-xs text-center border ${
              accountMessage.type === 'success'
                ? 'bg-green-500/10 border-green-500/30 text-green-300'
                : 'bg-red-500/10 border-red-500/30 text-red-300'
            }`}>
              {accountMessage.text}
            </div>
          )}

          <form onSubmit={handleUpdateAccount} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-zinc-300 mb-1.5">اسم مستخدم الإدارة الجديد</label>
              <input
                type="text"
                required
                value={newUsername}
                onChange={e => setNewUsername(e.target.value)}
                className="w-full bg-[#1a1a1a] border border-zinc-800 rounded-xl px-4 py-2.5 text-xs text-white focus:border-[#d4af37] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-zinc-300 mb-1.5">البريد الإلكتروني للمالك</label>
              <input
                type="email"
                required
                value={newEmail}
                onChange={e => setNewEmail(e.target.value)}
                className="w-full bg-[#1a1a1a] border border-zinc-800 rounded-xl px-4 py-2.5 text-xs text-white focus:border-[#d4af37] focus:outline-none"
                dir="ltr"
              />
            </div>

            <div className="pt-4 border-t border-zinc-800">
              <h3 className="text-sm font-bold text-[#d4af37] mb-3">🔒 تغيير كلمة المرور</h3>

              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-zinc-300 mb-1.5">كلمة المرور الحالية (مطلوبة للتأكيد) *</label>
                  <input
                    type="password"
                    required
                    value={currentPasswordForUpdate}
                    onChange={e => setCurrentPasswordForUpdate(e.target.value)}
                    placeholder="••••••••••••"
                    className="w-full bg-[#1a1a1a] border border-zinc-800 rounded-xl px-4 py-2.5 text-xs text-white focus:border-[#d4af37] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-zinc-300 mb-1.5">كلمة المرور الجديدة (اختياري)</label>
                  <input
                    type="password"
                    value={newPassword}
                    onChange={e => setNewPassword(e.target.value)}
                    placeholder="••••••••••••"
                    className="w-full bg-[#1a1a1a] border border-zinc-800 rounded-xl px-4 py-2.5 text-xs text-white focus:border-[#d4af37] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-zinc-300 mb-1.5">تأكيد كلمة المرور الجديدة</label>
                  <input
                    type="password"
                    value={confirmPassword}
                    onChange={e => setNewPasswordConfirm(e.target.value)}
                    placeholder="••••••••••••"
                    className="w-full bg-[#1a1a1a] border border-zinc-800 rounded-xl px-4 py-2.5 text-xs text-white focus:border-[#d4af37] focus:outline-none"
                  />
                </div>
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3.5 bg-[#d4af37] text-black font-bold text-xs rounded-xl shadow-lg hover:bg-[#aa820a] transition-all mt-6 uppercase tracking-wider"
            >
              حفظ وتحديث بيانات الحساب
            </button>
          </form>
        </div>
      )}

      {activeTab === 'settings' && (
        <div className="bg-[#141414] p-8 rounded-2xl border border-[#d4af37]/30 max-w-2xl mx-auto shadow-xl">
          <h2 className="text-xl font-serif font-bold text-white mb-6">إعدادات المتجر العامة والواتساب</h2>

          <form onSubmit={handleSaveSettings} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-zinc-300 mb-1.5">رقم الواتساب لاستقبال الطلبات</label>
              <input
                type="text"
                value={whatsapp}
                onChange={e => setWhatsapp(e.target.value)}
                className="w-full bg-[#1a1a1a] border border-zinc-800 rounded-xl px-4 py-2.5 text-xs text-white focus:border-[#d4af37] focus:outline-none"
                dir="ltr"
              />
              <p className="text-[10px] text-zinc-500 mt-1">مثال: +212600000000</p>
            </div>

            <div>
              <label className="block text-xs font-semibold text-zinc-300 mb-1.5">اسم المتجر (إنجليزي)</label>
              <input
                type="text"
                value={storeName}
                onChange={e => setStoreName(e.target.value)}
                className="w-full bg-[#1a1a1a] border border-zinc-800 rounded-xl px-4 py-2.5 text-xs text-white focus:border-[#d4af37] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-zinc-300 mb-1.5">اسم المتجر (عربي)</label>
              <input
                type="text"
                value={storeNameAr}
                onChange={e => setStoreNameAr(e.target.value)}
                className="w-full bg-[#1a1a1a] border border-zinc-800 rounded-xl px-4 py-2.5 text-xs text-white focus:border-[#d4af37] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-zinc-300 mb-1.5">عنوان صالة العرض</label>
              <input
                type="text"
                value={address}
                onChange={e => setAddress(e.target.value)}
                className="w-full bg-[#1a1a1a] border border-zinc-800 rounded-xl px-4 py-2.5 text-xs text-white focus:border-[#d4af37] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-zinc-300 mb-1.5">رسوم التوصيل الافتراضية (درهم)</label>
              <input
                type="number"
                value={deliveryFee}
                onChange={e => setDeliveryFee(Number(e.target.value))}
                className="w-full bg-[#1a1a1a] border border-zinc-800 rounded-xl px-4 py-2.5 text-xs text-white focus:border-[#d4af37] focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3.5 bg-[#d4af37] text-black font-bold text-xs rounded-xl shadow-lg hover:bg-[#aa820a] transition-all mt-6"
            >
              حفظ التعديلات
            </button>
          </form>
        </div>
      )}

      {isProductModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-[#141414] border border-[#d4af37]/40 rounded-2xl max-w-lg w-full p-6 space-y-6 shadow-2xl my-8">
            <div className="flex justify-between items-center pb-4 border-b border-zinc-800">
              <h3 className="text-lg font-serif font-bold text-white">
                {editingProduct ? 'تعديل العطر' : 'إضافة عطر جديد'}
              </h3>
              <button onClick={() => setIsProductModalOpen(false)} className="text-zinc-400 hover:text-white">
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSaveProduct} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-zinc-300 mb-1">اسم العطر بالعربية *</label>
                <input
                  type="text"
                  required
                  value={nameAr}
                  onChange={e => setNameAr(e.target.value)}
                  className="w-full bg-[#1a1a1a] border border-zinc-800 rounded-xl px-4 py-2 text-xs text-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-zinc-300 mb-1">السعر (درهم) *</label>
                  <input
                    type="number"
                    required
                    value={price}
                    onChange={e => setPrice(Number(e.target.value))}
                    className="w-full bg-[#1a1a1a] border border-zinc-800 rounded-xl px-4 py-2 text-xs text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-zinc-300 mb-1">السعر قبل التخفيض</label>
                  <input
                    type="number"
                    value={compareAtPrice}
                    onChange={e => setCompareAtPrice(Number(e.target.value))}
                    className="w-full bg-[#1a1a1a] border border-zinc-800 rounded-xl px-4 py-2 text-xs text-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-zinc-300 mb-1">التصنيف *</label>
                  <select
                    value={category}
                    onChange={e => setCategory(e.target.value as any)}
                    className="w-full bg-[#1a1a1a] border border-zinc-800 rounded-xl px-4 py-2 text-xs text-white"
                  >
                    <option value="men">عطور الرجال</option>
                    <option value="women">عطور النساء</option>
                    <option value="gulf">العطور الخليجية</option>
                    <option value="unisex">للجنسين</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-zinc-300 mb-1">الحجم *</label>
                  <input
                    type="text"
                    required
                    value={size}
                    onChange={e => setSize(e.target.value)}
                    className="w-full bg-[#1a1a1a] border border-zinc-800 rounded-xl px-4 py-2 text-xs text-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-zinc-300 mb-1">رابط صورة العطر (URL)</label>
                <input
                  type="text"
                  required
                  value={image}
                  onChange={e => setImage(e.target.value)}
                  className="w-full bg-[#1a1a1a] border border-zinc-800 rounded-xl px-4 py-2 text-xs text-white"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-zinc-300 mb-1">الوصف بالعربية *</label>
                <textarea
                  rows={2}
                  required
                  value={descriptionAr}
                  onChange={e => setDescriptionAr(e.target.value)}
                  className="w-full bg-[#1a1a1a] border border-zinc-800 rounded-xl px-4 py-2 text-xs text-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-zinc-300 mb-1">المخزون *</label>
                  <input
                    type="number"
                    required
                    value={stock}
                    onChange={e => setStock(Number(e.target.value))}
                    className="w-full bg-[#1a1a1a] border border-zinc-800 rounded-xl px-4 py-2 text-xs text-white"
                  />
                </div>
                <div className="flex items-center pt-6">
                  <label className="flex items-center gap-2 cursor-pointer text-xs text-white">
                    <input
                      type="checkbox"
                      checked={isFeatured}
                      onChange={e => setIsFeatured(e.target.checked)}
                      className="rounded bg-zinc-800 border-zinc-700 text-[#d4af37]"
                    />
                    عطر مميز في الرئيسية
                  </label>
                </div>
              </div>

              <div className="pt-4 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsProductModalOpen(false)}
                  className="px-5 py-2.5 rounded-xl bg-zinc-800 text-white text-xs font-semibold"
                >
                  إلغاء
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-[#d4af37] text-black text-xs font-bold shadow-lg"
                >
                  حفظ العطر
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
