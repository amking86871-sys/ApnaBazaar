import { BlogPost, HeroSlide } from '../types';

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-1',
    kickerEn: 'New Seasonal Edit · Cash on Delivery',
    kickerUr: 'نیا موسمی کلیکشن · کیش آن ڈیلیوری',
    titleEn: 'Curated Pakistani Craft & Everyday Style',
    titleUr: 'پاکستانی دستکاری اور روزمرہ فیشن کا بہترین انتخاب',
    subtitleEn:
      'Discover embroidered lawn, handcrafted khussas, and verified local brands delivered nationwide in 2–4 working days.',
    subtitleUr:
      'کڑھائی والی لان، ہاتھ سے بنے کھسے اور تصدیق شدہ مقامی برانڈز پورے پاکستان میں ۲ سے ۴ دن میں حاصل کریں۔',
    ctaEn: 'Shop Collection',
    ctaUr: 'کلیکشن دیکھیں',
    ctaLink: '/shop',
    imageUrl: '/src/assets/images/hero_pakistani_fashion_editorial_1795761830818.jpg',
    slotCode: 'HERO-01',
    replacePath: 'public/images/hero/slide-01.jpg',
  },
  {
    id: 'slide-2',
    kickerEn: 'Home & Kitchen · Artisan Living',
    kickerUr: 'گھر اور کچن · معیاری زندگی',
    titleEn: 'Warm Essentials for Modern Pakistani Homes',
    titleUr: 'جدید پاکستانی گھروں کے لیے خوبصورت اور پائیدار اشیاء',
    subtitleEn:
      'From hammered cookware and stoneware tea sets to 300-thread-count cotton bedding at honest PKR prices.',
    subtitleUr:
      'کچن کے بہترین برتن، سیرامک ٹی سیٹس اور خالص کاٹن بیڈ شیٹس مناسب قیمتوں میں۔',
    ctaEn: 'Explore Home & Kitchen',
    ctaUr: 'گھر اور کچن دیکھیں',
    ctaLink: '/category/home-kitchen',
    imageUrl: '/src/assets/images/hero_home_lifestyle_bazaar_1795761832677.jpg',
    slotCode: 'HERO-02',
    replacePath: 'public/images/hero/slide-02.jpg',
  },
  {
    id: 'slide-3',
    kickerEn: 'Smart Gadgets & Accessories',
    kickerUr: 'سمارٹ گیجٹس اور لوازمات',
    titleEn: 'Reliable Tech Tested for Daily Hustle',
    titleUr: 'روزمرہ استعمال کے لیے قابلِ اعتماد سمارٹ ٹیکنالوجی',
    subtitleEn:
      'AMOLED watches, noise-isolating earbuds, and fast GaN chargers backed by our 7-day replacement guarantee.',
    subtitleUr:
      'سمارٹ واچز، وائرلیس ایئربڈز اور فاسٹ چارجرز ۷ دن کی تبدیلی کی گارنٹی کے ساتھ۔',
    ctaEn: 'Browse Electronics',
    ctaUr: 'الیکٹرانکس دیکھیں',
    ctaLink: '/category/electronics',
    imageUrl: '/src/assets/images/hero_electronics_accessories_studio_1795761831354.jpg',
    slotCode: 'HERO-03',
    replacePath: 'public/images/hero/slide-03.jpg',
  },
];

export const RESELLER_BANNER = {
  imageUrl: '/src/assets/images/reseller_network_showcase_1795761833111.jpg',
  slotCode: 'BANNER-RESELLER',
  replacePath: 'public/images/banners/reseller-banner.jpg',
};

