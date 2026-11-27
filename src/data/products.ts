import { CategorySlug, ImagePlaceholderMeta, Product, ProductReview } from '../types';

function makeGallery(
  code: string,
  labelEn: string,
  labelUr: string,
  tone: ImagePlaceholderMeta['tone']
): ImagePlaceholderMeta[] {
  return [
    {
      code: `${code}-01`,
      labelEn: `${labelEn} · Front`,
      labelUr: `${labelUr} · سامنے`,
      replacePath: `public/images/products/${code.toLowerCase()}-1.jpg`,
      aspect: '4:3',
      tone,
    },
    {
      code: `${code}-02`,
      labelEn: `${labelEn} · Detail`,
      labelUr: `${labelUr} · تفصیل`,
      replacePath: `public/images/products/${code.toLowerCase()}-2.jpg`,
      aspect: '4:3',
      tone,
    },
    {
      code: `${code}-03`,
      labelEn: `${labelEn} · Alternate`,
      labelUr: `${labelUr} · متبادل`,
      replacePath: `public/images/products/${code.toLowerCase()}-3.jpg`,
      aspect: '4:3',
      tone,
    },
  ];
}

function makeReviews(productId: string, itemLabel: string): ProductReview[] {
  return [
    {
      id: `${productId}-r1`,
      author: 'Hira Mansoor',
      city: 'Lahore',
      rating: 5,
      date: 'Nov 15, 2026',
      comment: `Sample review: Ordered ${itemLabel} on COD and received it within 3 days. Stitching and finish matched the PKR price well.`,
      isSample: true,
    },
    {
      id: `${productId}-r2`,
      author: 'Saad Farooq',
      city: 'Karachi',
      rating: 4,
      date: 'Nov 09, 2026',
      comment: `Sample review: Clean packaging and responsive rider coordination. Would recommend checking the size guide before placing an order.`,
      isSample: true,
    },
  ];
}

interface SeedInput {
  id: string;
  sku: string;
  nameEn: string;
  nameUr: string;
  category: CategorySlug;
  price: number;
  originalPrice: number;
  rating: number;
  reviewCount: number;
  stock: number;
  sizes: string[];
  colors: string[];
  isFlashDeal?: boolean;
  isTrending?: boolean;
  isNewArrival?: boolean;
  resellerMargin: number;
  descriptionEn: string;
  descriptionUr: string;
  tone: ImagePlaceholderMeta['tone'];
}

