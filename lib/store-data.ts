export interface Product {
  id: string;
  nameAr: string;
  nameFr: string;
  nameEn: string;
  descriptionAr: string;
  descriptionFr: string;
  descriptionEn: string;
  price: number; // in MAD
  costPrice?: number; // admin only
  compareAtPrice?: number; // discount price
  category: 'men' | 'women' | 'unisex' | 'gulf' | 'special';
  brand: string;
  volume: string; // e.g. "100ml"
  images: string[];
  stock: number;
  isFeatured: boolean;
  isNewArrival: boolean;
  specifications: {
    topNotes: string;
    heartNotes: string;
    baseNotes: string;
    longevity: string;
    sillage: string;
  };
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
    name: string;
    price: number;
    quantity: number;
    image: string;
    volume: string;
  }[];
  subtotal: number;
  deliveryFee: number;
  total: number;
  status: 'pending' | 'confirmed' | 'shipped' | 'delivered' | 'cancelled';
  paymentMethod: 'cod' | 'online_prepared';
  createdAt: string;
}

export interface StoreSettings {
  storeNameAr: string;
  storeNameFr: string;
  storeNameEn: string;
  whatsappNumber: string;
  phoneNumber: string;
  address: string;
  city: string;
  googleMapsUrl: string;
  deliveryFeeOujda: number;
  deliveryFeeOther: number;
  openingHours: string;
  heroTitleAr: string;
  heroSubtitleAr: string;
  primaryColor: string;
}