export const FAQS = [
  {
    qEn: 'How does Cash on Delivery (COD) work across Pakistan?',
    qUr: 'پورے پاکستان میں کیش آن ڈیلیوری (COD) کیسے کام کرتی ہے؟',
    aEn: 'Place your order online without paying upfront. Our courier partner delivers to your doorstep in 2–4 days (Karachi, Lahore, Islamabad) or 3–5 days in other cities, and you pay in cash upon parcel arrival.',
    aUr: 'آپ بغیر پیشگی ادائیگی کے آن لائن آرڈر کر سکتے ہیں۔ ہمارا کوریئر پارٹنر ۲ سے ۵ دن میں پارسل آپ کے دروازے پر پہنچاتا ہے اور آپ پارسل وصول کرتے وقت نقد رقم ادا کرتے ہیں۔',
  },
  {
    qEn: 'How can I start reselling with ApnaBazaar without investment?',
    qUr: 'میں بغیر سرمایہ کاری کے اپنا بازار کے ساتھ ری سیلنگ کیسے شروع کروں؟',
    aEn: 'Visit our Reseller Program page, pick products from our catalog, add your desired PKR profit margin, and share images with your WhatsApp or Instagram customers. We pack and ship directly in neutral packaging and transfer your profit.',
    aUr: 'ہمارے ری سیلر پروگرام پیج پر جائیں، مصنوعات منتخب کریں، اپنا منافع شامل کریں اور واٹس ایپ یا انسٹاگرام پر شیئر کریں۔ ہم براہ راست کسٹمر کو پارسل بھیجتے ہیں اور آپ کا منافع آپ کو منتقل کر دیتے ہیں۔',
  },
  {
    qEn: 'What is the shipping fee and free delivery threshold?',
    qUr: 'ڈیلیوری چارجز کتنے ہیں اور مفت ڈیلیوری کب ملتی ہے؟',
    aEn: 'Orders above PKR 3,000 qualify for free standard delivery nationwide. Orders below PKR 3,000 have a flat shipping charge of PKR 200.',
    aUr: '۳,۰۰۰ روپے سے زائد کے تمام آرڈرز پر پورے پاکستان میں ڈیلیوری مفت ہے۔ اس سے کم آرڈرز پر صرف ۲۰۰ روپے ڈیلیوری چارجز ہیں۔',
  },
  {
    qEn: 'What if an item arrives damaged or the size does not fit?',
    qUr: 'اگر کوئی چیز خراب نکلے یا سائز پورا نہ آئے تو کیا ہوگا؟',
    aEn: 'ApnaBazaar offers a 7-day hassle-free return and exchange policy for unused items with original tags. Simply contact support with your Order ID.',
    aUr: 'غیر استعمال شدہ اشیاء اور اصل ٹیگ کے ساتھ ۷ دن کے اندر آسان واپسی یا تبدیلی کی سہولت موجود ہے۔ بس اپنے آرڈر آئی ڈی کے ساتھ رابطہ کریں۔',
  },
  {
    qEn: 'Are all images and reviews on this preview real?',
    qUr: 'کیا اس ڈیمو ویب سائٹ پر موجود تمام تصاویر اور ریویوز اصلی ہیں؟',
    aEn: 'This is a demonstration storefront built for ApnaBazaar. All 40 products feature labeled placeholder image slots ready for you to replace with your own photography, and reviews/orders are clearly marked as sample data.',
    aUr: 'یہ اپنا بازار کا ایک ڈیمو سٹور فرنٹ ہے۔ تمام ۴۰ مصنوعات میں لیبل شدہ پلیس ہولڈر تصاویر موجود ہیں جنہیں آپ اپنی اصل تصاویر سے تبدیل کر سکتے ہیں۔',
  },
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'blog-1',
    slug: 'start-zero-investment-reselling-pakistan',
    titleEn: 'How Home-Based Entrepreneurs in Pakistan Earn Weekly With Social Reselling',
    titleUr: 'پاکستان میں گھر بیٹھے خواتین و حضرات سوشل ری سیلنگ سے ہفتہ وار آمدنی کیسے کما رہے ہیں',
    excerptEn:
      'Learn how WhatsApp catalogs, transparent PKR margins, and reliable COD couriers make zero-inventory reselling practical.',
    excerptUr:
      'واٹس ایپ کیٹلاگ، شفاف منافع اور کیش آن ڈیلیوری کے ذریعے بغیر انوینٹری کے کاروبار شروع کرنے کے عملی طریقے۔',
    contentEn: [
      'Social commerce in Pakistan has grown rapidly across Karachi, Lahore, Faisalabad, and smaller towns where shoppers prefer buying from someone they trust on WhatsApp or Instagram.',
      'With ApnaBazaar Reseller Mode, you never have to buy stock upfront or rent storage. Simply browse verified products, check the wholesale base price in PKR, add your own margin (for example PKR 350 to PKR 800 per item), and share with your network.',
      'Once your customer confirms their address and phone number, you submit the order in one minute. ApnaBazaar handles packaging, dispatch, and Cash on Delivery collection—releasing your earned margin weekly via EasyPaisa, JazzCash, or bank transfer.',
    ],
    contentUr: [
      'پاکستان میں سوشل کامرس تیزی سے مقبول ہو رہا ہے جہاں خریدار واٹس ایپ اور انسٹاگرام پر قابل اعتماد افراد سے خریداری کو ترجیح دیتے ہیں۔',
      'اپنا بازار ری سیلر پروگرام کے ساتھ آپ کو پہلے سے مال خریدنے کی ضرورت نہیں۔ بس مصنوعات منتخب کریں، اپنا منافع طے کریں اور کسٹمرز کے ساتھ شیئر کریں۔',
      'کسٹمر کی تصدیق کے بعد آرڈر درج کریں۔ پیکنگ، ڈیلیوری اور رقم کی وصولی ہماری ذمہ داری ہے اور آپ کا منافع ہر ہفتے منتقل کر دیا جاتا ہے۔',
    ],
    categoryEn: 'Reselling Guide',
    categoryUr: 'ری سیلنگ گائیڈ',
    date: 'Nov 18, 2026',
    readTime: '4 min read',
    author: 'Ayesha Siddiqui',
    imageUrl: '/src/assets/images/reseller_network_showcase_1795761833111.jpg',
    placeholder: {
      code: 'BLOG-01',
      labelEn: 'Social Reselling Guide',
      labelUr: 'ری سیلنگ گائیڈ',
      replacePath: 'public/images/blog/blog-01.jpg',
      aspect: '4:3',
      tone: 'teal',
    },
  },
  {
    id: 'blog-2',
    slug: 'choosing-breathable-lawn-cotton-pakistani-weather',
    titleEn: 'A Practical Fabric Guide: Identifying Quality Lawn & Cambric Cotton',
    titleUr: 'معیاری لان اور کیمبرک کاٹن کی پہچان کیسے کریں؟ ایک عملی گائیڈ',
    excerptEn:
      'Thread count, yarn twist, and colourfastness checks that help you shop smarter for Pakistani summers.',
    excerptUr: 'گرمیوں کے موسم کے لیے دھاگے کی کوالٹی اور رنگ پکے ہونے کی پہچان کے آسان طریقے۔',
    contentEn: [
      'Not all summer lawn feels equal after the first wash. High-quality Pakistani lawn typically features an 80x80 or 90x70 thread construction using combed long-staple cotton.',
      'Before buying online, check whether the product notes mention pre-shrunk finishing and reactive dyeing—this prevents shrinkage and keeps deep teal, rust, and pastel shades crisp.',
      'At ApnaBazaar, our textile suppliers in Faisalabad and Lahore test fabric batches for breathability and stitch durability before listing.',
    ],
    contentUr: [
      'ہر لان کا کپڑا پہلی دھلائی کے بعد ایک جیسا نہیں رہتا۔ معیاری لان عام طور پر ۹۰ بائی ۷۰ یا ۸۰ بائی ۸۰ دھاگے سے تیار کی جاتی ہے۔',
      'آن لائن خریداری کرتے وقت پری شرنک اور پکے رنگوں کی تفصیل ضرور دیکھیں تاکہ کپڑا سکڑے نہیں اور رنگ خراب نہ ہوں۔',
      'اپنا بازار پر فیصل آباد اور لاہور کے تصدیق شدہ سپلائرز معیار کی جانچ کے بعد مصنوعات شامل کرتے ہیں۔',
    ],
    categoryEn: 'Style & Fabric',
    categoryUr: 'فیشن اور کپڑا',
    date: 'Nov 12, 2026',
    readTime: '3 min read',
    author: 'Hamza Tariq',
    imageUrl: '/src/assets/images/cat_womens_fashion_lawn_1795762462325.jpg',
    placeholder: {
      code: 'BLOG-02',
      labelEn: 'Lawn & Cotton Guide',
      labelUr: 'لان اور کاٹن گائیڈ',
      replacePath: 'public/images/blog/blog-02.jpg',
      aspect: '4:3',
      tone: 'orange',
    },
  },
  {
    id: 'blog-3',
    slug: 'cod-delivery-tips-for-online-shoppers',
    titleEn: '5 Smart Habits for Smooth Cash on Delivery Shopping in Pakistan',
    titleUr: 'کیش آن ڈیلیوری خریداری کو آسان اور محفوظ بنانے کے ۵ مفید طریقے',
    excerptEn:
      'Simple steps from verifying your Order ID to inspecting outer parcel seals before handing over cash.',
    excerptUr: 'آرڈر آئی ڈی چیک کرنے سے لے کر پارسل کی سیل دیکھنے تک اہم احتیاطی تدابیر۔',
    contentEn: [
      'Cash on Delivery remains Pakistan’s most trusted payment option. Keeping your phone active on the day of delivery ensures couriers reach your lane without delays.',
      'Always verify your Order ID (for example AB-10482) and exact COD payable amount in PKR on the shipping label before making payment.',
      'If you ever notice a tampered outer seal, contact our support desk immediately with your tracking code.',
    ],
    contentUr: [
      'پاکستان میں کیش آن ڈیلیوری سب سے زیادہ قابلِ اعتماد طریقہ ہے۔ ڈیلیوری کے دن اپنا موبائل نمبر فعال رکھیں تاکہ رائیڈر آسانی سے رابطہ کر سکے۔',
      'ادائیگی سے پہلے پارسل پر درج آرڈر آئی ڈی اور کل رقم کی تصدیق ضرور کریں۔',
      'کسی بھی مسئلے کی صورت میں فوراً ہمارے کسٹمر سپورٹ سے رابطہ کریں۔',
    ],
    categoryEn: 'Buyer Tips',
    categoryUr: 'خریداروں کے لیے',
    date: 'Nov 04, 2026',
    readTime: '3 min read',
    author: 'Zainab Raza',
    imageUrl: '/src/assets/images/hero_home_lifestyle_bazaar_1795761832677.jpg',
    placeholder: {
      code: 'BLOG-03',
      labelEn: 'COD Shopping Tips',
      labelUr: 'کیش آن ڈیلیوری گائیڈ',
      replacePath: 'public/images/blog/blog-03.jpg',
      aspect: '4:3',
      tone: 'emerald',
    },
  },
  {
    id: 'blog-4',
    slug: 'handcrafted-peshawari-chappal-care',
    titleEn: 'Caring for Handcrafted Leather Khussas & Peshawari Chappals',
    titleUr: 'ہاتھ سے بنی لیدر کھسہ اور پشاوری چپل کی دیکھ بھال کیسے کریں',
    excerptEn:
      'Keep vegetable-tanned leather supple and embroidery threads bright for years with simple home care.',
    excerptUr: 'خالص چمڑے اور کڑھائی کو سالوں تک نیا رکھنے کے آسان گھریلو طریقے۔',
    contentEn: [
      'Authentic leather khussas and Charsadda chappals mould gradually to the shape of your foot. Avoid soaking them in water; wipe dust gently with a dry cotton cloth.',
      'Apply a tiny dab of neutral leather balm once every few months to keep full-grain leather hydrated during dry winter weather.',
    ],
    contentUr: [
      'اصلی چمڑے کی کھسہ اور پشاوری چپل وقت کے ساتھ پاؤں کے مطابق ڈھل جاتی ہے۔ انہیں پانی میں بھگونے سے گریز کریں اور خشک کپڑے سے صاف کریں۔',
      'سردیوں میں چمڑے کو نرم رکھنے کے لیے ہلکی سی لیدر کریم استعمال کریں۔',
    ],
    categoryEn: 'Craftsmanship',
    categoryUr: 'دستکاری',
    date: 'Oct 27, 2026',
    readTime: '3 min read',
    author: 'Bilal Afridi',
    imageUrl: '/src/assets/images/hero_pakistani_fashion_editorial_1795761830818.jpg',
    placeholder: {
      code: 'BLOG-04',
      labelEn: 'Footwear Care',
      labelUr: 'جوتوں کی دیکھ بھال',
      replacePath: 'public/images/blog/blog-04.jpg',
      aspect: '4:3',
      tone: 'sand',
    },
  },
];