const RAW_PRODUCTS: SeedInput[] = [
  // 1. Women's Fashion (5)
  {
    id: 'p1',
    sku: 'AB-WF-01',
    nameEn: 'Meher Embroidered 3-Piece Lawn Suit',
    nameUr: 'مہر کڑھائی والا ۳ پیس لان سوٹ',
    category: 'womens-fashion',
    price: 4890,
    originalPrice: 6200,
    rating: 4.8,
    reviewCount: 64,
    stock: 28,
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Deep Teal', 'Peach Sand', 'Ivory'],
    isFlashDeal: true,
    isTrending: true,
    resellerMargin: 600,
    descriptionEn:
      'Breathable 90x70 combed cotton lawn shirt with neckline thread embroidery, printed chiffon dupatta, and dyed cambric trouser.',
    descriptionUr:
      'نرم ۹۰ بائی ۷۰ کاٹن لان قمیض نفیس کڑھائی کے ساتھ، پرنٹڈ شفون دوپٹہ اور ڈائیڈ کیمبرک ٹراؤزر۔',
    tone: 'teal',
  },
  {
    id: 'p2',
    sku: 'AB-WF-02',
    nameEn: 'Zoya Chikankari Cotton Kurti',
    nameUr: 'زویا چکنکاری کاٹن کرتی',
    category: 'womens-fashion',
    price: 2450,
    originalPrice: 3100,
    rating: 4.6,
    reviewCount: 41,
    stock: 35,
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: ['Alabaster', 'Sage Green', 'Rose Clay'],
    isTrending: true,
    isNewArrival: true,
    resellerMargin: 350,
    descriptionEn:
      'Everyday stitched summer kurti featuring delicate front schiffli chikankari panels and breathable side slits.',
    descriptionUr:
      'روزمرہ پہننے کے لیے سلائی شدہ سمر کرتی خوبصورت چکنکاری ورک اور آرام دہ فٹنگ کے ساتھ۔',
    tone: 'teal',
  },
  {
    id: 'p3',
    sku: 'AB-WF-03',
    nameEn: 'Gulbahar Printed Viscose Co-Ord Set',
    nameUr: 'گلبہار پرنٹڈ وسکوس ٹو پیس سیٹ',
    category: 'womens-fashion',
    price: 3650,
    originalPrice: 4400,
    rating: 4.5,
    reviewCount: 29,
    stock: 19,
    sizes: ['S', 'M', 'L'],
    colors: ['Burnt Orange', 'Midnight Teal'],
    isNewArrival: true,
    resellerMargin: 450,
    descriptionEn:
      'Matching relaxed-fit long shirt and wide-leg culottes tailored in soft, wrinkle-resistant Pakistani viscose.',
    descriptionUr:
      'نرم وسکوس فیبرک میں تیار کردہ میچنگ لانگ شرٹ اور کھلے ٹراؤزر کا خوبصورت سیٹ۔',
    tone: 'orange',
  },
  {
    id: 'p4',
    sku: 'AB-WF-04',
    nameEn: 'Noor Crinkle Chiffon Festive Dupatta',
    nameUr: 'نور کرنکل شفون تہوار دوپٹہ',
    category: 'womens-fashion',
    price: 1590,
    originalPrice: 2100,
    rating: 4.7,
    reviewCount: 52,
    stock: 46,
    sizes: ['Standard (2.5m)'],
    colors: ['Emerald', 'Marigold', 'Maroon'],
    isFlashDeal: true,
    resellerMargin: 250,
    descriptionEn:
      'Lightweight crinkle chiffon dupatta finished with fine gota kinari edging for formal and Eid pairing.',
    descriptionUr:
      'ہلکا پھلکا کرنکل شفون دوپٹہ نفیس گوٹا کناری کے ساتھ عید اور تقریبات کے لیے بہترین۔',
    tone: 'rose',
  },
  {
    id: 'p5',
    sku: 'AB-WF-05',
    nameEn: 'Sadaf Linen Winter Shawl Suit',
    nameUr: 'صدف لیلن ونٹر شال سوٹ',
    category: 'womens-fashion',
    price: 5290,
    originalPrice: 6500,
    rating: 4.9,
    reviewCount: 37,
    stock: 16,
    sizes: ['Unstitched', 'M', 'L'],
    colors: ['Rust Terracotta', 'Forest Slate'],
    isTrending: true,
    resellerMargin: 650,
    descriptionEn:
      'Warm 68x68 slub linen shirt and trouser paired with a jacquard-woven winter shawl for crisp evenings.',
    descriptionUr:
      'گرم سلب لیلن قمیض و شلوار جیکارڈ بنے ہوئے ونٹر شال کے ساتھ سردیوں کے لیے موزوں۔',
    tone: 'sand',
  },

  // 2. Men's Fashion (5)
  {
    id: 'p6',
    sku: 'AB-MF-01',
    nameEn: 'Nawab Wash & Wear Shalwar Kameez',
    nameUr: 'نواب واش اینڈ ویئر شلوار قمیض',
    category: 'mens-fashion',
    price: 4250,
    originalPrice: 5400,
    rating: 4.8,
    reviewCount: 73,
    stock: 30,
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Charcoal Navy', 'Pearl Off-White', 'Olive'],
    isTrending: true,
    isFlashDeal: true,
    resellerMargin: 500,
    descriptionEn:
      'Crease-resistant blended suiting fabric tailored with a structured ban collar, concealed placket, and straight trouser.',
    descriptionUr:
      'سلوٹ سے پاک واش اینڈ ویئر فیبرک میں سلائی شدہ شلوار قمیض بین کالر اور سائیڈ جیبوں کے ساتھ۔',
    tone: 'slate',
  },
  {
    id: 'p7',
    sku: 'AB-MF-02',
    nameEn: 'Shalimar Egyptian Cotton Kurta',
    nameUr: 'شالیمار ایجپشن کاٹن کرتا',
    category: 'mens-fashion',
    price: 2890,
    originalPrice: 3500,
    rating: 4.6,
    reviewCount: 34,
    stock: 25,
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Sandstone', 'Slate Blue', 'Black'],
    isNewArrival: true,
    resellerMargin: 380,
    descriptionEn:
      'Crisp 100% combed cotton kurta with subtle tonal cuff stitching, ideal for Friday prayers and summer gatherings.',
    descriptionUr:
      'خالص کاٹن کرتا نفیس سلائی کے ساتھ جمعہ اور گرمیوں کی تقاریب کے لیے آرام دہ انتخاب۔',
    tone: 'sand',
  },
  {
    id: 'p8',
    sku: 'AB-MF-03',
    nameEn: 'Lahore Heritage Jamawar Waistcoat',
    nameUr: 'لاہور ہیریٹیج جامہ وار ویسٹ کوٹ',
    category: 'mens-fashion',
    price: 4950,
    originalPrice: 6100,
    rating: 4.7,
    reviewCount: 22,
    stock: 14,
    sizes: ['M', 'L', 'XL'],
    colors: ['Jet Black', 'Deep Teal', 'Bronze'],
    resellerMargin: 600,
    descriptionEn:
      'Structured festive waistcoat featuring antique brass-finish buttons, chest welt pocket, and smooth satin lining.',
    descriptionUr:
      'خوبصورت جامہ وار ویسٹ کوٹ اینٹیک بٹن اور اندرونی استر کے ساتھ شادی و تقریبات کے لیے۔',
    tone: 'teal',
  },
  {
    id: 'p9',
    sku: 'AB-MF-04',
    nameEn: 'Indus Pique Cotton Polo Shirt',
    nameUr: 'انڈس پیکے کاٹن پولو شرٹ',
    category: 'mens-fashion',
    price: 1750,
    originalPrice: 2250,
    rating: 4.4,
    reviewCount: 48,
    stock: 42,
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Teal', 'Heather Grey', 'White'],
    isTrending: true,
    resellerMargin: 280,
    descriptionEn:
      'Export-grade 220gsm breathable pique cotton polo with ribbed collar that retains shape after repeated washes.',
    descriptionUr:
      'اعلیٰ معیار کی ۲۲۰ جی ایس ایم پیکے کاٹن پولو شرٹ جو دھلنے کے بعد بھی شکل برقرار رکھتی ہے۔',
    tone: 'slate',
  },
  {
    id: 'p10',
    sku: 'AB-MF-05',
    nameEn: 'Karakoram Fleece Zip Hoodie',
    nameUr: 'قراقرم فلیس زپ ہڈی',
    category: 'mens-fashion',
    price: 3190,
    originalPrice: 3900,
    rating: 4.7,
    reviewCount: 31,
    stock: 22,
    sizes: ['M', 'L', 'XL'],
    colors: ['Charcoal', 'Forest Olive'],
    isNewArrival: true,
    resellerMargin: 420,
    descriptionEn:
      'Brushed 320gsm cotton-rich fleece hoodie with metal zipper, lined hood, and kangaroo pockets for northern winters.',
    descriptionUr:
      'گرم ۳۲۰ جی ایس ایم فلیس ہڈی مضبوط میٹل زپ اور فرنٹ جیبوں کے ساتھ سرد موسم کے لیے۔',
    tone: 'slate',
  },

  // 3. Kids (5)
  {
    id: 'p11',
    sku: 'AB-KD-01',
    nameEn: 'Junior Festive Kurta Pajama Set',
    nameUr: 'جونیئر فیسٹیو کرتا پاجامہ سیٹ',
    category: 'kids',
    price: 2150,
    originalPrice: 2700,
    rating: 4.8,
    reviewCount: 28,
    stock: 24,
    sizes: ['2-3Y', '4-5Y', '6-7Y', '8-9Y'],
    colors: ['Sky Teal', 'Cream Gold'],
    isTrending: true,
    resellerMargin: 320,
    descriptionEn:
      'Skin-friendly soft cotton kurta paired with an elasticated pajama so kids stay comfortable all day.',
    descriptionUr:
      'بچوں کی نرم جلد کے لیے خالص کاٹن کرتا اور لچکدار پاجامہ، عید اور تقریبات کے لیے بہترین۔',
    tone: 'orange',
  },
  {
    id: 'p12',
    sku: 'AB-KD-02',
    nameEn: 'Little Bloom Embroidered Cotton Frock',
    nameUr: 'لٹل بلوم کڑھائی والا کاٹن فراک',
    category: 'kids',
    price: 2290,
    originalPrice: 2850,
    rating: 4.9,
    reviewCount: 36,
    stock: 20,
    sizes: ['2-3Y', '4-5Y', '6-7Y'],
    colors: ['Soft Coral', 'Mint Teal'],
    isNewArrival: true,
    resellerMargin: 340,
    descriptionEn:
      'Flared summer frock in breathable lawn with delicate floral yoke embroidery and back button closure.',
    descriptionUr:
      'ہوا دار لان میں بنا خوبصورت فراک پھولوں کی کڑھائی اور آرام دہ کٹنگ کے ساتھ۔',
    tone: 'rose',
  },
  {
    id: 'p13',
    sku: 'AB-KD-03',
    nameEn: 'Everyday Boys Graphic Tee & Shorts Pack',
    nameUr: 'بوائز کاٹن ٹی شرٹ اور شارٹس سیٹ',
    category: 'kids',
    price: 1690,
    originalPrice: 2100,
    rating: 4.5,
    reviewCount: 44,
    stock: 38,
    sizes: ['3-4Y', '5-6Y', '7-8Y', '9-10Y'],
    colors: ['Sunset Orange', 'Navy'],
    isFlashDeal: true,
    resellerMargin: 250,
    descriptionEn:
      'Play-ready single jersey cotton tee paired with drawstring French terry shorts built for active kids.',
    descriptionUr:
      'کھیل کود اور روزمرہ استعمال کے لیے نرم جرسی کاٹن ٹی شرٹ اور شارٹس کا مضبوط سیٹ۔',
    tone: 'orange',
  },
  {
    id: 'p14',
    sku: 'AB-KD-04',
    nameEn: 'Cozy Panda Hooded Kids Tracksuit',
    nameUr: 'کوزی پانڈا کڈز ونٹر ٹریک سوٹ',
    category: 'kids',
    price: 2590,
    originalPrice: 3200,
    rating: 4.7,
    reviewCount: 19,
    stock: 17,
    sizes: ['2-3Y', '4-5Y', '6-7Y'],
    colors: ['Oatmeal', 'Teal'],
    resellerMargin: 380,
    descriptionEn:
      'Warm brushed fleece pullover and jogger set with soft ribbed cuffs to keep chills out during winter mornings.',
    descriptionUr:
      'سرد صبحوں میں بچوں کو گرم رکھنے کے لیے نرم فلیس اپر اور ٹراؤزر سیٹ۔',
    tone: 'teal',
  },
  {
    id: 'p15',
    sku: 'AB-KD-05',
    nameEn: 'Canvas School & Picnic Backpack (Kids)',
    nameUr: 'کڈز کینوس سکول اور پکنک بیگ',
    category: 'kids',
    price: 1850,
    originalPrice: 2400,
    rating: 4.6,
    reviewCount: 25,
    stock: 31,
    sizes: ['14-inch Standard'],
    colors: ['Teal Orange', 'Mustard'],
    isNewArrival: true,
    resellerMargin: 300,
    descriptionEn:
      'Lightweight water-resistant canvas backpack with padded shoulder straps and dual water bottle sleeves.',
    descriptionUr:
      'ہلکا پھلکا واٹر ریزسٹنٹ سکول بیگ نرم پٹے اور پانی کی بوتل کی جیبوں کے ساتھ۔',
    tone: 'orange',
  },

  // 4. Beauty (5)
  {
    id: 'p16',
    sku: 'AB-BT-01',
    nameEn: 'Saffron Glow Vitamin-C Face Serum',
    nameUr: 'زعفران گلو وٹامن سی فیس سیرم',
    category: 'beauty',
    price: 1600,
    originalPrice: 2200,
    rating: 4.8,
    reviewCount: 84,
    stock: 50,
    sizes: ['30ml'],
    colors: ['Amber Bottle'],
    isFlashDeal: true,
    isTrending: true,
    resellerMargin: 320,
    descriptionEn:
      'Fast-absorbing 10% stabilized Vitamin C and Kashmiri saffron extract serum designed to brighten dull skin tone.',
    descriptionUr:
      '۱۰ فیصد وٹامن سی اور زعفران کے عرق سے تیار کردہ سیرم جو جلد کو چمکدار اور تروتازہ بناتا ہے۔',
    tone: 'rose',
  },
  {
    id: 'p17',
    sku: 'AB-BT-02',
    nameEn: 'Botanical SPF 50+ Matte Sunscreen Gel',
    nameUr: 'بوٹینیکل ایس پی ایف ۵۰ میٹ سن بلاک جیل',
    category: 'beauty',
    price: 1450,
    originalPrice: 1850,
    rating: 4.7,
    reviewCount: 61,
    stock: 44,
    sizes: ['50ml'],
    colors: ['Zero White Cast'],
    isTrending: true,
    resellerMargin: 280,
    descriptionEn:
      'Non-greasy broad-spectrum SPF 50+ gel tailored for humid Pakistani summers with zero white cast.',
    descriptionUr:
      'پاکستانی گرمیوں کے لیے غیر چکنا میٹ سن بلاک جیل بغیر کسی سفید نشان کے مکمل تحفظ کے لیے۔',
    tone: 'amber',
  },
  {
    id: 'p18',
    sku: 'AB-BT-03',
    nameEn: 'Velvet Kiss Matte Lip Tint Trio',
    nameUr: 'ویلوٹ کس میٹ لپ ٹنٹ ٹریو',
    category: 'beauty',
    price: 1890,
    originalPrice: 2500,
    rating: 4.5,
    reviewCount: 39,
    stock: 29,
    sizes: ['3 x 5ml'],
    colors: ['Rosewood / Chai / Crimson'],
    isNewArrival: true,
    resellerMargin: 350,
    descriptionEn:
      'Transfer-resistant lightweight lip and cheek tints enriched with jojoba oil in three South Asian skin-flattering shades.',
    descriptionUr:
      'جوجوبا آئل سے بھرپور ۳ خوبصورت شیڈز میں لانگ لاسٹنگ میٹ لپ اور چیک ٹنٹ سیٹ۔',
    tone: 'rose',
  },
  {
    id: 'p19',
    sku: 'AB-BT-04',
    nameEn: 'Cold-Pressed Amla & Rosemary Hair Oil',
    nameUr: 'کولڈ پریسڈ آملہ اور روزمیری ہیئر آئل',
    category: 'beauty',
    price: 1290,
    originalPrice: 1650,
    rating: 4.9,
    reviewCount: 92,
    stock: 55,
    sizes: ['150ml'],
    colors: ['Herbal Green'],
    resellerMargin: 260,
    descriptionEn:
      'Traditional cold-pressed coconut, amla, black seed, and rosemary infusion formulated to reduce hair fall naturally.',
    descriptionUr:
      'آملہ، کلونجی اور روزمیری کا خالص تیل جو بالوں کو مضبوط اور گھنا بنانے میں مدد دیتا ہے۔',
    tone: 'emerald',
  },
  {
    id: 'p20',
    sku: 'AB-BT-05',
    nameEn: 'Chiltan Rosewater & Niacinamide Mist',
    nameUr: 'چلتن گلاب عرق اور نیاسینامائیڈ مسٹ',
    category: 'beauty',
    price: 980,
    originalPrice: 1300,
    rating: 4.6,
    reviewCount: 47,
    stock: 60,
    sizes: ['120ml'],
    colors: ['Clear Mist'],
    resellerMargin: 200,
    descriptionEn:
      'Steam-distilled Pakistani rose hydrosol blended with 2% niacinamide to refresh and calm midday skin.',
    descriptionUr:
      'خالص عرقِ گلاب اور ۲ فیصد نیاسینامائیڈ کے ساتھ جلد کو فوری تازگی دینے والا فیس مسٹ۔',
    tone: 'rose',
  },

  // 5. Jewellery (5)
  {
    id: 'p21',
    sku: 'AB-JW-01',
    nameEn: 'Kundan Pearl Jhumka & Tikka Set',
    nameUr: 'کندن پرل جھمکہ اور ٹکہ سیٹ',
    category: 'jewellery',
    price: 2350,
    originalPrice: 3100,
    rating: 4.9,
    reviewCount: 58,
    stock: 21,
    sizes: ['One Size'],
    colors: ['Antique Gold / Pearl', 'Teal Meenakari'],
    isFlashDeal: true,
    isTrending: true,
    resellerMargin: 500,
    descriptionEn:
      'Hand-set faux kundan jhumka earrings with matching maang tikka and delicate pearl drops, lightweight for long wear.',
    descriptionUr:
      'نفیس کندن اور موتیوں سے سجا جھمکہ اور مانگ ٹکہ سیٹ، وزن میں ہلکا اور شادیوں کے لیے شاندار۔',
    tone: 'amber',
  },
  {
    id: 'p22',
    sku: 'AB-JW-02',
    nameEn: '22K Gold-Plated Hyderabadi Bangles (Set of 6)',
    nameUr: '۲۲ کیرٹ گولڈ پلیٹڈ حیدرآبادی چوڑیاں (۶ عدد)',
    category: 'jewellery',
    price: 1950,
    originalPrice: 2600,
    rating: 4.7,
    reviewCount: 43,
    stock: 27,
    sizes: ['2.4', '2.6', '2.8'],
    colors: ['Matte Gold'],
    resellerMargin: 400,
    descriptionEn:
      'Tarnish-resistant micro gold-plated carved bangles crafted for everyday elegance or layered festive styling.',
    descriptionUr:
      'اعلیٰ معیار کی گولڈ پلیٹڈ نقش و نگار والی ۶ چوڑیوں کا سیٹ جو رنگ خراب نہیں ہونے دیتا۔',
    tone: 'amber',
  },
  {
    id: 'p23',
    sku: 'AB-JW-03',
    nameEn: 'Minimalist Crescent Zircon Pendant',
    nameUr: 'منیملسٹ ہلال زرکون لاکٹ',
    category: 'jewellery',
    price: 1490,
    originalPrice: 1950,
    rating: 4.8,
    reviewCount: 33,
    stock: 34,
    sizes: ['18-inch Chain'],
    colors: ['Rose Gold', 'Sterling Silver'],
    isNewArrival: true,
    resellerMargin: 320,
    descriptionEn:
      'Hypoallergenic stainless steel chain with an AAA-grade cubic zirconia crescent pendant in a gift-ready box.',
    descriptionUr:
      'الرجی سے محفوظ سٹین لیس سٹیل چین اور چمکدار زرکون ہلال لاکٹ خوبصورت گفٹ باکس میں۔',
    tone: 'rose',
  },
  {
    id: 'p24',
    sku: 'AB-JW-04',
    nameEn: 'Zardozi Emerald Bridal Choker Necklace',
    nameUr: 'زردوزی زمرد دلہن چوکر ہار',
    category: 'jewellery',
    price: 4450,
    originalPrice: 5800,
    rating: 4.9,
    reviewCount: 27,
    stock: 12,
    sizes: ['Adjustable Dori'],
    colors: ['Emerald Gold', 'Ruby Gold'],
    resellerMargin: 750,
    descriptionEn:
      'Statement wedding choker featuring deep emerald stones, meenakari backing, and matching stud earrings.',
    descriptionUr:
      'شادی و ولیمہ کے لیے زمرد رنگ کے نگوں والا شاہی چوکر ہار میچنگ ٹاپس کے ساتھ۔',
    tone: 'emerald',
  },
  {
    id: 'p25',
    sku: 'AB-JW-05',
    nameEn: 'Oxidized Silver Boho Payal & Toe Ring Pair',
    nameUr: 'آکسیڈائزڈ سلور پائل جوڑی',
    category: 'jewellery',
    price: 1150,
    originalPrice: 1500,
    rating: 4.5,
    reviewCount: 21,
    stock: 38,
    sizes: ['Standard Adjustable'],
    colors: ['Antique Silver'],
    resellerMargin: 240,
    descriptionEn:
      'Artisanal ghungroo anklet pair with subtle chime and matching adjustable toe rings in antique oxidized finish.',
    descriptionUr:
      'روایتی گھنگھرو والی آکسیڈائزڈ پائل جوڑی روزمرہ اور تہوار کے پہناوے کے لیے۔',
    tone: 'slate',
  },

  // 6. Electronics (5)
  {
    id: 'p26',
    sku: 'AB-EL-01',
    nameEn: 'Aura Pro AMOLED Smart Watch',
    nameUr: 'اورا پرو امولیڈ سمارٹ واچ',
    category: 'electronics',
    price: 7600,
    originalPrice: 9800,
    rating: 4.8,
    reviewCount: 67,
    stock: 18,
    sizes: ['44mm Strap'],
    colors: ['Midnight Teal', 'Matte Black'],
    isFlashDeal: true,
    isTrending: true,
    resellerMargin: 800,
    descriptionEn:
      '1.78-inch crisp AMOLED display, Bluetooth calling, 7-day battery backup, and dual silicone + leather straps included.',
    descriptionUr:
      '۱.۷۸ انچ امولیڈ سکرین، بلوٹوتھ کالنگ، ۷ دن کی بیٹری اور ۲ اسٹریپس کے ساتھ۔',
    tone: 'indigo',
  },
  {
    id: 'p27',
    sku: 'AB-EL-02',
    nameEn: 'SonicBuds ENC Wireless Earbuds',
    nameUr: 'سونک بڈز وائرلیس ایئربڈز',
    category: 'electronics',
    price: 3890,
    originalPrice: 4950,
    rating: 4.6,
    reviewCount: 54,
    stock: 32,
    sizes: ['Universal Fit'],
    colors: ['Obsidian Black', 'Pearl White'],
    isTrending: true,
    resellerMargin: 500,
    descriptionEn:
      'Quad-mic Environmental Noise Cancellation for clear calls in traffic, USB-C fast charging, and 32-hour total playback.',
    descriptionUr:
      'شور کم کرنے والے ۴ مائیک، ٹائپ سی فاسٹ چارجنگ اور ۳۲ گھنٹے کے بیک اپ کے ساتھ۔',
    tone: 'indigo',
  },
  {
    id: 'p28',
    sku: 'AB-EL-03',
    nameEn: 'VoltFast 20,000mAh PD Power Bank',
    nameUr: 'وولٹ فاسٹ ۲۰,۰۰۰ ایم اے ایچ پاور بینک',
    category: 'electronics',
    price: 4590,
    originalPrice: 5600,
    rating: 4.7,
    reviewCount: 49,
    stock: 26,
    sizes: ['20000mAh'],
    colors: ['Slate Grey', 'Teal Accent'],
    resellerMargin: 550,
    descriptionEn:
      '22.5W Power Delivery dual-USB + Type-C power bank with digital percentage readout, built for load-shedding backup.',
    descriptionUr:
      '۲۲.۵ واٹ فاسٹ چارجنگ اور ڈیجیٹل بیٹری ڈسپلے کے ساتھ قابلِ اعتماد ۲۰,۰۰۰ ایم اے ایچ پاور بینک۔',
    tone: 'slate',
  },
  {
    id: 'p29',
    sku: 'AB-EL-04',
    nameEn: 'GaN 35W Dual-Port Fast Wall Charger',
    nameUr: 'جی اے این ۳۵ واٹ ڈوئل پورٹ فاسٹ چارجر',
    category: 'electronics',
    price: 2190,
    originalPrice: 2800,
    rating: 4.8,
    reviewCount: 38,
    stock: 41,
    sizes: ['UK 3-Pin'],
    colors: ['White', 'Graphite'],
    isNewArrival: true,
    resellerMargin: 320,
    descriptionEn:
      'Pakistan UK 3-pin socket compatible 35W GaN adapter with USB-C PD + USB-A QC3.0 surge protection.',
    descriptionUr:
      'پاکستانی ۳ پن ساکٹ کے مطابق ۳۵ واٹ فاسٹ چارجر، وولٹیج سرج پروٹیکشن کے ساتھ۔',
    tone: 'indigo',
  },
  {
    id: 'p30',
    sku: 'AB-EL-05',
    nameEn: 'Studio Ring Light & Tripod Desk Kit',
    nameUr: 'سٹوڈیو رنگ لائٹ اور ٹرائی پاڈ کٹ',
    category: 'electronics',
    price: 2950,
    originalPrice: 3750,
    rating: 4.5,
    reviewCount: 29,
    stock: 23,
    sizes: ['10-inch + 1.6m Stand'],
    colors: ['Black'],
    resellerMargin: 400,
    descriptionEn:
      '3-tone dimmable LED ring light with sturdy phone clamp for resellers filming product demos and reels.',
    descriptionUr:
      'ری سیلرز اور کنٹینٹ کری ایٹرز کے لیے ۳ رنگوں کی روشنی والی رنگ لائٹ اور مضبوط اسٹینڈ۔',
    tone: 'orange',
  },

  // 7. Home & Kitchen (5)
  {
    id: 'p31',
    sku: 'AB-HK-01',
    nameEn: 'Granite Non-Stick Karahi 28cm with Lid',
    nameUr: 'گرینائٹ نان اسٹک کڑاہی ۲۸ سینٹی میٹر',
    category: 'home-kitchen',
    price: 3750,
    originalPrice: 4800,
    rating: 4.8,
    reviewCount: 71,
    stock: 20,
    sizes: ['28cm (3.8L)'],
    colors: ['Stone Grey', 'Deep Teal'],
    isFlashDeal: true,
    isTrending: true,
    resellerMargin: 550,
    descriptionEn:
      'PFOA-free die-cast granite-coated karahi with tempered glass steam lid and cool-touch bakelite handles.',
    descriptionUr:
      'مضبوط نان اسٹک گرینائٹ کڑاہی شیشے کے ڈھکن اور ہیٹ پروف ہینڈلز کے ساتھ۔',
    tone: 'emerald',
  },
  {
    id: 'p32',
    sku: 'AB-HK-02',
    nameEn: 'Multan Blue Pottery 6-Piece Tea Set',
    nameUr: 'ملتانی بلیو پوٹری ۶ پیس چائے سیٹ',
    category: 'home-kitchen',
    price: 4290,
    originalPrice: 5400,
    rating: 4.9,
    reviewCount: 35,
    stock: 15,
    sizes: ['1 Kettle + 4 Cups + Tray'],
    colors: ['Cobalt & Ivory'],
    isNewArrival: true,
    resellerMargin: 600,
    descriptionEn:
      'Hand-glazed ceramic tea set inspired by Multani Kashigari motifs, microwave-safe and double-boxed for safe transit.',
    descriptionUr:
      'ملتان کی روایتی کاشی گری سے مزین ہاتھ سے بنا سیرامک ٹی سیٹ محفوظ پیکنگ کے ساتھ۔',
    tone: 'teal',
  },
  {
    id: 'p33',
    sku: 'AB-HK-03',
    nameEn: '300-TC Combed Cotton King Bedsheet Set',
    nameUr: '۳۰۰ تھریڈ کاؤنٹ کاٹن کنگ بیڈ شیٹ سیٹ',
    category: 'home-kitchen',
    price: 3490,
    originalPrice: 4300,
    rating: 4.7,
    reviewCount: 53,
    stock: 29,
    sizes: ['King (90x100 in)'],
    colors: ['Warm Sand', 'Sage Botanical'],
    resellerMargin: 480,
    descriptionEn:
      'Faisalabad-loomed 100% cotton sateen king bedsheet with 2 matching envelope pillowcases, breathable and fade-resistant.',
    descriptionUr:
      'فیصل آباد کی خالص کاٹن کنگ سائز بیڈ شیٹ ۲ تکیوں کے غلاف کے ساتھ، پائیدار اور نرم۔',
    tone: 'sand',
  },
  {
    id: 'p34',
    sku: 'AB-HK-04',
    nameEn: 'Airtight Borosilicate Spice & Masala Rack (8 Jars)',
    nameUr: 'ایئرٹائٹ شیشے کا مصالحہ جار سیٹ (۸ عدد)',
    category: 'home-kitchen',
    price: 2650,
    originalPrice: 3300,
    rating: 4.6,
    reviewCount: 40,
    stock: 33,
    sizes: ['8 x 250ml + Bamboo Stand'],
    colors: ['Clear / Bamboo'],
    resellerMargin: 380,
    descriptionEn:
      'Keep spices crisp against monsoon humidity with silicone-sealed bamboo lids and waterproof English/Urdu labels.',
    descriptionUr:
      'نمی سے بچاؤ کے لیے ایئرٹائٹ ڈھکن والے شیشے کے ۸ مصالحہ جار بانس کے اسٹینڈ کے ساتھ۔',
    tone: 'emerald',
  },
  {
    id: 'p35',
    sku: 'AB-HK-05',
    nameEn: 'Copper-Finish Hammered Chai Kettle (1.5L)',
    nameUr: 'ہیمرڈ کاپر فنش چائے کیتلی (۱.۵ لیٹر)',
    category: 'home-kitchen',
    price: 3150,
    originalPrice: 3950,
    rating: 4.8,
    reviewCount: 26,
    stock: 19,
    sizes: ['1.5 Litre'],
    colors: ['Antique Copper'],
    isNewArrival: true,
    resellerMargin: 450,
    descriptionEn:
      'Heavy-gauge stainless steel core with hammered copper exterior and walnut-stain grip handle for stovetop brewing.',
    descriptionUr:
      'خوبصورت ہیمرڈ کاپر فنش والی چائے کی کیتلی مضبوط لکڑی کے ہینڈل کے ساتھ۔',
    tone: 'orange',
  },

  // 8. Shoes (5)
  {
    id: 'p36',
    sku: 'AB-SH-01',
    nameEn: 'Multani Hand-Embroidered Velvet Khussa',
    nameUr: 'ملتانی ہاتھ کی کڑھائی والی مخمل کھسہ',
    category: 'shoes',
    price: 2850,
    originalPrice: 3600,
    rating: 4.9,
    reviewCount: 68,
    stock: 24,
    sizes: ['36', '37', '38', '39', '40', '41'],
    colors: ['Emerald Gold', 'Maroon Gold'],
    isFlashDeal: true,
    isTrending: true,
    resellerMargin: 450,
    descriptionEn:
      'Double-cushioned inner sole and anti-slip outsole crafted by Multan artisans with tilla and dabka embroidery.',
    descriptionUr:
      'ملتان کے کاریگروں کی تیار کردہ آرام دہ ڈبل کشن سول والی تلہ ورک مخمل کھسہ۔',
    tone: 'emerald',
  },
  {
    id: 'p37',
    sku: 'AB-SH-02',
    nameEn: 'Charsadda Full-Grain Peshawari Chappal',
    nameUr: 'چارسدہ خالص لیدر پشاوری چپل',
    category: 'shoes',
    price: 3950,
    originalPrice: 4900,
    rating: 4.8,
    reviewCount: 79,
    stock: 28,
    sizes: ['40', '41', '42', '43', '44', '45'],
    colors: ['Mustard Tan', 'Jet Black', 'Dark Walnut'],
    isTrending: true,
    resellerMargin: 550,
    descriptionEn:
      'Hand-stitched cowhide leather upper with durable tyre-grip rubber sole and cushioned arch support.',
    descriptionUr:
      'خالص چمڑے سے ہاتھ سے سلی چارسدہ پشاوری چپل مضبوط ٹائر گرپ سول کے ساتھ۔',
    tone: 'sand',
  },
  {
    id: 'p38',
    sku: 'AB-SH-03',
    nameEn: 'Sialkot Mesh Knit Running Sneakers',
    nameUr: 'سیالکوٹ میش نِٹ رننگ سنیکرز',
    category: 'shoes',
    price: 3450,
    originalPrice: 4400,
    rating: 4.6,
    reviewCount: 45,
    stock: 30,
    sizes: ['39', '40', '41', '42', '43', '44'],
    colors: ['Teal / Chalk', 'Graphite'],
    isNewArrival: true,
    resellerMargin: 480,
    descriptionEn:
      'Lightweight breathable fly-knit upper with shock-absorbing EVA midsole designed for daily walking and gym use.',
    descriptionUr:
      'ہلکے اور ہوا دار میش سنیکرز آرام دہ ای وی اے سول کے ساتھ واک اور جم کے لیے۔',
    tone: 'teal',
  },
  {
    id: 'p39',
    sku: 'AB-SH-04',
    nameEn: 'Suede Penny Loafers for Men',
    nameUr: 'مردانہ سُوئیڈ پینی لوفرز',
    category: 'shoes',
    price: 4190,
    originalPrice: 5200,
    rating: 4.7,
    reviewCount: 32,
    stock: 18,
    sizes: ['40', '41', '42', '43', '44'],
    colors: ['Tobacco Brown', 'Navy'],
    resellerMargin: 550,
    descriptionEn:
      'Smart-casual suede leather slip-on loafers with breathable leather insole, pairing effortlessly with chinos or kurtas.',
    descriptionUr:
      'سمارٹ کیژول سُوئیڈ لیدر لوفرز جو پینٹ اور شلوار قمیض دونوں کے ساتھ جچتے ہیں۔',
    tone: 'sand',
  },
  {
    id: 'p40',
    sku: 'AB-SH-05',
    nameEn: 'Comfort Block-Heel Kolhapuri Sandals',
    nameUr: 'آرام دہ بلاک ہیل کولہاپوری سینڈل',
    category: 'shoes',
    price: 2490,
    originalPrice: 3150,
    rating: 4.6,
    reviewCount: 41,
    stock: 26,
    sizes: ['36', '37', '38', '39', '40'],
    colors: ['Bronze Tan', 'Ivory'],
    isNewArrival: true,
    resellerMargin: 380,
    descriptionEn:
      'Cushioned memory-foam footbed with a stable 1.5-inch block heel and braided faux-leather straps.',
    descriptionUr:
      'نرم میموری فوم سول اور ۱.۵ انچ متوازن بلاک ہیل کے ساتھ روزمرہ و تہوار کے لیے سینڈل۔',
    tone: 'orange',
  },
];

