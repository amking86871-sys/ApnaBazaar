import React, { useEffect, useState } from 'react';
import { Check, Package, Search, Truck } from 'lucide-react';
import { useNavigate, useParams } from 'react-router-dom';
import { Breadcrumb } from '../components/common/Breadcrumb';
import { EmptyState } from '../components/common/EmptyState';
import { useLanguage } from '../context/LanguageContext';
import { useStore } from '../context/StoreContext';
import { formatPKR } from '../data/translations';
import { OrderStatus } from '../types';

const STEPS: { key: OrderStatus; labelEn: string; labelUr: string }[] = [
  { key: 'Placed', labelEn: 'Order Placed', labelUr: 'آرڈر موصول' },
  { key: 'Packed', labelEn: 'Packed at Hub', labelUr: 'پارسل پیک' },
  { key: 'Shipped', labelEn: 'Out for Delivery', labelUr: 'راستے میں' },
  { key: 'Delivered', labelEn: 'Delivered', labelUr: 'پہنچا دیا گیا' },
];

export function OrderTrackingPage() {
  const { orderId } = useParams<{ orderId: string }>();
  const { lang, t } = useLanguage();
  const { orders, getOrderById } = useStore();
  const navigate = useNavigate();

  const [inputId, setInputId] = useState(orderId || 'AB-10482');

  useEffect(() => {
    if (orderId) setInputId(orderId);
  }, [orderId]);

  const activeId = orderId || inputId;
  const order = activeId ? getOrderById(activeId) : undefined;

  const handleLookup = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputId.trim()) {
      navigate(`/track-order/${encodeURIComponent(inputId.trim())}`);
    }
  };

  const currentStepIndex = order
    ? STEPS.findIndex((s) => s.key === order.status)
    : -1;

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
      <Breadcrumb items={[{ label: t('navTrack') }]} />

      <div className="rounded-3xl border border-black/[0.06] bg-white p-6 sm:p-8 shadow-xs mb-8">
        <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-[#18181B]">
          {lang === 'ur' ? 'اپنا آرڈر ٹریک کریں' : 'Track Your Order'}
        </h1>
        <p className="mt-1 text-sm text-[#52525B]">
          {lang === 'ur'
            ? 'نمونہ یا اپنا ڈیمو آرڈر آئی ڈی درج کریں۔'
            : 'Enter your ApnaBazaar Order ID or pick a sample order below.'}
        </p>

        <form onSubmit={handleLookup} className="mt-5 flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search
              className="pointer-events-none absolute start-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#71717A]"
              aria-hidden="true"
            />
            <input
              type="text"
              value={inputId}
              onChange={(e) => setInputId(e.target.value)}
              placeholder="e.g. AB-10482"
              aria-label="Order ID"
              className="h-11 w-full rounded-xl border border-black/10 bg-[#FAFAF7] ps-10 pe-4 text-sm font-mono-num focus:border-[#0F766E] focus:outline-none"
            />
          </div>
          <button
            type="submit"
            className="h-11 rounded-xl bg-[#0F766E] px-6 text-sm font-semibold text-white hover:bg-[#115E59] whitespace-nowrap"
          >
            {lang === 'ur' ? 'تلاش کریں' : 'Track Order'}
          </button>
        </form>

        <div className="mt-4 flex flex-wrap items-center gap-2 text-xs">
          <span className="text-[#52525B]">
            {lang === 'ur' ? 'نمونہ آرڈرز:' : 'Sample orders:'}
          </span>
          {orders.slice(0, 4).map((o) => (
            <button
              key={o.id}
              type="button"
              onClick={() => {
                setInputId(o.id);
                navigate(`/track-order/${o.id}`);
              }}
              className="rounded-lg border border-black/10 bg-[#FAFAF7] px-2.5 py-1 font-mono-num font-semibold text-[#0F766E] hover:border-[#0F766E]"
            >
              {o.id} ({o.status})
            </button>
          ))}
        </div>
      </div>

      {!order ? (
        <EmptyState
          icon={<Package className="h-6 w-6" />}
          title={lang === 'ur' ? 'آرڈر نہیں ملا' : 'Order ID not found'}
          description={
            lang === 'ur'
              ? 'براہ کرم درست آرڈر آئی ڈی درج کریں جیسے AB-10482۔'
              : 'Double-check your Order ID or click one of the sample order buttons above.'
          }
        />
      ) : (
        <div className="rounded-3xl border border-black/[0.06] bg-white p-6 sm:p-8 shadow-xs space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-black/[0.06] pb-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#F97316]">
                Demo Tracking Record
              </p>
              <h2 className="mt-1 font-display text-xl font-bold text-[#18181B] font-mono-num">
                {order.id}
              </h2>
              <p className="text-xs text-[#52525B]">
                {order.courier} · Tracking: <span className="font-mono-num">{order.trackingCode}</span>
              </p>
            </div>
            <div className="text-end">
              <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#0F766E]/10 px-3 py-1.5 text-xs font-bold text-[#0F766E]">
                <Truck className="h-3.5 w-3.5" />
                <span>{order.status}</span>
              </span>
              <p className="mt-1.5 text-sm font-bold text-[#18181B] tabular-nums">
                {formatPKR(order.total, lang)} ({order.paymentMethod})
              </p>
            </div>
          </div>

          {order.status === 'Cancelled' ? (
            <div className="rounded-2xl bg-red-50 p-4 text-sm font-semibold text-red-700">
              This demo order was marked Cancelled.
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {STEPS.map((step, idx) => {
                const done = idx <= currentStepIndex;
                return (
                  <div
                    key={step.key}
                    className={`rounded-2xl border p-4 transition-colors ${
                      done
                        ? 'border-[#0F766E] bg-[#0F766E]/6'
                        : 'border-black/[0.06] bg-[#FAFAF7] opacity-60'
                    }`}
                  >
                    <div
                      className={`mb-2 flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold ${
                        done ? 'bg-[#0F766E] text-white' : 'bg-zinc-200 text-zinc-600'
                      }`}
                    >
                      {done ? <Check className="h-4 w-4" /> : idx + 1}
                    </div>
                    <p className="text-xs font-bold text-[#18181B]">
                      {lang === 'ur' ? step.labelUr : step.labelEn}
                    </p>
                  </div>
                );
              })}
            </div>
          )}

          <div className="rounded-2xl bg-[#FAFAF7] p-4 text-sm">
            <p className="font-bold text-[#18181B]">
              {order.customerName} · {order.city}
            </p>
            <p className="text-xs text-[#52525B] mt-0.5">{order.address}</p>
          </div>
        </div>
      )}
    </div>
  );
}
