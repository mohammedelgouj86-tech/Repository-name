import { Product, StoreSettings } from './types';

export const INITIAL_SETTINGS: StoreSettings = {
  storeName: "Maison Royale Maroc",
  storeNameAr: "ميزون رويال المغرب للطور العطري الفاخر",
  whatsappNumber: "+212600000000",
  phoneNumber: "+212 522 00 00 00",
  address: "Boulevard Mohammed V, Triangle d'Or, Casablanca, Maroc",
  addressAr: "شارع محمد الخامس، المثلث الذهبي، الدار البيضاء، المغرب",
  deliveryFee: 30, // 30 MAD standard Moroccan shipping
  cities: [
    "الدار البيضاء (Casablanca)",
    "الرباط (Rabat)",
    "مراكش (Marrakech)",
    "طنجة (Tangier)",
    "فاس (Fes)",
    "أكادير (Agadir)",
    "مكناس (Meknes)",
    "وجدة (Oujda)",
    "تطوان (Tetouan)",
    "سلا (Salé)",
    "الأسعار في باقي المدن المغربية"
  ],
  googleMapsUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3323.8464223214!2d-7.6192!3d33.5731!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzPCsDM0JzIzLjMiTiA3wrAzNycwOS4xIlc!5e0!3m2!1sen!2sma!4v1620000000000!5m2!1sen!2sma",
  openingHours: "الإثنين - السبت: 10:00 صباحاً - 10:00 مساءً"
};

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: "p1",
    name: "Oud Royal Marrakech",
    nameAr: "عود رويال مراكش الفاخر",
    description: "An opulent blend of aged Cambodian oud, Moroccan amber, and warm spices. Crafted for royalty and moments of distinction.",
    descriptionAr: "مزيج ساحر من العود الكمبودي المعتق، العنبر المغربي الأصيل، والتوابل الدافئة. مصمم للأمراء ولحظات التميز المطلق.",
    price: 1450,
    compareAtPrice: 1800,
    costPrice: 600,
    category: "gulf",
    size: "100ml Extrait de Parfum",
    images: [
      "https://images.unsplash.com/photo-1523293182086-7651a899d37f?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1594035910387-fea47794261f?q=80&w=800&auto=format&fit=crop"
    ],
    stock: 15,
    isFeatured: true,
    isNewArrival: false,
    brand: "Maison Royale",
    rating: 4.9,
    reviewsCount: 48
  },
  {
    id: "p2",
    name: "Rose de Dades Extrait",
    nameAr: "ورد دادس الإمبراطوري",
    description: "Harvested from the Valley of Roses in Dades, blended with Bulgarian rose absolute and golden vanilla.",
    descriptionAr: "مقطر من وادي الورود في دادس، ممزوجاً بخلاصة الورد البلغاري والفانيليا الذهبية الفاخرة.",
    price: 1200,
    compareAtPrice: 1500,
    costPrice: 480,
    category: "women",
    size: "100ml Eau de Parfum",
    images: [
      "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1583485088034-697b5bc54ccd?q=80&w=800&auto=format&fit=crop"
    ],
    stock: 20,
    isFeatured: true,
    isNewArrival: true,
    brand: "Maison Royale",
    rating: 4.8,
    reviewsCount: 36
  },
  {
    id: "p3",
    name: "Santal Casablanca",
    nameAr: "صندل الدار البيضاء",
    description: "A magnetic fusion of Australian sandalwood, rich leather, iris, and cardamom. Sophisticated and unforgettable.",
    descriptionAr: "تزاوج آسر بين خشب الصندل الأسترالي، الجلد الفاخر، السوسن والهيل. عطر يفوق الوصف بالجاذبية.",
    price: 1350,
    compareAtPrice: 1650,
    costPrice: 520,
    category: "men",
    size: "100ml Eau de Parfum",
    images: [
      "https://images.unsplash.com/photo-1541643600914-78b084683601?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1615397349754-cfa2066a298e?q=80&w=800&auto=format&fit=crop"
    ],
    stock: 12,
    isFeatured: true,
    isNewArrival: false,
    brand: "Maison Royale",
    rating: 5.0,
    reviewsCount: 62
  },
  {
    id: "p4",
    name: "Ambre Atlas Noir",
    nameAr: "عنبر الأطلس الأسود",
    description: "Warm golden amber wrapped in smoky incense, labdanum, and precious woods from the Atlas mountains.",
    descriptionAr: "العنبر الذهبي الدافئ ملفوفاً بالبخور المدخن، اللابدانوم والأخشاب الثمينة من جبال الأطلس الشامخة.",
    price: 1600,
    compareAtPrice: 1950,
    costPrice: 650,
    category: "unisex",
    size: "100ml Extrait de Parfum",
    images: [
      "https://images.unsplash.com/photo-1595425970377-c9703cf48b6d?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1523293182086-7651a899d37f?q=80&w=800&auto=format&fit=crop"
    ],
    stock: 8,
    isFeatured: true,
    isNewArrival: true,
    brand: "Maison Royale",
    rating: 4.9,
    reviewsCount: 29
  },
  {
    id: "p5",
    name: "Musc Tangerine",
    nameAr: "مسك طنجة الأبيض",
    description: "Pristine white musk combined with crisp Mediterranean citrus, orange blossom, and powdery cashmeran.",
    descriptionAr: "مسك أبيض نقي مع حمضيات متوسطية منعشة، زهر البرتقال الكشمران البودري الساحر.",
    price: 950,
    compareAtPrice: 1200,
    costPrice: 380,
    category: "unisex",
    size: "100ml Eau de Parfum",
    images: [
      "https://images.unsplash.com/photo-1588405748880-12d1d2a59f75?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?q=80&w=800&auto=format&fit=crop"
    ],
    stock: 25,
    isFeatured: false,
    isNewArrival: true,
    brand: "Maison Royale",
    rating: 4.7,
    reviewsCount: 18
  },
  {
    id: "p6",
    name: "Khaliji Sultan Gold",
    nameAr: "خليجي سلطان جولد",
    description: "An intense royal blend of Taif rose, pure Indian oud, saffron, and animalic musk. Pure Arabian luxury.",
    descriptionAr: "خلطة ملكية مركزة من ورد الطائف، العود الهندي الصافي، الزعفران والمسك الحيواني. الفخامة الشرقية المطلقة.",
    price: 1850,
    compareAtPrice: 2200,
    costPrice: 750,
    category: "gulf",
    size: "100ml Concentrated Oil & Spray",
    images: [
      "https://images.unsplash.com/photo-1547887537-6158d64c35b3?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1541643600914-78b084683601?q=80&w=800&auto=format&fit=crop"
    ],
    stock: 10,
    isFeatured: true,
    isNewArrival: false,
    brand: "Maison Royale",
    rating: 5.0,
    reviewsCount: 54
  },
  {
    id: "p7",
    name: "Cuir Marocain",
    nameAr: "كير مغربيان الفاخر",
    description: "Bold Moroccan leather infused with dark tobacco, nutmeg, and rich vanilla bean.",
    descriptionAr: "جلد مغربي جريء ممزوج بالتبغ الداكن، جوزة الطيب وحبوب الفانيليا الغنية.",
    price: 1400,
    compareAtPrice: 1700,
    costPrice: 550,
    category: "men",
    size: "100ml Eau de Parfum",
    images: [
      "https://images.unsplash.com/photo-1594035910387-fea47794261f?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1541643600914-78b084683601?q=80&w=800&auto=format&fit=crop"
    ],
    stock: 14,
    isFeatured: false,
    isNewArrival: true,
    brand: "Maison Royale",
    rating: 4.8,
    reviewsCount: 22
  },
  {
    id: "p8",
    name: "Jasmin Fez Royal",
    nameAr: "ياسمين فاس الملكي",
    description: "Night-blooming Jasmine from Fez gardens entwined with honey, peach nectar, and white amber.",
    descriptionAr: "ياسمين فاس الليلي العبق متشحاً بالعسل، رحيق الخوخ والعنبر الأبيض النقي.",
    price: 1100,
    compareAtPrice: 1350,
    costPrice: 420,
    category: "women",
    size: "100ml Eau de Parfum",
    images: [
      "https://images.unsplash.com/photo-1583485088034-697b5bc54ccd?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?q=80&w=800&auto=format&fit=crop"
    ],
    stock: 19,
    isFeatured: false,
    isNewArrival: false,
    brand: "Maison Royale",
    rating: 4.9,
    reviewsCount: 31
  }
];
