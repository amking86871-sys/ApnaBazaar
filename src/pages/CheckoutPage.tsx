import React, { useState } from 'react';
import { AlertTriangle, Banknote, ShieldCheck } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Breadcrumb } from '../components/common/Breadcrumb';
import { EmptyState } from '../components/common/EmptyState';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useLanguage } from '../context/LanguageContext';
import { useStore } from '../context/StoreContext';
import { useToast } from '../context/ToastContext';
import { PAKISTANI_CITIES } from '../data/categories';
import { formatPKR } from '../data/translations';
import { Order } from '../types';

export function CheckoutPage() {
  const { lang, t } = useLanguage();
  const { detailedItems, subtotal, shippingFee, clearCart } = useCart();
  const { user } = useAuth();
  const { addOrder } = useStore();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const location = useLocation();
  const promoDiscount = (location.state as { discount?: number } | null)?.discount || 0;

  const defaultAddr = user?.addresses.find((a) => a.isDefault) || user?.addresses[0];

  const [customerName, setCustomerName] = useState(defaultAddr?.recipientName || user?.name || '');
  const [phone, setPhone] = useState(defaultAddr?.phone || user?.phone || '');
  const [city, setCity] = useState(defaultAddr?.city || user?.city || 'Lahore');
  const [address, setAddress] = useState(defaultAddr?.street || '');
  const [notes, setNotes] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'COD' | 'Demo Wallet'>('COD');
  const [errors, setErrors] = useState<Record<string, string>>({});

  const total = Math.max(0, subtotal + shippingFee - promoDiscount);

  if (detailedItems.length === 0) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <EmptyState
          icon={<Banknote className="h-6 w-6" />}
          title={t('emptyCartTitle')}
          description={t('emptyCartDesc')}
          actionLabel={t('backToShop')}
          actionTo="/shop"
        />
      </div>
    );
  }

  const validate = () => {
    const nextErrors: Record<string, string> = {};
    if (customerName.trim().length < 3) {
      nextErrors.customerName =
        lang === 'ur' ? 'کم از کم ۳ حروف کا نام درج کریں' : 'Please enter full name (min 3 characters)';
    }
    const cleanPhone = phone.replace(/[\s-]/g, '');
    if (!/^(\+92|0)?3\d{9}$/.test(cleanPhone)) {
      nextErrors.phone =
        lang === 'ur'
          ? 'درست پاکستانی موبائل نمبر درج کریں (03XX-XXXXXXX)'
          : 'Enter a valid Pakistani mobile number (e.g., 0300-1234567)';
    }
    if (!city) {
      nextErrors.city = lang === 'ur' ? 'شہر منتخب کریں' : 'Please select a city';
    }
    if (address.trim().length < 10) {
      nextErrors.address =
        lang === 'ur'
          ? 'مکمل گھر یا دفتر کا پتہ درج کریں'
          : 'Please enter a complete street address (min 10 characters)';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) {
      showToast(
        lang === 'ur' ? 'براہ کرم فارم کی غلطیاں درست کریں' : 'Please fix the highlighted form fields',
        'error'
      );
      return;
    }

    const orderId = `AB-${Math.floor(10500 + Math.random() * 89000)}`;
    const newOrder: Order = {
      id: orderId,
      createdAt: new Date().toISOString().slice(0, 16).replace('T', ' '),
      customerName: customerName.trim(),
      phone: phone.trim(),
      city,
      address: address.trim(),
      notes: notes.trim() || undefined,
      paymentMethod,
      subtotal,
      shippingFee,
      discount: promoDiscount,
      total,
      status: 'Placed',
      courier: 'ApnaBazaar Express (Demo)',
      trackingCode: `AB-TRK-${Math.floor(100000 + Math.random() * 899999)}`,
      items: detailedItems.map((i) => ({
        productId: i.productId,
        nameEn: i.product.nameEn,
        nameUr: i.product.nameUr,
        sku: i.product.sku,
        price: i.product.price,
        quantity: i.quantity,
        selectedSize: i.selectedSize,
        selectedColor: i.selectedColor,
      })),
      isDemo: true,
    };

    addOrder(newOrder);
    clearCart();
    showToast(
      lang === 'ur' ? `ڈیمو آرڈر ${orderId} درج ہو گیا!` : `Demo Order ${orderId} placed!`,
      'success'
    );
    navigate(`/order-confirmation/${orderId}`);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <Breadcrumb
        items={[
          { label: t('navCart'), to: '/cart' },
          { label: lang === 'ur' ? 'چیک آؤٹ' : 'Checkout' },
        ]}
      />

      {/* Explicit Demo Banner */}
      <div className="mb-6 flex items-center gap-3 rounded-2xl border border-[#F97316]/35 bg-[#F97316]/10 px-4 py-3 text-xs sm:text-sm font-semibold text-[#9A3412]">
        <AlertTriangle className="h-5 w-5 shrink-0 text-[#F97316]" aria-hidden="true" />
        <span>{t('demoNoticeCheckout')}</span>
      </div>

      <form onSubmit={handleSubmit} noValidate className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
        {/* Form Fields */}
        <div className="lg:col-span-7 rounded-3xl border border-black/[0.06] bg-white p-6 sm:p-8 shadow-xs space-y-5">
          <h1 className="font-display text-2xl font-extrabold text-[#18181B]">
            {lang === 'ur' ? 'ڈیلیوری کی تفصیلات (ڈیمو)' : 'Delivery Details (Demo)'}
          </h1>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="checkout-name" className="block text-xs font-semibold text-[#18181B] mb-1.5">
                {lang === 'ur' ? 'مکمل نام *' : 'Full Name *'}
              </label>
              <input
                id="checkout-name"
                type="text"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="e.g., Ayesha Khan"
                className="h-11 w-full rounded-xl border border-black/10 bg-[#FAFAF7] px-3.5 text-sm focus:border-[#0F766E] focus:outline-none"
              />
              {errors.customerName && (
                <p className="mt-1 text-xs text-red-600">{errors.customerName}</p>
              )}
            </div>

            <div>
              <label htmlFor="checkout-phone" className="block text-xs font-semibold text-[#18181B] mb-1.5">
                {lang === 'ur' ? 'موبائل نمبر *' : 'Mobile Number (Pakistan) *'}
              </label>
              <input
                id="checkout-phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="0300-1234567"
                className="h-11 w-full rounded-xl border border-black/10 bg-[#FAFAF7] px-3.5 text-sm font-mono-num focus:border-[#0F766E] focus:outline-none"
              />
              {errors.phone && <p className="mt-1 text-xs text-red-600">{errors.phone}</p>}
            </div>
          </div>

          <div>
            <label htmlFor="checkout-city" className="block text-xs font-semibold text-[#18181B] mb-1.5">
              {lang === 'ur' ? 'شہر *' : 'City *'}
            </label>
            <select
              id="checkout-city"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className="h-11 w-full rounded-xl border border-black/10 bg-[#FAFAF7] px-3.5 text-sm focus:border-[#0F766E] focus:outline-none"
            >
              {PAKISTANI_CITIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
            {errors.city && <p className="mt-1 text-xs text-red-600">{errors.city}</p>}
          </div>

          <div>
            <label htmlFor="checkout-address" className="block text-xs font-semibold text-[#18181B] mb-1.5">
              {lang === 'ur' ? 'مکمل پتہ *' : 'Street Address & Landmark *'}
            </label>
            <textarea
              id="checkout-address"
              rows={3}
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="House #, Street, Sector / Block, Nearest Landmark"
              className="w-full rounded-xl border border-black/10 bg-[#FAFAF7] p-3.5 text-sm focus:border-[#0F766E] focus:outline-none"
            />
            {errors.address && <p className="mt-1 text-xs text-red-600">{errors.address}</p>}
          </div>

          <div>
            <label htmlFor="checkout-notes" className="block text-xs font-semibold text-[#18181B] mb-1.5">
              {lang === 'ur' ? 'اضافی ہدایات (اختیاری)' : 'Delivery Instructions (Optional)'}
            </label>
            <input
              id="checkout-notes"
              type="text"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Call before arriving, office hours, etc."
              className="h-11 w-full rounded-xl border border-black/10 bg-[#FAFAF7] px-3.5 text-sm focus:border-[#0F766E] focus:outline-none"
            />
          </div>

          {/* Payment Method */}
          <div className="pt-2">
            <h2 className="text-sm font-bold text-[#18181B] mb-3">
              {lang === 'ur' ? 'ادائیگی کا طریقہ' : 'Payment Method'}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <label
                className={`flex items-start gap-3 rounded-2xl border p-4 cursor-pointer transition-colors ${
                  paymentMethod === 'COD'
                    ? 'border-[#0F766E] bg-[#0F766E]/6'
                    : 'border-black/10 bg-[#FAFAF7]'
                }`}
              >
                <input
                  type="radio"
                  name="paymentMethod"
                  checked={paymentMethod === 'COD'}
                  onChange={() => setPaymentMethod('COD')}
                  className="mt-0.5 text-[#0F766E] focus:ring-[#0F766E]"
                />
                <div>
                  <p className="text-sm font-bold text-[#18181B]">
                    {lang === 'ur' ? 'کیش آن ڈیلیوری (COD)' : 'Cash on Delivery (COD)'}
                  </p>
                  <p className="text-xs text-[#52525B] mt-0.5">
                    {lang === 'ur' ? 'پارسل وصول کرتے وقت نقد ادائیگی' : 'Pay cash when parcel arrives (Demo)'}
                  </p>
                </div>
              </label>

              <label
                className={`flex items-start gap-3 rounded-2xl border p-4 cursor-pointer transition-colors ${
                  paymentMethod === 'Demo Wallet'
                    ? 'border-[#0F766E] bg-[#0F766E]/6'
                    : 'border-black/10 bg-[#FAFAF7]'
                }`}
              >
                <input
                  type="radio"
                  name="paymentMethod"
                  checked={paymentMethod === 'Demo Wallet'}
                  onChange={() => setPaymentMethod('Demo Wallet')}
                  className="mt-0.5 text-[#0F766E] focus:ring-[#0F766E]"
                />
                <div>
                  <p className="text-sm font-bold text-[#18181B]">EasyPaisa / JazzCash (Demo)</p>
                  <p className="text-xs text-[#52525B] mt-0.5">
                    Simulated mobile wallet checkout
                  </p>
                </div>
              </label>
            </div>
          </div>
        </div>

        {/* Summary */}
        <aside className="lg:col-span-5 rounded-3xl border border-black/[0.06] bg-white p-6 shadow-xs space-y-4">
          <h2 className="font-display text-lg font-bold text-[#18181B]">
            {lang === 'ur' ? 'آرڈر کی اشیاء' : `Items (${detailedItems.length})`}
          </h2>

          <div className="max-h-64 overflow-y-auto divide-y divide-black/[0.06]">
            {detailedItems.map((i) => (
              <div
                key={`${i.productId}-${i.selectedSize}-${i.selectedColor}`}
                className="flex items-center justify-between gap-3 py-2.5 text-sm"
              >
                <div className="min-w-0">
                  <p className="font-semibold text-[#18181B] truncate">
                    {lang === 'ur' ? i.product.nameUr : i.product.nameEn}
                  </p>
                  <p className="text-xs text-[#52525B]">
                    Qty {i.quantity} · {i.selectedSize} · {i.selectedColor}
                  </p>
                </div>
                <span className="shrink-0 font-semibold text-[#18181B] tabular-nums">
                  {formatPKR(i.lineTotal, lang)}
                </span>
              </div>
            ))}
          </div>

          <div className="space-y-2 border-t border-black/[0.06] pt-4 text-sm">
            <div className="flex justify-between text-[#52525B]">
              <span>{lang === 'ur' ? 'ذیلی کل' : 'Subtotal'}</span>
              <span className="tabular-nums">{formatPKR(subtotal, lang)}</span>
            </div>
            <div className="flex justify-between text-[#52525B]">
              <span>{lang === 'ur' ? 'ڈیلیوری' : 'Shipping'}</span>
              <span className="tabular-nums">
                {shippingFee === 0 ? 'Free' : formatPKR(shippingFee, lang)}
              </span>
            </div>
            {promoDiscount > 0 && (
              <div className="flex justify-between text-[#0F766E]">
                <span>Promo Discount</span>
                <span className="tabular-nums">-{formatPKR(promoDiscount, lang)}</span>
              </div>
            )}
            <div className="flex justify-between border-t border-black/[0.06] pt-3 text-base font-extrabold text-[#18181B]">
              <span>{lang === 'ur' ? 'کل قابلِ ادا رقم' : 'Total Due'}</span>
              <span className="text-[#0F766E] tabular-nums">{formatPKR(total, lang)}</span>
            </div>
          </div>

          <button
            type="submit"
            className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#0F766E] px-6 text-sm font-semibold text-white hover:bg-[#115E59] transition-colors"
          >
            <ShieldCheck className="h-4 w-4" />
            <span>{lang === 'ur' ? 'ڈیمو آرڈر مکمل کریں' : 'Place Demo Order'}</span>
          </button>
        </aside>
      </form>
    </div>
  );
}