const PRODUCT_MEDIA_OVERRIDES: Record<
  string,
  { imageUrl: string; focalClass?: string }
> = {
  // Women's Fashion
  p1: {
    imageUrl: '/src/assets/images/cat_womens_fashion_lawn_1795762462325.jpg',
    focalClass: 'object-cover object-center',
  },
  p2: {
    imageUrl: '/src/assets/images/hero_pakistani_fashion_editorial_1795761830818.jpg',
    focalClass: 'object-cover object-[42%_30%] scale-110',
  },
  p3: {
    imageUrl: '/src/assets/images/hero_pakistani_fashion_editorial_1795761830818.jpg',
    focalClass: 'object-cover object-[66%_28%] scale-115',
  },
  p4: {
    imageUrl: '/src/assets/images/cat_womens_fashion_lawn_1795762462325.jpg',
    focalClass: 'object-cover object-[82%_55%] scale-125',
  },
  p5: {
    imageUrl: '/src/assets/images/reseller_network_showcase_1795761833111.jpg',
    focalClass: 'object-cover object-[28%_72%] scale-115',
  },

  // Men's Fashion
  p6: {
    imageUrl: '/src/assets/images/cat_mens_fashion_kurta_1795762462923.jpg',
    focalClass: 'object-cover object-[22%_35%] scale-115',
  },
  p7: {
    imageUrl: '/src/assets/images/cat_mens_fashion_kurta_1795762462923.jpg',
    focalClass: 'object-cover object-[76%_50%] scale-115',
  },
  p8: {
    imageUrl: '/src/assets/images/cat_mens_fashion_kurta_1795762462923.jpg',
    focalClass: 'object-cover object-[74%_25%] scale-125',
  },
  p9: {
    imageUrl: '/src/assets/images/cat_mens_fashion_kurta_1795762462923.jpg',
    focalClass: 'object-cover object-center',
  },
  p10: {
    imageUrl: '/src/assets/images/cat_mens_fashion_kurta_1795762462923.jpg',
    focalClass: 'object-cover object-[24%_22%] scale-125',
  },

  // Kids
  p11: {
    imageUrl: '/src/assets/images/cat_kids_apparel_set_1795762463557.jpg',
    focalClass: 'object-cover object-[22%_35%] scale-120',
  },
  p12: {
    imageUrl: '/src/assets/images/cat_kids_apparel_set_1795762463557.jpg',
    focalClass: 'object-cover object-[78%_40%] scale-120',
  },
  p13: {
    imageUrl: '/src/assets/images/cat_kids_apparel_set_1795762463557.jpg',
    focalClass: 'object-cover object-center',
  },
  p14: {
    imageUrl: '/src/assets/images/cat_kids_apparel_set_1795762463557.jpg',
    focalClass: 'object-cover object-[26%_70%] scale-125',
  },
  p15: {
    imageUrl: '/src/assets/images/reseller_network_showcase_1795761833111.jpg',
    focalClass: 'object-cover object-[50%_62%] scale-115',
  },

  // Electronics (p26 watch, p27 earbuds use distinct photo crops; p28-p30 use bespoke studio illustrations)
  p26: {
    imageUrl: '/src/assets/images/hero_electronics_accessories_studio_1795761831354.jpg',
    focalClass: 'object-cover object-[42%_76%] scale-125',
  },
  p27: {
    imageUrl: '/src/assets/images/hero_electronics_accessories_studio_1795761831354.jpg',
    focalClass: 'object-cover object-[25%_22%] scale-125',
  },

  // Home & Kitchen (p32 & p35 use distinct photo crops; p31, p33, p34 use bespoke studio illustrations)
  p32: {
    imageUrl: '/src/assets/images/hero_home_lifestyle_bazaar_1795761832677.jpg',
    focalClass: 'object-cover object-[72%_52%] scale-125',
  },
  p35: {
    imageUrl: '/src/assets/images/hero_home_lifestyle_bazaar_1795761832677.jpg',
    focalClass: 'object-cover object-[38%_52%] scale-125',
  },

  // Shoes (p36 uses khussa closeup crop; p37-p40 use bespoke footwear illustrations or khussa crop)
  p36: {
    imageUrl: '/src/assets/images/hero_pakistani_fashion_editorial_1795761830818.jpg',
    focalClass: 'object-cover object-[44%_88%] scale-135',
  },
  p39: {
    imageUrl: '/src/assets/images/hero_pakistani_fashion_editorial_1795761830818.jpg',
    focalClass: 'object-cover object-[64%_86%] scale-135',
  },
};

