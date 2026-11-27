import React, { useState } from 'react';
import { Calculator, CheckCircle2, Share2, Truck, Wallet } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { Breadcrumb } from '../components/common/Breadcrumb';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { useStore } from '../context/StoreContext';
import { useToast } from '../context/ToastContext';
import { RESELLER_BANNER } from '../data/banners';
import { PAKISTANI_CITIES } from '../data/categories';
import { formatPKR } from '../data/translations';

export function ResellerProgramPage() {
  const { lang } = useLanguage();
  const { products } = useStore();
  const { user, loginDemo, updateProfile } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  // Margin Calculator State
  const [selectedProdId, setSelectedProdId] = useState(products[0]?.id || 'p1');
  const selectedProd = products.find((p) => p.id === selectedProdId) || products[0];
  const [marginPerOrder, setMarginPerOrder] = useState(selectedProd?.resellerMargin || 500);
  const [monthlyOrders, setMonthlyOrders] = useState(35);

  const monthlyProfit = marginPerOrder * monthlyOrders;
  const yearlyProfit = monthlyProfit * 12;

  // Signup Form State
  const [fullName, setFullName] = useState(user?.name || '');
  const [storeName, setStoreName] = useState(user?.resellerStoreName || '');
  const [whatsapp, setWhatsapp] = useState(user?.phone || '');
  const [city, setCity] = useState(user?.city || 'Lahore');
  const [payoutMethod, setPayoutMethod] = useState('JazzCash');

  const handleJoin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !storeName.trim() || !whatsapp.trim()) {
      showToast(
        lang === 'ur' ? 'تمام مطلوبہ خانے پُر کریں' : 'Please fill in all reseller fields',
        'error'
      );
      return;
    }

    if (user) {
      updateProfile({
        name: fullName.trim(),
        phone: whatsapp.trim(),
        city,
        role: 'reseller',
        resellerStoreName: storeName.trim(),
        payoutMethod: `${payoutMethod} · ${whatsapp.trim()}`,
      });
    } else {
      loginDemo({
        name: fullName.trim(),
        email: `${storeName.toLowerCase().replace(/[^a-z0-9]/g, '') || 'reseller'}@apnabazaar.pk`,
        phone: whatsapp.trim(),
        city,
        role: 'reseller',
      });
    }

    showToast(
      lang === 'ur'
        ? 'ری سیلر ڈیمو اکاؤنٹ فعال ہو گیا!'
        : 'Demo Reseller account activated!',
      'success'
    );
    navigate('/reseller/dashboard');
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-12">
      <Breadcrumb items={[{ label: lang === 'ur' ? 'ری سیلر پروگرام' : 'Reseller Program' }]} />

      {/* Hero Split */}
      <section className="overflow-hidden rounded-3xl border border-black/[0.06] bg-white shadow-xs">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-6 p-6 sm:p-10 flex flex-col justify-center">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#F97316]">
              {lang === 'ur' ? 'صفر سرمایہ کاری کاروبار' : 'Zero-Investment Business'}
            </p>
            <h1 className="mt-2 font-display text-2xl sm:text-4xl font-extrabold text-[#18181B] leading-tight text-balance">
              {lang === 'ur'
                ? 'اپنا بازار کے ساتھ گھر بیٹھے ری سیلنگ شروع کریں'
                : 'Start Your Online Store Across Pakistan With Zero Stock'}
            </h1>
            <p className="mt-3 text-sm sm:text-base text-[#52525B] leading-relaxed">
              {lang === 'ur'
                ? 'پروڈکٹس منتخب کریں، اپنا منافع شامل کریں اور واٹس ایپ یا انسٹاگرام پر شیئر کریں۔ پارسل پیکنگ اور کیش آن ڈیلیوری ہم سنبھالتے ہیں۔'
                : 'Pick from 40+ quality-checked products, add your own PKR profit margin, and share with buyers on WhatsApp or Instagram. We deliver nationwide on COD.'}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="#reseller-signup"
                className="inline-flex min-h-[44px] items-center rounded-xl bg-[#0F766E] px-6 text-sm font-semibold text-white hover:bg-[#115E59]"
              >
                {lang === 'ur' ? 'ابھی شامل ہوں' : 'Join as Reseller'}
              </a>
              <Link
                to="/reseller/dashboard"
                className="inline-flex min-h-[44px] items-center rounded-xl border border-black/10 bg-[#FAFAF7] px-5 text-sm font-semibold text-[#18181B] hover:border-[#0F766E]"
              >
                {lang === 'ur' ? 'ڈیش بورڈ دیکھیں' : 'Preview Reseller Dashboard'}
              </Link>
            </div>
          </div>
          <div className="lg:col-span-6 min-h-[260px]">
            <img
              src={RESELLER_BANNER.imageUrl}
              alt="Pakistani reseller preparing orders"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section>
        <h2 className="font-display text-xl sm:text-2xl font-bold text-[#18181B] mb-6">
          {lang === 'ur' ? 'یہ کیسے کام کرتا ہے؟' : 'How ApnaBazaar Reselling Works'}
        </h2>
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {[
            {
              step: '01',
              icon: Share2,
              title: lang === 'ur' ? 'پروڈکٹس شیئر کریں' : 'Browse & Share Products',
              desc:
                lang === 'ur'
                  ? 'ہول سیل قیمت میں اپنا منافع شامل کر کے واٹس ایپ گروپس یا انسٹاگرام پر شیئر کریں۔'
                  : 'Select products from our catalog, set your markup in PKR, and share photos directly on WhatsApp or Facebook.',
            },
            {
              step: '02',
              icon: Truck,
              title: lang === 'ur' ? 'ہم ڈیلیور کرتے ہیں' : 'We Pack & Ship COD',
              desc:
                lang === 'ur'
                  ? 'اپنے کسٹمر کا پتہ درج کریں۔ ہم نیوٹرل پیکنگ میں پورے پاکستان میں پارسل پہنچاتے ہیں۔'
                  : 'Enter your customer’s address and your resale price. We dispatch across Pakistan with Cash on Delivery.',
            },
            {
              step: '03',
              icon: Wallet,
              title: lang === 'ur' ? 'ہفتہ وار منافع پائیں' : 'Receive Weekly Payouts',
              desc:
                lang === 'ur'
                  ? 'کسٹمر کی ادائیگی کے بعد آپ کا منافع ہر ہفتے جیز کیش یا ایزی پیسہ میں منتقل کر دیا جاتا ہے۔'
                  : 'Once parcels are delivered, your earned PKR profit margin is transferred weekly via JazzCash, EasyPaisa, or IBFT.',
            },
          ].map((item) => (
            <div
              key={item.step}
              className="rounded-3xl border border-black/[0.06] bg-white p-6 shadow-xs"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#0F766E]/10 text-[#0F766E]">
                  <item.icon className="h-5 w-5" />
                </div>
                <span className="font-mono-num text-sm font-bold text-[#F97316]">{item.step}</span>
              </div>
              <h3 className="text-base font-bold text-[#18181B]">{item.title}</h3>
              <p className="mt-2 text-sm text-[#52525B] leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Interactive Margin Calculator + Signup Form */}
      <section className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
        {/* Margin Calculator */}
        <div className="lg:col-span-6 rounded-3xl border border-black/[0.06] bg-white p-6 sm:p-8 shadow-xs space-y-5">
          <div className="flex items-center gap-2.5">
            <Calculator className="h-5 w-5 text-[#0F766E]" />
            <h2 className="font-display text-xl font-bold text-[#18181B]">
              {lang === 'ur' ? 'منافع کیلکولیٹر (PKR)' : 'Reseller Margin Calculator'}
            </h2>
          </div>

          <div>
            <label htmlFor="calc-prod" className="block text-xs font-semibold text-[#52525B] mb-1.5">
              {lang === 'ur' ? 'پروڈکٹ منتخب کریں' : 'Sample Product'}
            </label>
            <select
              id="calc-prod"
              value={selectedProdId}
              onChange={(e) => {
                const p = products.find((item) => item.id === e.target.value);
                setSelectedProdId(e.target.value);
                if (p) setMarginPerOrder(p.resellerMargin);
              }}
              className="h-11 w-full rounded-xl border border-black/10 bg-[#FAFAF7] px-3 text-sm"
            >
              {products.slice(0, 16).map((p) => (
                <option key={p.id} value={p.id}>
                  {lang === 'ur' ? p.nameUr : p.nameEn} ({formatPKR(p.price, lang)})
                </option>
              ))}
            </select>
          </div>

          <div>
            <div className="flex justify-between text-xs font-semibold mb-1.5">
              <span>{lang === 'ur' ? 'فی آرڈر منافع' : 'Your Profit Margin per Order'}</span>
              <span className="text-[#0F766E] tabular-nums">{formatPKR(marginPerOrder, lang)}</span>
            </div>
            <input
              type="range"
              min={150}
              max={2000}
              step={50}
              value={marginPerOrder}
              aria-label="Profit margin per order"
              onChange={(e) => setMarginPerOrder(Number(e.target.value))}
              className="w-full accent-[#0F766E]"
            />
          </div>

          <div>
            <div className="flex justify-between text-xs font-semibold mb-1.5">
              <span>{lang === 'ur' ? 'ماہانہ آرڈرز' : 'Orders Delivered per Month'}</span>
              <span className="text-[#F97316] tabular-nums">{monthlyOrders} orders</span>
            </div>
            <input
              type="range"
              min={5}
              max={150}
              step={5}
              value={monthlyOrders}
              aria-label="Orders delivered per month"
              onChange={(e) => setMonthlyOrders(Number(e.target.value))}
              className="w-full accent-[#F97316]"
            />
          </div>

          <div className="grid grid-cols-2 gap-4 rounded-2xl bg-[#FAFAF7] p-4 border border-black/[0.06]">
            <div>
              <p className="text-xs text-[#52525B]">
                {lang === 'ur' ? 'ماہانہ متوقع آمدنی' : 'Estimated Monthly Profit'}
              </p>
              <p className="mt-1 text-xl font-extrabold text-[#0F766E] tabular-nums">
                {formatPKR(monthlyProfit, lang)}
              </p>
            </div>
            <div>
              <p className="text-xs text-[#52525B]">
                {lang === 'ur' ? 'سالانہ آمدنی' : 'Projected Annual'}
              </p>
              <p className="mt-1 text-xl font-extrabold text-[#18181B] tabular-nums">
                {formatPKR(yearlyProfit, lang)}
              </p>
            </div>
          </div>

          {selectedProd && (
            <p className="text-xs text-[#52525B] tabular-nums">
              Customer Resale Price: <strong>{formatPKR(selectedProd.price + marginPerOrder, lang)}</strong> (Base {formatPKR(selectedProd.price, lang)} + {formatPKR(marginPerOrder, lang)} margin)
            </p>
          )}
        </div>

        {/* Signup Form */}
        <form
          id="reseller-signup"
          onSubmit={handleJoin}
          className="lg:col-span-6 rounded-3xl border border-black/[0.06] bg-white p-6 sm:p-8 shadow-xs space-y-4"
        >
          <h2 className="font-display text-xl font-bold text-[#18181B]">
            {lang === 'ur' ? 'ری سیلر رجسٹریشن (ڈیمو)' : 'Reseller Signup Form (Demo)'}
          </h2>
          <p className="text-xs text-[#52525B]">
            {lang === 'ur'
              ? 'رجسٹریشن کے بعد آپ فوراً اپنا ڈیمو ری سیلر ڈیش بورڈ دیکھ سکیں گے۔'
              : 'No approval wait in demo mode — submit to unlock your Reseller Dashboard immediately.'}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label htmlFor="res-name" className="block text-xs font-semibold mb-1">
                {lang === 'ur' ? 'پورا نام *' : 'Full Name *'}
              </label>
              <input
                id="res-name"
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Sara Ahmed"
                className="h-11 w-full rounded-xl border border-black/10 bg-[#FAFAF7] px-3.5 text-sm"
              />
            </div>
            <div>
              <label htmlFor="res-store" className="block text-xs font-semibold mb-1">
                {lang === 'ur' ? 'اسٹور / پیج کا نام *' : 'Page / Boutique Name *'}
              </label>
              <input
                id="res-store"
                type="text"
                value={storeName}
                onChange={(e) => setStoreName(e.target.value)}
                placeholder="Sara Closet PK"
                className="h-11 w-full rounded-xl border border-black/10 bg-[#FAFAF7] px-3.5 text-sm"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label htmlFor="res-wa" className="block text-xs font-semibold mb-1">
                {lang === 'ur' ? 'واٹس ایپ نمبر *' : 'WhatsApp Number *'}
              </label>
              <input
                id="res-wa"
                type="tel"
                value={whatsapp}
                onChange={(e) => setWhatsapp(e.target.value)}
                placeholder="0300-1234567"
                className="h-11 w-full rounded-xl border border-black/10 bg-[#FAFAF7] px-3.5 text-sm font-mono-num"
              />
            </div>
            <div>
              <label htmlFor="res-city" className="block text-xs font-semibold mb-1">
                {lang === 'ur' ? 'شہر' : 'City'}
              </label>
              <select
                id="res-city"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="h-11 w-full rounded-xl border border-black/10 bg-[#FAFAF7] px-3 text-sm"
              >
                {PAKISTANI_CITIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="res-payout" className="block text-xs font-semibold mb-1">
              {lang === 'ur' ? 'منافع وصولی کا طریقہ' : 'Preferred Payout Method'}
            </label>
            <select
              id="res-payout"
              value={payoutMethod}
              onChange={(e) => setPayoutMethod(e.target.value)}
              className="h-11 w-full rounded-xl border border-black/10 bg-[#FAFAF7] px-3 text-sm"
            >
              <option value="JazzCash">JazzCash</option>
              <option value="EasyPaisa">EasyPaisa</option>
              <option value="Bank IBFT">Pakistani Bank IBFT</option>
            </select>
          </div>

          <button
            type="submit"
            className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-[#F97316] text-sm font-semibold text-white hover:bg-[#EA580C] transition-colors"
          >
            <CheckCircle2 className="h-4 w-4" />
            <span>{lang === 'ur' ? 'ری سیلر اکاؤنٹ بنائیں' : 'Activate Demo Reseller Account'}</span>
          </button>
        </form>
      </section>
    </div>
  );
}