export const INITIAL_SETTINGS: StoreSettings = {
  storeNameAr: 'عطور المغرب الفاخرة',
  storeNameFr: 'Parfums de Luxe Maroc',
  storeNameEn: 'Morocco Luxury Perfumes',
  whatsappNumber: '+212600000000',
  phoneNumber: '+212 6 00 00 00 00',
  address: 'شارع محمد الخامس، وجدة، المغرب',
  city: 'وجدة',
  googleMapsUrl: 'https://maps.google.com/?q=Oujda+Morocco',
  deliveryFeeOujda: 20,
  deliveryFeeOther: 40,
  openingHours: 'السبت - الخميس: 9:00 صباحاً - 10:00 مساءً',
  heroTitleAr: 'عطور ملكية فاخرة تصنع حضورك',
  heroSubtitleAr: 'أرقى العطور الشرقية والفرنسية والخليجية بتوقيع مغربي أصيل في وجدة',
  primaryColor: '#D4AF37', // Gold
};

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'prod-1',
    nameAr: 'عطر الملكي الأربعي',
    nameFr: 'Royal Al-Arbeii',
    nameEn: 'Royal Al-Arbeii',
    descriptionAr: 'مزيج ساحر من العود الفاخر والمسك الأبيض مع لمسات من الورد الطائفي والعنبر الخشبي.',
    descriptionFr: 'Un mélange enchanteur de oud luxueux et de musc blanc.',
    descriptionEn: 'An enchanting blend of luxurious oud and white musk.',
    price: 850,
    costPrice: 400,
    compareAtPrice: 1100,
    category: 'gulf',
    brand: 'Royal Oud Maroc',
    volume: '100ml',
    images: [
      'https://images.unsplash.com/photo-1523293182086-7651a899d37f?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&q=80&w=800',
    ],
    stock: 25,
    isFeatured: true,
    isNewArrival: true,
    specifications: {
      topNotes: 'الزعفران، الهيل، البرغموت',
      heartNotes: 'الورد الطائفي، العود المعتق، الباتشولي',
      baseNotes: 'العنبر، المسك الأبيض، خشب الصندل',
      longevity: 'يدوم لأكثر من 24 ساعة',
      sillage: 'قوي وفخم جداً',
    },
  },
  {
    id: 'prod-2',
    nameAr: 'عنبر وجدة الذهبي',
    nameFr: 'Ambre Doré d’Oujda',
    nameEn: 'Oujda Golden Amber',
    descriptionAr: 'عطر شرقي دافئ يجسد عراقة الشرق وأناقة الغرب بنفحات العنبر الخشبي والفانيليا.',
    descriptionFr: 'Un parfum oriental chaleureux incarnant l’élégance.',
    descriptionEn: 'A warm oriental fragrance embodying elegance and luxury.',
    price: 650,
    costPrice: 300,
    compareAtPrice: 800,
    category: 'unisex',
    brand: 'Maison Oujda',
    volume: '100ml',
    images: [
      'https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&q=80&w=800',
    ],
    stock: 18,
    isFeatured: true,
    isNewArrival: false,
    specifications: {
      topNotes: 'البرغموت الإيطالي، الفلفل الوردي',
      heartNotes: 'العنبر الذهبي، خشب الأرز',
      baseNotes: 'الفانيليا البوربون، المسك، الجلود الفاخرة',
      longevity: '12-16 ساعة',
      sillage: 'متوسط إلى قوي',
    },
  },
  {
    id: 'prod-3',
    nameAr: 'نفحات الأطلس للرجال',
    nameFr: 'Souffle de l’Atlas Homme',
    nameEn: 'Atlas Breeze Men',
    descriptionAr: 'عطر رجالي منعش وقوي مستوحى من نسيم جبال الأطلس العالية، يجمع بين الحمضيات والأخشاب العطرية.',
    descriptionFr: 'Un parfum masculin frais et puissant inspiré de l’Atlas.',
    descriptionEn: 'A fresh and powerful men fragrance inspired by the Atlas mountains.',
    price: 550,
    costPrice: 220,
    category: 'men',
    brand: 'Atlas Parfums',
    volume: '100ml',
    images: [
      'https://images.unsplash.com/photo-1588405748880-12d1d2a59f75?auto=format&fit=crop&q=80&w=800',
    ],
    stock: 30,
    isFeatured: true,
    isNewArrival: true,
    specifications: {
      topNotes: 'الجريب فروت، الليمون، النعناع البري',
      heartNotes: 'الزنجبيل، جوزة الطيب، الياسمين',
      baseNotes: 'نجيل الهند، خشب الأرز، الباتشولي',
      longevity: '10-12 ساعة',
      sillage: 'منعش ومميز',
    },
  },
  {
    id: 'prod-4',
    nameAr: 'ياسمين السعيدية النسائي',
    nameFr: 'Jasmin de Saïdia',
    nameEn: 'Saidia Jasmine Women',
    descriptionAr: 'عطر أنثوي راقي ينبض بالحيوية والجاذبية مع زهور الياسمين الأبيض ومزيج الفواكه المنعشة.',
    descriptionFr: 'Un parfum féminin sophistiqué et vibrant.',
    descriptionEn: 'A sophisticated and vibrant feminine fragrance.',
    price: 600,
    costPrice: 250,
    compareAtPrice: 750,
    category: 'women',
    brand: 'Maison Oujda',
    volume: '75ml',
    images: [
      'https://images.unsplash.com/photo-1595425970377-c9703cf48b6d?auto=format&fit=crop&q=80&w=800',
    ],
    stock: 14,
    isFeatured: true,
    isNewArrival: false,
    specifications: {
      topNotes: 'الكمثرى، البرغموت، الماندرين',
      heartNotes: 'ياسمين سامباك، زهور البرتقال، مسك الروز',
      baseNotes: 'الفانيليا، المسك الأبيض، خشب الكشمير',
      longevity: '10-14 ساعة',
      sillage: 'ناعم وجذاب',
    },
  },
  {
    id: 'prod-5',
    nameAr: 'دخون الشيوخ الخليجي',
    nameFr: 'Bukhoor Al-Shouyoukh',
    nameEn: 'Gulf Sheukh Bukhoor',
    descriptionAr: 'دهن عود ملكي أصلي ومعتق، يمنحك حضوراً طاغياً وأناقة شرقية لا تُنسى.',
    descriptionFr: 'Huile de oud royale authentique et vieillie.',
    descriptionEn: 'Authentic aged royal oud oil providing an unforgettable oriental elegance.',
    price: 1200,
    costPrice: 550,
    compareAtPrice: 1500,
    category: 'gulf',
    brand: 'Royal Oud Maroc',
    volume: '50ml',
    images: [
      'https://images.unsplash.com/photo-1615397349754-cfa2066a298e?auto=format&fit=crop&q=80&w=800',
    ],
    stock: 8,
    isFeatured: true,
    isNewArrival: true,
    specifications: {
      topNotes: 'العود الهندي المبخر',
      heartNotes: 'الورد الملكي، العنبر الحر',
      baseNotes: 'المسك الأسود، خشب العود المعتق',
      longevity: 'أكثر من 30 ساعة',
      sillage: 'ملكي وفخم للغاية',
    },
  },
  {
    id: 'prod-6',
    nameAr: 'مجموعة العروض الملكية الخاصة',
    nameFr: 'Coffret Spécial Royal',
    nameEn: 'Special Royal Gift Set',
    descriptionAr: 'باقة فاخرة تضم ثلاثة من أرقى عطورنا مع بخاخ مسك فاخر، هدية مثالية للمناسبات.',
    descriptionFr: 'Coffret luxueux comprenant trois de nos plus beaux parfums.',
    descriptionEn: 'Luxurious gift set featuring three of our finest perfumes.',
    price: 1499,
    costPrice: 650,
    compareAtPrice: 2100,
    category: 'special',
    brand: 'Morocco Luxury',
    volume: '3 x 100ml',
    images: [
      'https://images.unsplash.com/photo-1563178406-4cdc2923acbc?auto=format&fit=crop&q=80&w=800',
    ],
    stock: 10,
    isFeatured: true,
    isNewArrival: true,
    specifications: {
      topNotes: 'تشكيلة مختارة من العود والزهور والعنبر',
      heartNotes: 'روائح متناغمة تناسب كافة الأوقات',
      baseNotes: 'ثبات فائق ومذاق عطري ملكي',
      longevity: 'يدوم طويلاً',
      sillage: 'استثنائي ومتنوع',
    },
  }
];
