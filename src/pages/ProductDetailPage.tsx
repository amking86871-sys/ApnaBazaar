import React, { useEffect, useState } from 'react';
import {
  Check,
  Heart,
  Minus,
  Plus,
  Share2,
  ShieldCheck,
  ShoppingCart,
  Star,
  Truck,
} from 'lucide-react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { Breadcrumb } from '../components/common/Breadcrumb';
import { EmptyState } from '../components/common/EmptyState';
import { LabeledImage } from '../components/common/LabeledImage';
import { ProductCard } from '../components/common/ProductCard';
import { useCart } from '../context/CartContext';
import { useLanguage } from '../context/LanguageContext';
import { useStore } from '../context/StoreContext';
import { useToast } from '../context/ToastContext';
import { useWishlist } from '../context/WishlistContext';
import { CATEGORIES } from '../data/categories';
import { formatPKR } from '../data/translations';

export function ProductDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { lang, t } = useLanguage();
  const { products, getProductById, addSampleReview } = useStore();
  const { addToCart } = useCart();
  const { isWishlisted, toggleWishlist } = useWishlist();
  const { showToast } = useToast();

  const product = id ? getProductById(id) : undefined;

  const [activeSlot, setActiveSlot] = useState(0);
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [quantity, setQuantity] = useState(1);

  // Sample Review Form
  const [reviewerName, setReviewerName] = useState('');
  const [reviewerCity, setReviewerCity] = useState('Lahore');
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewText, setReviewText] = useState('');

  useEffect(() => {
    if (product) {
      setActiveSlot(0);
      setSelectedSize(product.sizes[0] || 'Standard');
      setSelectedColor(product.colors[0] || 'Default');
      setQuantity(1);
    }
  }, [product?.id]);

  if (!product) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <EmptyState
          icon={<ShoppingCart className="h-6 w-6" />}
          title={lang === 'ur' ? 'پروڈکٹ نہیں ملی' : 'Product not found'}
          description={
            lang === 'ur'
              ? 'مطلوبہ پروڈکٹ دستیاب نہیں ہے۔'
              : 'This product may have been removed or the link is incorrect.'
          }
          actionLabel={t('backToShop')}
          actionTo="/shop"
        />
      </div>
    );
  }

  const name = lang === 'ur' ? product.nameUr : product.nameEn;
  const description = lang === 'ur' ? product.descriptionUr : product.descriptionEn;
  const catInfo = CATEGORIES.find((c) => c.slug === product.category);
  const catName = catInfo ? (lang === 'ur' ? catInfo.nameUr : catInfo.nameEn) : product.category;
  const wishlisted = isWishlisted(product.id);
  const gallery = product.galleryPlaceholders.length
    ? product.galleryPlaceholders
    : [product.imagePlaceholder];

  const related = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const handleAdd = () => {
    addToCart(product.id, quantity, selectedSize, selectedColor);
    showToast(
      lang === 'ur' ? `${name} کارٹ میں شامل ہو گیا` : `${name} added to cart`,
      'success'
    );
  };

  const handleBuyNow = () => {
    addToCart(product.id, quantity, selectedSize, selectedColor);
    navigate('/checkout');
  };

  const handleShare = async () => {
    const shareText = `${name} — ${formatPKR(product.price, lang)} on ApnaBazaar (Cash on Delivery)`;
    try {
      if (navigator.clipboard) {
        await navigator.clipboard.writeText(`${shareText} · ${window.location.href}`);
      }
      showToast(
        lang === 'ur' ? 'پروڈکٹ لنک کاپی ہو گیا' : 'Product link copied to share',
        'info'
      );
    } catch {
      showToast('Share link ready', 'info');
    }
  };

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewerName.trim() || !reviewText.trim()) {
      showToast(
        lang === 'ur' ? 'نام اور تبصرہ درج کریں' : 'Please enter your name and review comment',
        'error'
      );
      return;
    }
    addSampleReview(product.id, {
      id: `rev-${Date.now()}`,
      author: reviewerName.trim(),
      city: reviewerCity,
      rating: reviewRating,
      date: 'Just now (Sample)',
      comment: reviewText.trim(),
      isSample: true,
    });
    setReviewerName('');
    setReviewText('');
    showToast(
      lang === 'ur' ? 'ڈیمو ریویو شامل کر دیا گیا' : 'Sample review added (Demo)',
      'success'
    );
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 pb-24 md:pb-12">
      <Breadcrumb
        items={[
          { label: t('navShop'), to: '/shop' },
          { label: catName, to: `/category/${product.category}` },
          { label: name },
        ]}
      />

      {/* Main Split Module */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
        {/* Left: Image Gallery */}
        <div className="lg:col-span-6 space-y-3">
          <div className="aspect-[4/3] w-full overflow-hidden rounded-3xl border border-black/[0.06] bg-white shadow-xs">
            <LabeledImage
              imageUrl={activeSlot === 0 || activeSlot === 1 ? product.imageUrl : ''}
              focalClass={
                activeSlot === 1
                  ? 'object-cover object-center scale-125'
                  : product.imageFocalClass
              }
              placeholder={gallery[activeSlot] || product.imagePlaceholder}
              category={product.category}
              alt={name}
              className="h-full w-full"
            />
          </div>

          <div className="grid grid-cols-3 gap-3">
            {gallery.map((slot, idx) => (
              <button
                key={slot.code}
                type="button"
                onClick={() => setActiveSlot(idx)}
                className={`aspect-[4/3] overflow-hidden rounded-2xl border-2 transition-all ${
                  activeSlot === idx
                    ? 'border-[#0F766E] shadow-xs'
                    : 'border-black/[0.06] opacity-80 hover:opacity-100'
                }`}
              >
                <LabeledImage
                  imageUrl={idx === 0 || idx === 1 ? product.imageUrl : ''}
                  focalClass={
                    idx === 1
                      ? 'object-cover object-center scale-125'
                      : product.imageFocalClass
                  }
                  placeholder={slot}
                  category={product.category}
                  alt={`${name} view ${idx + 1}`}
                  compact
                  className="h-full w-full"
                />
              </button>
            ))}
          </div>
        </div>

        {/* Right: Contiguous Purchase Module */}
        <div className="lg:col-span-6 rounded-3xl border border-black/[0.06] bg-white p-6 sm:p-8 shadow-xs">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#52525B]">
            <div className="flex items-center gap-2">
              <Link to={`/category/${product.category}`} className="font-semibold text-[#0F766E] hover:underline">
                {catName}
              </Link>
              <span aria-hidden="true">·</span>
              <span className="font-mono-num">SKU: {product.sku}</span>
            </div>
            <span className="font-medium text-[#0F766E]">
              {product.stock > 0 ? `${t('inStock')} (${product.stock})` : t('outOfStock')}
            </span>
          </div>

          <h1 className="mt-2 font-display text-2xl sm:text-3xl font-extrabold text-[#18181B] leading-tight">
            {name}
          </h1>

          {/* Rating & Reseller Margin */}
          <div className="mt-3 flex flex-wrap items-center gap-4 text-sm">
            <span className="inline-flex items-center gap-1 font-semibold text-[#18181B] tabular-nums">
              <Star className="h-4 w-4 fill-[#F97316] text-[#F97316]" aria-hidden="true" />
              {product.rating.toFixed(1)}
              <span className="font-normal text-[#52525B]">
                ({product.reviewCount} {lang === 'ur' ? 'ریویوز' : 'sample reviews'})
              </span>
            </span>
            <span className="text-xs font-medium text-[#0F766E] bg-[#0F766E]/8 px-2.5 py-1 rounded-lg">
              {lang === 'ur'
                ? `ری سیلر مارجن: ${formatPKR(product.resellerMargin, lang)}`
                : `Suggested Reseller Margin: +${formatPKR(product.resellerMargin, lang)}`}
            </span>
          </div>

          {/* Price */}
          <div className="mt-5 flex flex-wrap items-baseline gap-3 border-y border-black/[0.06] py-4">
            <span className="text-2xl sm:text-3xl font-extrabold text-[#0F766E] tabular-nums">
              {formatPKR(product.price, lang)}
            </span>
            {product.originalPrice > product.price && (
              <>
                <span className="text-base text-[#71717A] line-through tabular-nums">
                  {formatPKR(product.originalPrice, lang)}
                </span>
                <span className="rounded-lg bg-[#F97316] px-2.5 py-0.5 text-xs font-bold text-white tabular-nums">
                  {product.discountPercent}% OFF
                </span>
              </>
            )}
          </div>

          {/* Size Selector */}
          <div className="mt-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#52525B] mb-2">
              {lang === 'ur' ? 'سائز منتخب کریں' : 'Size / Variant'}
            </p>
            <div className="flex flex-wrap gap-2">
              {product.sizes.map((sz) => (
                <button
                  key={sz}
                  type="button"
                  onClick={() => setSelectedSize(sz)}
                  className={`min-h-[40px] rounded-xl border px-4 text-xs font-semibold transition-colors ${
                    selectedSize === sz
                      ? 'border-[#0F766E] bg-[#0F766E] text-white'
                      : 'border-black/10 bg-[#FAFAF7] text-[#18181B] hover:border-[#0F766E]'
                  }`}
                >
                  {sz}
                </button>
              ))}
            </div>
          </div>

          {/* Color Selector */}
          <div className="mt-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#52525B] mb-2">
              {lang === 'ur' ? 'رنگ منتخب کریں' : 'Color Option'}
            </p>
            <div className="flex flex-wrap gap-2">
              {product.colors.map((clr) => (
                <button
                  key={clr}
                  type="button"
                  onClick={() => setSelectedColor(clr)}
                  className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border px-3.5 text-xs font-semibold transition-colors ${
                    selectedColor === clr
                      ? 'border-[#0F766E] bg-[#0F766E]/10 text-[#0F766E]'
                      : 'border-black/10 bg-[#FAFAF7] text-[#18181B] hover:border-[#0F766E]'
                  }`}
                >
                  {selectedColor === clr && <Check className="h-3.5 w-3.5" aria-hidden="true" />}
                  <span>{clr}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Quantity & Actions */}
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <div className="inline-flex h-11 items-center rounded-xl border border-black/10 bg-[#FAFAF7]">
              <button
                type="button"
                aria-label="Decrease quantity"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="flex h-11 w-10 items-center justify-center text-[#18181B] hover:text-[#0F766E]"
              >
                <Minus className="h-4 w-4" />
              </button>
              <span className="w-10 text-center text-sm font-bold tabular-nums">{quantity}</span>
              <button
                type="button"
                aria-label="Increase quantity"
                onClick={() => setQuantity((q) => Math.min(product.stock || 20, q + 1))}
                className="flex h-11 w-10 items-center justify-center text-[#18181B] hover:text-[#0F766E]"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>

            <button
              type="button"
              onClick={handleAdd}
              disabled={product.stock <= 0}
              className="flex-1 min-w-[140px] inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-[#0F766E] px-5 text-sm font-semibold text-white hover:bg-[#115E59] transition-colors disabled:bg-zinc-300"
            >
              <ShoppingCart className="h-4 w-4" />
              <span>{t('addToCart')}</span>
            </button>

            <button
              type="button"
              onClick={handleBuyNow}
              disabled={product.stock <= 0}
              className="flex-1 min-w-[130px] inline-flex h-11 items-center justify-center rounded-xl bg-[#F97316] px-5 text-sm font-semibold text-white hover:bg-[#EA580C] transition-colors disabled:bg-zinc-300"
            >
              {t('buyNow')}
            </button>

            <button
              type="button"
              aria-label="Toggle wishlist"
              onClick={() => {
                const added = toggleWishlist(product.id);
                showToast(added ? 'Saved to wishlist' : 'Removed from wishlist', 'info');
              }}
              className={`flex h-11 w-11 items-center justify-center rounded-xl border border-black/10 transition-colors ${
                wishlisted ? 'bg-[#F97316]/10 text-[#F97316]' : 'bg-white text-[#52525B]'
              }`}
            >
              <Heart className={`h-5 w-5 ${wishlisted ? 'fill-current' : ''}`} />
            </button>

            <button
              type="button"
              aria-label="Share product"
              onClick={handleShare}
              className="flex h-11 w-11 items-center justify-center rounded-xl border border-black/10 bg-white text-[#52525B] hover:text-[#0F766E]"
            >
              <Share2 className="h-5 w-5" />
            </button>
          </div>

          {/* Description & Delivery Notes */}
          <div className="mt-6 space-y-4 border-t border-black/[0.06] pt-5">
            <div>
              <h2 className="text-sm font-bold text-[#18181B]">
                {lang === 'ur' ? 'تفصیلات' : 'Product Description'}
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-[#52525B]">{description}</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-[#52525B]">
              <div className="flex items-center gap-2 rounded-xl bg-[#FAFAF7] p-3">
                <Truck className="h-4 w-4 text-[#0F766E] shrink-0" />
                <span>{t('freeShippingNote')}</span>
              </div>
              <div className="flex items-center gap-2 rounded-xl bg-[#FAFAF7] p-3">
                <ShieldCheck className="h-4 w-4 text-[#0F766E] shrink-0" />
                <span>{t('trustReturnTitle')}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Reviews Section (Clearly Marked Sample Data) */}
      <section className="mt-12 rounded-3xl border border-black/[0.06] bg-white p-6 sm:p-8 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-black/[0.06] pb-4 mb-6">
          <div>
            <h2 className="font-display text-xl font-bold text-[#18181B]">
              {lang === 'ur' ? 'کسٹمر ریویوز' : 'Customer Reviews'}
            </h2>
            <p className="mt-1 text-xs font-medium text-[#F97316]">
              {t('sampleReviewsNotice')}
            </p>
          </div>
          <div className="text-sm font-bold text-[#18181B] tabular-nums">
            {product.rating.toFixed(1)} / 5.0 ★
          </div>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7 space-y-4">
            {product.sampleReviews.map((rev) => (
              <div
                key={rev.id}
                className="rounded-2xl border border-black/[0.06] bg-[#FAFAF7] p-4"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="text-sm font-bold text-[#18181B]">
                    {rev.author} <span className="font-normal text-[#52525B]">· {rev.city}</span>
                  </div>
                  <span className="text-xs font-semibold text-[#F97316] tabular-nums">
                    {'★'.repeat(rev.rating)}
                  </span>
                </div>
                <p className="mt-2 text-sm text-[#52525B] leading-relaxed">{rev.comment}</p>
                <p className="mt-2 text-[11px] text-[#71717A]">
                  {rev.date} · Sample Data
                </p>
              </div>
            ))}
          </div>

          {/* Add Sample Review Form */}
          <form
            onSubmit={handleReviewSubmit}
            className="lg:col-span-5 rounded-2xl border border-black/[0.06] bg-[#FAFAF7] p-5 space-y-3"
          >
            <h3 className="text-sm font-bold text-[#18181B]">
              {lang === 'ur' ? 'نمونہ ریویو شامل کریں' : 'Add a Sample Review (Demo)'}
            </h3>
            <input
              type="text"
              value={reviewerName}
              onChange={(e) => setReviewerName(e.target.value)}
              placeholder={lang === 'ur' ? 'آپ کا نام' : 'Your name'}
              className="h-10 w-full rounded-xl border border-black/10 bg-white px-3 text-sm"
            />
            <div className="grid grid-cols-2 gap-2">
              <input
                type="text"
                value={reviewerCity}
                onChange={(e) => setReviewerCity(e.target.value)}
                placeholder="City"
                className="h-10 w-full rounded-xl border border-black/10 bg-white px-3 text-sm"
              />
              <select
                value={reviewRating}
                onChange={(e) => setReviewRating(Number(e.target.value))}
                className="h-10 w-full rounded-xl border border-black/10 bg-white px-3 text-sm"
              >
                <option value={5}>5 Stars</option>
                <option value={4}>4 Stars</option>
                <option value={3}>3 Stars</option>
              </select>
            </div>
            <textarea
              rows={3}
              value={reviewText}
              onChange={(e) => setReviewText(e.target.value)}
              placeholder={lang === 'ur' ? 'اپنا تبصرہ لکھیں...' : 'Write your sample review...'}
              className="w-full rounded-xl border border-black/10 bg-white p-3 text-sm"
            />
            <button
              type="submit"
              className="h-10 w-full rounded-xl bg-[#0F766E] text-xs font-semibold text-white hover:bg-[#115E59]"
            >
              {lang === 'ur' ? 'ریویو پوسٹ کریں' : 'Post Sample Review'}
            </button>
          </form>
        </div>
      </section>

      {/* Related Products */}
      {related.length > 0 && (
        <section className="mt-12">
          <h2 className="font-display text-xl sm:text-2xl font-bold text-[#18181B] mb-6">
            {lang === 'ur' ? 'ملتی جلتی مصنوعات' : 'Related Products'}
          </h2>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