export const INITIAL_PRODUCTS: Product[] = RAW_PRODUCTS.map((item) => {
  const discountPercent = Math.round(
    ((item.originalPrice - item.price) / item.originalPrice) * 100
  );
  const media = PRODUCT_MEDIA_OVERRIDES[item.id];

  return {
    id: item.id,
    slug: `${item.sku.toLowerCase()}-${item.nameEn
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '')}`,
    sku: item.sku,
    nameEn: item.nameEn,
    nameUr: item.nameUr,
    category: item.category,
    price: item.price,
    originalPrice: item.originalPrice,
    discountPercent,
    rating: item.rating,
    reviewCount: item.reviewCount,
    stock: item.stock,
    sizes: item.sizes,
    colors: item.colors,
    isFlashDeal: Boolean(item.isFlashDeal),
    isTrending: Boolean(item.isTrending),
    isNewArrival: Boolean(item.isNewArrival),
    resellerMargin: item.resellerMargin,
    descriptionEn: item.descriptionEn,
    descriptionUr: item.descriptionUr,
    imageUrl: media?.imageUrl || '',
    imageFocalClass: media?.focalClass || 'object-cover',
    imagePlaceholder: {
      code: item.sku,
      labelEn: item.nameEn,
      labelUr: item.nameUr,
      replacePath: `public/images/products/${item.sku.toLowerCase()}.jpg`,
      aspect: '4:3',
      tone: item.tone,
    },
    galleryPlaceholders: makeGallery(item.sku, item.nameEn, item.nameUr, item.tone),
    sampleReviews: makeReviews(item.id, item.nameEn),
  };
});
