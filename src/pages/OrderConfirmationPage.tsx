import { CheckCircle2, MapPin, PackageCheck } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { EmptyState } from '../components/common/EmptyState';
import { useLanguage } from '../context/LanguageContext';
import { useStore } from '../context/StoreContext';
import { formatPKR } from '../data/translations';

export function OrderConfirmationPage() {
  const { orderId } = useParams<{ orderId: string }>();
  const { lang, t } = useLanguage();
  const { getOrderById } = useStore();

  const order = orderId ? getOrderById(orderId) : undefined;

  if (!order) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
        <EmptyState
          icon={<PackageCheck className="h-6 w-6" />}
          title={lang === 'ur' ? 'آرڈر نہیں ملا' : 'Order record not found'}
          description={
            lang === 'ur'
              ? 'اپنا آرڈر آئی ڈی ٹریک آرڈر صفحہ پر چیک کریں۔'
              : 'Use our order tracking page to look up sample or recent demo orders.'
          }
          actionLabel={t('navTrack')}
          actionTo="/track-order"
        />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="rounded-3xl border border-black/[0.06] bg-white p-6 sm:p-10 shadow-xs">
        <div className="flex flex-col items-center text-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#0F766E]/10 text-[#0F766E]">
            <CheckCircle2 className="h-9 w-9" />
          </div>
          <p className="mt-4 text-xs font-bold uppercase tracking-wider text-[#F97316]">
            {lang === 'ur'
              ? 'ڈیمو آرڈر کی تصدیق — کوئی حقیقی ترسیل نہیں'
              : 'Demo Order Confirmation — Sample Transaction Only'}
          </p>
          <h1 className="mt-2 font-display text-2xl sm:text-3xl font-extrabold text-[#18181B]">
            {lang === 'ur' ? 'آپ کا ڈیمو آرڈر موصول ہو گیا!' : 'Thank You! Order Received'}
          </h1>
          <p className="mt-2 text-sm text-[#52525B]">
            Order ID: <span className="font-mono-num font-bold text-[#18181B]">{order.id}</span> ·{' '}
            Tracking: <span className="font-mono-num">{order.trackingCode}</span>
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 rounded-2xl bg-[#FAFAF7] p-5 text-sm">
          <div>
            <p className="text-xs font-semibold uppercase text-[#52525B]">
              {lang === 'ur' ? 'وصول کنندہ' : 'Customer & Address'}
            </p>
            <p className="mt-1 font-bold text-[#18181B]">{order.customerName}</p>
            <p className="text-xs text-[#52525B] font-mono-num">{order.phone}</p>
            <p className="mt-1 text-xs text-[#52525B] flex items-start gap-1">
              <MapPin className="h-3.5 w-3.5 mt-0.5 shrink-0 text-[#0F766E]" />
              <span>
                {order.address}, {order.city}
              </span>
            </p>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase text-[#52525B]">
              {lang === 'ur' ? 'ادائیگی و اسٹیٹس' : 'Payment & Courier'}
            </p>
            <p className="mt-1 font-bold text-[#18181B]">{order.paymentMethod}</p>
            <p className="text-xs text-[#52525B]">{order.courier}</p>
            <p className="mt-2 text-base font-extrabold text-[#0F766E] tabular-nums">
              {formatPKR(order.total, lang)}
            </p>
          </div>
        </div>

        <div className="mt-6 border-t border-black/[0.06] pt-5">
          <h2 className="text-sm font-bold text-[#18181B] mb-3">
            {lang === 'ur' ? 'آرڈر کی تفصیل' : 'Order Items'}
          </h2>
          <div className="space-y-2.5">
            {order.items.map((item, idx) => (
              <div key={idx} className="flex justify-between text-sm">
                <span className="text-[#18181B]">
                  {lang === 'ur' ? item.nameUr : item.nameEn}{' '}
                  <span className="text-xs text-[#52525B]">× {item.quantity}</span>
                </span>
                <span className="font-semibold tabular-nums">
                  {formatPKR(item.price * item.quantity, lang)}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            to={`/track-order/${order.id}`}
            className="inline-flex min-h-[44px] items-center justify-center rounded-xl bg-[#0F766E] px-6 text-sm font-semibold text-white hover:bg-[#115E59]"
          >
            {lang === 'ur' ? 'آرڈر ٹریک کریں' : 'Track This Order'}
          </Link>
          <Link
            to="/shop"
            className="inline-flex min-h-[44px] items-center justify-center rounded-xl border border-black/10 bg-[#FAFAF7] px-6 text-sm font-semibold text-[#18181B] hover:border-[#0F766E]"
          >
            {t('backToShop')}
          </Link>
        </div>
      </div>
    </div>
  );
}
