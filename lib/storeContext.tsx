'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { Product, Order, StoreSettings, CartItem } from './types';
import { INITIAL_PRODUCTS, INITIAL_SETTINGS } from './data';

interface StoreContextType {
  products: Product[];
  orders: Order[];
  settings: StoreSettings;
  cart: CartItem[];
  addToCart: (product: Product, quantity?: number) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  cartTotal: number;
  cartCount: number;
  addProduct: (product: Omit<Product, 'id'>) => void;
  updateProduct: (product: Product) => void;
  deleteProduct: (id: string) => void;
  createOrder: (orderData: Omit<Order, 'id' | 'createdAt' | 'status'>) => Order;
  updateOrderStatus: (orderId: string, status: Order['status']) => void;
  updateSettings: (newSettings: Partial<StoreSettings>) => void;
  generateWhatsAppLink: (order: Order) => string;
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [orders, setOrders] = useState<Order[]>([]);
  const [settings, setSettings] = useState<StoreSettings>(INITIAL_SETTINGS);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isInitialized, setIsInitialized] = useState(false);

  useEffect(() => {
    try {
      const savedProducts = localStorage.getItem('maison_royale_products');
      const savedOrders = localStorage.getItem('maison_royale_orders');
      const savedSettings = localStorage.getItem('maison_royale_settings');
      const savedCart = localStorage.getItem('maison_royale_cart');

      if (savedProducts) setProducts(JSON.parse(savedProducts));
      if (savedOrders) setOrders(JSON.parse(savedOrders));
      if (savedSettings) setSettings(JSON.parse(savedSettings));
      if (savedCart) setCart(JSON.parse(savedCart));
    } catch (e) {
      console.error('Failed to load from localStorage', e);
    }
    setIsInitialized(true);
  }, []);

  useEffect(() => {
    if (!isInitialized) return;
    try {
      localStorage.setItem('maison_royale_products', JSON.stringify(products));
      localStorage.setItem('maison_royale_orders', JSON.stringify(orders));
      localStorage.setItem('maison_royale_settings', JSON.stringify(settings));
      localStorage.setItem('maison_royale_cart', JSON.stringify(cart));
    } catch (e) {
      console.error('Failed to save to localStorage', e);
    }
  }, [products, orders, settings, cart, isInitialized]);

  const addToCart = (product: Product, quantity = 1) => {
    setCart(prev => {
      const existing = prev.find(item => item.product.id === product.id);
      if (existing) {
        return prev.map(item =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { product, quantity }];
    });
  };

  const removeFromCart = (productId: string) => {
    setCart(prev => prev.filter(item => item.product.id !== productId));
  };

  const updateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart(prev =>
      prev.map(item =>
        item.product.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const clearCart = () => setCart([]);

  const cartTotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const addProduct = (productData: Omit<Product, 'id'>) => {
    const newProduct: Product = {
      ...productData,
      id: 'p_' + Date.now()
    };
    setProducts(prev => [newProduct, ...prev]);
  };

  const updateProduct = (updatedProduct: Product) => {
    setProducts(prev => prev.map(p => p.id === updatedProduct.id ? updatedProduct : p));
  };

  const deleteProduct = (id: string) => {
    setProducts(prev => prev.filter(p => p.id !== id));
  };

  const createOrder = (orderData: Omit<Order, 'id' | 'createdAt' | 'status'>) => {
    const newOrder: Order = {
      ...orderData,
      id: 'MR-' + Math.floor(100000 + Math.random() * 900000),
      status: 'pending',
      createdAt: new Date().toISOString()
    };
    setOrders(prev => [newOrder, ...prev]);
    clearCart();
    return newOrder;
  };

  const updateOrderStatus = (orderId: string, status: Order['status']) => {
    setOrders(prev => prev.map(o => o.id === orderId ? { ...o, status } : o));
  };

  const updateSettings = (newSettings: Partial<StoreSettings>) => {
    setSettings(prev => ({ ...prev, ...newSettings }));
  };

  const generateWhatsAppLink = (order: Order) => {
    const phone = settings.whatsappNumber.replace(/[^0-9+]/g, '');
    const itemsList = order.items
      .map(i => `- ${i.productName} (${i.quantity}x) : ${i.price * i.quantity} درهم`)
      .join('\n');

    const text = `👑 *طلب جديد من متجر ${settings.storeNameAr}* 👑\n\n` +
      `📌 *رقم الطلب:* ${order.id}\n` +
      `👤 *الاسم:* ${order.customerName}\n` +
      `📞 *الهاتف:* ${order.phone}\n` +
      `🏙️ *المدينة:* ${order.city}\n` +
      `📍 *العنوان:* ${order.address}\n` +
      (order.notes ? `📝 *ملاحظات:* ${order.notes}\n` : '') +
      `\n📦 *المنتجات المطلوبة:*\n${itemsList}\n\n` +
      `🚚 *رسوم التوصيل:* ${order.shippingFee} درهم\n` +
      `💰 *المجموع الإجمالي:* *${order.totalAmount} درهم*\n` +
      `💳 *طريقة الدفع:* الدفع عند الاستلام (COD)\n\n` +
      `شكراً لتسوقكم معنا! يرجى تأكيد الطلب.`;

    return `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
  };

  return (
    <StoreContext.Provider
      value={{
        products,
        orders,
        settings,
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        cartTotal,
        cartCount,
        addProduct,
        updateProduct,
        deleteProduct,
        createOrder,
        updateOrderStatus,
        updateSettings,
        generateWhatsAppLink
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};

export const useStore = () => {
  const context = useContext(StoreContext);
  if (!context) {
    throw new Error('useStore must be used within a StoreProvider');
  }
  return context;
};
