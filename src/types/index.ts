export type Language = 'en' | 'ur';

export type CategorySlug =
  | 'womens-fashion'
  | 'mens-fashion'
  | 'kids'
  | 'beauty'
  | 'jewellery'
  | 'electronics'
  | 'home-kitchen'
  | 'shoes';

export interface ImagePlaceholderMeta {
  code: string;
  labelEn: string;
  labelUr: string;
  replacePath: string;
  aspect: '4:3' | '16:9' | '1:1' | '3:4';
  tone: 'teal' | 'orange' | 'sand' | 'slate' | 'rose' | 'emerald' | 'amber' | 'indigo';
}

export interface ProductReview {
  id: string;
  author: string;
  city: string;
  rating: number;
  date: string;
  comment: string;
  isSample: boolean;
}

export interface Product {
  id: string;
  slug: string;
  sku: string;
  nameEn: string;
  nameUr: string;
  category: CategorySlug;
  price: number;
  originalPrice: number;
  discountPercent: number;
  rating: number;
  reviewCount: number;
  stock: number;
  sizes: string[];
  colors: string[];
  isFlashDeal: boolean;
  isTrending: boolean;
  isNewArrival: boolean;
  resellerMargin: number;
  descriptionEn: string;
  descriptionUr: string;
  imageUrl?: string;
  imageFocalClass?: string;
  imagePlaceholder: ImagePlaceholderMeta;
  galleryPlaceholders: ImagePlaceholderMeta[];
  sampleReviews: ProductReview[];
}

export interface CategoryInfo {
  slug: CategorySlug;
  nameEn: string;
  nameUr: string;
  descriptionEn: string;
  descriptionUr: string;
  imageUrl?: string;
  placeholder: ImagePlaceholderMeta;
}

export interface CartItem {
  productId: string;
  quantity: number;
  selectedSize: string;
  selectedColor: string;
}

export type OrderStatus = 'Placed' | 'Packed' | 'Shipped' | 'Delivered' | 'Cancelled';

export interface OrderItemSnapshot {
  productId: string;
  nameEn: string;
  nameUr: string;
  sku: string;
  price: number;
  quantity: number;
  selectedSize: string;
  selectedColor: string;
}

export interface Order {
  id: string;
  createdAt: string;
  customerName: string;
  phone: string;
  city: string;
  address: string;
  notes?: string;
  paymentMethod: 'COD' | 'Demo Wallet';
  subtotal: number;
  shippingFee: number;
  discount: number;
  total: number;
  status: OrderStatus;
  courier: string;
  trackingCode: string;
  items: OrderItemSnapshot[];
  isDemo: boolean;
}

export interface Address {
  id: string;
  label: string;
  recipientName: string;
  phone: string;
  city: string;
  street: string;
  isDefault: boolean;
}

export interface DemoUser {
  id: string;
  name: string;
  email: string;
  phone: string;
  city: string;
  role: 'customer' | 'reseller' | 'admin';
  resellerStoreName?: string;
  payoutMethod?: string;
  addresses: Address[];
}

export interface ResellerSampleOrder {
  id: string;
  productName: string;
  customerCity: string;
  wholesalePrice: number;
  resalePrice: number;
  marginEarned: number;
  status: 'Settled' | 'In Transit' | 'Pending COD';
  date: string;
}

export interface BlogPost {
  id: string;
  slug: string;
  titleEn: string;
  titleUr: string;
  excerptEn: string;
  excerptUr: string;
  contentEn: string[];
  contentUr: string[];
  categoryEn: string;
  categoryUr: string;
  date: string;
  readTime: string;
  author: string;
  imageUrl?: string;
  placeholder: ImagePlaceholderMeta;
}

export interface HeroSlide {
  id: string;
  kickerEn: string;
  kickerUr: string;
  titleEn: string;
  titleUr: string;
  subtitleEn: string;
  subtitleUr: string;
  ctaEn: string;
  ctaUr: string;
  ctaLink: string;
  imageUrl: string;
  slotCode: string;
  replacePath: string;
}
