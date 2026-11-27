import { useState } from 'react';
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { Breadcrumb } from '../components/common/Breadcrumb';
import { EmptyState } from '../components/common/EmptyState';
import { LabeledImage } from '../components/common/LabeledImage';
import { useCart } from '../context/CartContext';
import { useLanguage } from '../context/LanguageContext';
import { useToast } from '../context/ToastContext';
import { formatPKR } from '../data/translations';

export function CartPage() {
  const { lang, dir, t } = useLanguage();
  const {
    detailedItems,
    subtotal,
    shippingFee,
    freeShippingThreshold,
    updateQuantity,
    removeFromCart,
    clearCart,
  } = useCart();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [promoCode, setPromoCode] = useState('');
  const [promoApplied, setPromoApplied] = useState(false);

  const discount = promoApplied ? Math.round(subtotal * 0.1) : 0;
  const total = Math.max(0, subtotal + shippingFee - discount);
  const amountForFreeShipping = Math.max(0, freeShippingThreshold - subtotal);

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    if (promoCode.trim().toUpperCase() === 'APNA10') {
      setPromoApplied(true);
      showToast(
        lang === 'ur' ? '۱۰ فیصد ڈیمو ڈسکاؤنٹ لاگو ہو گیا' : 'Demo promo APNA10 applied (10% off)',
        'success'
      );
    } else {
      showToast(
        lang === 'ur' ? 'درست کوڈ APNA10 آزمائیں' : 'Invalid code — try demo code APNA10',
        'error'
      );
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <Breadcrumb items={[{ label: t('navCart') }]} />

      <div className="flex items-center justify-between gap-4 mb-6">
        <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-[#18181B]">
          {t('navCart')}
        </h1>
        {detailedItems.length > 0 && (
          <button
            type="button"
            onClick={() => {
              clearCart();
              showToast(lang === 'ur' ? 'کارٹ خالی کر دیا گیا' : 'Cart cleared', 'info');
            }}
            className="text-xs font-semibold text-red-600 hover:underline"
          >
            {lang === 'ur' ? 'کارٹ خالی کریں' : 'Clear Cart'}
          </button>
        )}
      </div>

      {detailedItems.length === 0 ? (
        <EmptyState
          icon={<ShoppingBag className="h-6 w-6" />}
          title={t('emptyCartTitle')}
          description={t('emptyCartDesc')}
          actionLabel={t('backToShop')}
          actionTo="/shop"
        />
      ) : (
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
          {/* Cart Items */}
          <div className="lg:col-span-8 space-y-4">
            {/* Free shipping banner */}
            <div className="rounded-2xl border border-[#0F766E]/20 bg-[#0F766E]/6 px-4 py-3 text-xs sm:text-sm font-medium text-[#0F766E]">
              {amountForFreeShipping === 0
                ? lang === 'ur'
                  ? 'مبارک ہو! آپ کا آرڈر مفت ڈیلیوری کے لیے اہل ہے۔'
                  : 'Your order qualifies for FREE nationwide delivery!'
                : lang === 'ur'
                  ? `مفت ڈیلیوری کے لیے مزید ${formatPKR(amountForFreeShipping, lang)} کی خریداری کریں`
                  : `Add ${formatPKR(amountForFreeShipping, lang)} more to unlock free delivery`}
            </div>

            {detailedItems.map((item) => {
              const name = lang === 'ur' ? item.product.nameUr : item.product.nameEn;
              return (
                <div
                  key={`${item.productId}-${item.selectedSize}-${item.selectedColor}`}
                  className="flex flex-col sm:flex-row gap-4 rounded-2xl border border-black/[0.06] bg-white p-4 shadow-xs"
                >
                  <Link
                    to={`/product/${item.productId}`}
                    className="h-28 w-full sm:w-36 shrink-0 overflow-hidden rounded-xl"
                  >
                    <LabeledImage
                      imageUrl={item.product.imageUrl}
                      placeholder={item.product.imagePlaceholder}
                      category={item.product.category}
                      alt={name}
                      compact
                      className="h-full w-full"
                    />
                  </Link>

                  <div className="flex flex-1 flex-col justify-between gap-2">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <Link
                          to={`/product/${item.productId}`}
                          className="text-base font-bold text-[#18181B] hover:text-[#0F766E]"
                        >
                          {name}
                        </Link>
                        <p className="mt-0.5 text-xs text-[#52525B]">
                          {item.selectedSize} · {item.selectedColor} · SKU {item.product.sku}
                        </p>
                      </div>
                      <button
                        type="button"
                        aria-label={`Remove ${name}`}
                        onClick={() => {
                          removeFromCart(item.productId, item.selectedSize, item.selectedColor);
                          showToast('Item removed from cart', 'info');
                        }}
                        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-[#71717A] hover:bg-red-50 hover:text-red-600 transition-colors"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                      <div className="inline-flex h-9 items-center rounded-xl border border-black/10 bg-[#FAFAF7]">
                        <button
                          type="button"
                          aria-label="Decrease quantity"
                          onClick={() =>
                            updateQuantity(
                              item.productId,
                              item.selectedSize,
                              item.selectedColor,
                              item.quantity - 1
                            )
                          }
                          className="flex h-9 w-9 items-center justify-center text-[#18181B] hover:text-[#0F766E]"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="w-8 text-center text-xs font-bold tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          aria-label="Increase quantity"
                          onClick={() =>
                            updateQuantity(
                              item.productId,
                              item.selectedSize,
                              item.selectedColor,
                              item.quantity + 1
                            )
                          }
                          className="flex h-9 w-9 items-center justify-center text-[#18181B] hover:text-[#0F766E]"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>

                      <div className="text-end">
                        <p className="text-sm font-bold text-[#0F766E] tabular-nums">
                          {formatPKR(item.lineTotal, lang)}
                        </p>
                        <p className="text-[11px] text-[#71717A] tabular-nums">
                          {formatPKR(item.product.price, lang)} × {item.quantity}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Order Summary */}
          <aside className="lg:col-span-4 rounded-3xl border border-black/[0.06] bg-white p-6 shadow-xs space-y-5">
            <h2 className="font-display text-lg font-bold text-[#18181B]">
              {lang === 'ur' ? 'آرڈر کا خلاصہ' : 'Order Summary'}
            </h2>

            <form onSubmit={handleApplyPromo} className="flex gap-2">
              <input
                type="text"
                value={promoCode}
                onChange={(e) => setPromoCode(e.target.value)}
                placeholder="Promo code (try APNA10)"
                aria-label="Promo code"
                className="h-10 flex-1 rounded-xl border border-black/10 bg-[#FAFAF7] px-3 text-xs"
              />
              <button
                type="submit"
                className="h-10 rounded-xl border border-[#0F766E] px-3.5 text-xs font-semibold text-[#0F766E] hover:bg-[#0F766E] hover:text-white transition-colors"
              >
                {lang === 'ur' ? 'لاگو کریں' : 'Apply'}
              </button>
            </form>

            <div className="space-y-2.5 border-t border-black/[0.06] pt-4 text-sm">
              <div className="flex justify-between text-[#52525B]">
                <span>{lang === 'ur' ? 'ذیلی کل' : 'Subtotal'}</span>
                <span className="font-semibold text-[#18181B] tabular-nums">
                  {formatPKR(subtotal, lang)}
                </span>
              </div>
              <div className="flex justify-between text-[#52525B]">
                <span>{lang === 'ur' ? 'ڈیلیوری فیس' : 'Shipping'}</span>
                <span className="font-semibold text-[#18181B] tabular-nums">
                  {shippingFee === 0 ? (lang === 'ur' ? 'مفت' : 'Free') : formatPKR(shippingFee, lang)}
                </span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-[#0F766E]">
                  <span>Promo (APNA10)</span>
                  <span className="font-semibold tabular-nums">-{formatPKR(discount, lang)}</span>
                </div>
              )}
              <div className="flex justify-between border-t border-black/[0.06] pt-3 text-base font-extrabold text-[#18181B]">
                <span>{lang === 'ur' ? 'کل رقم (COD)' : 'Total Payable'}</span>
                <span className="text-[#0F766E] tabular-nums">{formatPKR(total, lang)}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => navigate('/checkout', { state: { discount } })}
              className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#0F766E] px-6 text-sm font-semibold text-white hover:bg-[#115E59] transition-colors"
            >
              <span>{lang === 'ur' ? 'چیک آؤٹ پر جائیں' : 'Proceed to Checkout'}</span>
              <ArrowRight className={`h-4 w-4 ${dir === 'rtl' ? 'rotate-180' : ''}`} />
            </button>
          </aside>
        </div>
      )}
    </div>
  );
}
