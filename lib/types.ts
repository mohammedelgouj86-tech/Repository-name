export interface Product {
  id: string;
  name: string;
  nameAr: string;
  description: string;
  descriptionAr: string;
  price: number; // in MAD
  compareAtPrice?: number; // original price for discount
  costPrice?: number; // admin only
  category: 'men' | 'women' | 'unisex' | 'gulf';
  size: string; // e.g. "100ml", "50ml Extrait"
  images: string[];
  stock: number;
  isFeatured: boolean;
  isNewArrival: boolean;
  brand: string;
  rating: number;
  reviewsCount: number;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Order {
  id: string;
  customerName: string;
  phone: string;
  city: string;
  address: string;
  notes?: string;
  items: {
    productId: string;
    productName: string;
    price: number;
    quantity: number;
  }[];
  totalAmount: number;
  shippingFee: number;
  status: 'pending' | 'confirmed' | 'shipped' | 'delivered' | 'cancelled';
  createdAt: string;
  paymentMethod: 'cod'; // Cash on Delivery
}

export interface StoreSettings {
  storeName: string;
  storeNameAr: string;
  whatsappNumber: string;
  phoneNumber: string;
  address: string;
  addressAr: string;
  deliveryFee: number;
  cities: string[];
  googleMapsUrl: string;
  openingHours: string;
  adminUsername?: string;
  adminPasswordHash?: string;
  adminEmail?: string;
}

