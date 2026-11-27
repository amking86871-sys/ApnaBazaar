import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock,
  RefreshCw,
  ShieldCheck,
  TrendingUp,
  Truck,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { LabeledImage } from '../components/common/LabeledImage';
import { ProductCard } from '../components/common/ProductCard';
import { useLanguage } from '../context/LanguageContext';
import { useStore } from '../context/StoreContext';
import { useToast } from '../context/ToastContext';
import { FAQS, HERO_SLIDES, RESELLER_BANNER } from '../data/banners';
import { CATEGORIES } from '../data/categories';

export function HomePage() {
  const { lang, dir, t } = useLanguage();
  const { products } = useStore();
  const { showToast } = useToast();

  // Hero Slider State
  const [activeSlide, setActiveSlide] = useState(0);
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => clearInterval(timer);
  }, []);

  // Flash Deal Countdown (ticks every second from 08h 42m 19s)
  const [secondsLeft, setSecondsLeft] = useState(8 * 3600 + 42 * 60 + 19);
  useEffect(() => {
    const timer = setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 8 * 3600));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const hours = String(Math.floor(secondsLeft / 3600)).padStart(2, '0');
  const mins = String(Math.floor((secondsLeft % 3600) / 60)).padStart(2, '0');
  const secs = String(secondsLeft % 60).padStart(2, '0');

  // FAQ State
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  // Newsletter State
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim() || !newsletterEmail.includes('@')) {
      showToast(
        lang === 'ur' ? 'براہ کرم درست ای میل درج کریں' : 'Please enter a valid email address',
        'error'
      );
      return;
    }
    showToast(
      lang === 'ur'
        ? 'سبسکرائب کرنے کا شکریہ! (ڈیمو تصدیق)'
        : 'Subscribed to ApnaBazaar updates (Demo)',
      'success'
    );
    setNewsletterEmail('');
  };

  const flashProducts = products.filter((p) => p.isFlashDeal).slice(0, 4);
  const trendingProducts = products.filter((p) => p.isTrending).slice(0, 8);
  const newArrivals = products.filter((p) => p.isNewArrival).slice(0, 4);

  const slide = HERO_SLIDES[activeSlide];

  return (
    <div className="space-y-12 sm:space-y-16 pb-16">
      {/* 1. Hero Slider */}
      <section aria-label="Featured promotions" className="mx-auto max-w-7xl px-4 pt-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-white border border-black/[0.06] shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            {/* Editorial Copy */}
            <div className="order-2 lg:order-1 lg:col-span-5 flex flex-col justify-center p-6 sm:p-10 lg:p-12">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#0F766E]">
                {lang === 'ur' ? slide.kickerUr : slide.kickerEn}
              </p>
              <h1 className="mt-3 font-display text-2xl sm:text-4xl font-extrabold tracking-tight text-[#18181B] leading-tight text-balance">
                {lang === 'ur' ? slide.titleUr : slide.titleEn}
              </h1>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#52525B]">
                {lang === 'ur' ? slide.subtitleUr : slide.subtitleEn}
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Link
                  to={slide.ctaLink}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#0F766E] px-6 py-2.5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-[#115E59] whitespace-nowrap"
                >
                  <span>{lang === 'ur' ? slide.ctaUr : slide.ctaEn}</span>
                  <ArrowRight
                    className={`h-4 w-4 ${dir === 'rtl' ? 'rotate-180' : ''}`}
                    aria-hidden="true"
                  />
                </Link>
                <Link
                  to="/reseller"
                  className="inline-flex min-h-[44px] items-center rounded-xl border border-black/10 bg-[#FAFAF7] px-5 py-2.5 text-sm font-semibold text-[#18181B] hover:border-[#F97316] hover:text-[#F97316] transition-colors whitespace-nowrap"
                >
                  {t('navResell')}
                </Link>
              </div>
            </div>

            {/* Hero Image */}
            <div className="order-1 lg:order-2 lg:col-span-7 relative aspect-[16/9] lg:aspect-auto lg:min-h-[420px] bg-[#ECEAE2]">
              <img
                src={slide.imageUrl}
                alt={lang === 'ur' ? slide.titleUr : slide.titleEn}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
              <span className="absolute bottom-3 end-3 rounded-lg bg-black/65 px-2.5 py-1 text-[10px] font-mono-num text-white/90 backdrop-blur-xs">
                {slide.slotCode} · {slide.replacePath}
              </span>
            </div>
          </div>

          {/* Slider Controls */}
          <div className="flex items-center justify-between border-t border-black/[0.06] bg-white px-6 py-3">
            <div className="flex items-center gap-2" role="tablist" aria-label="Hero slides">
              {HERO_SLIDES.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  role="tab"
                  aria-selected={idx === activeSlide}
                  aria-label={`Slide ${idx + 1}`}
                  onClick={() => setActiveSlide(idx)}
                  className={`h-2.5 rounded-full transition-all ${
                    idx === activeSlide ? 'w-7 bg-[#0F766E]' : 'w-2.5 bg-zinc-300 hover:bg-zinc-400'
                  }`}
                />
              ))}
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  setActiveSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)
                }
                aria-label={t('heroPrev')}
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-black/10 text-[#18181B] hover:bg-[#FAFAF7]"
              >
                <ChevronLeft className={`h-4 w-4 ${dir === 'rtl' ? 'rotate-180' : ''}`} />
              </button>
              <button
                type="button"
                onClick={() => setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length)}
                aria-label={t('heroNext')}
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-black/10 text-[#18181B] hover:bg-[#FAFAF7]"
              >
                <ChevronRight className={`h-4 w-4 ${dir === 'rtl' ? 'rotate-180' : ''}`} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Trust Badges */}
      <section aria-label="Marketplace guarantees" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: Truck, title: t('trustCodTitle'), desc: t('trustCodDesc') },
            { icon: RefreshCw, title: t('trustReturnTitle'), desc: t('trustReturnDesc') },
            { icon: ShieldCheck, title: t('trustVerifiedTitle'), desc: t('trustVerifiedDesc') },
            { icon: TrendingUp, title: t('trustResellTitle'), desc: t('trustResellDesc') },
          ].map((badge, idx) => (
            <div
              key={idx}
              className="flex items-start gap-3.5 rounded-2xl border border-black/[0.06] bg-white p-4 shadow-xs"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#0F766E]/10 text-[#0F766E]">
                <badge.icon className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h2 className="text-sm font-bold text-[#18181B]">{badge.title}</h2>
                <p className="mt-0.5 text-xs text-[#52525B] leading-relaxed">{badge.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Categories */}
      <section aria-labelledby="categories-heading" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between gap-4 mb-6">
          <div>
            <h2 id="categories-heading" className="font-display text-xl sm:text-2xl font-bold text-[#18181B]">
              {t('categoriesTitle')}
            </h2>
            <p className="mt-1 text-sm text-[#52525B]">{t('categoriesSubtitle')}</p>
          </div>
          <Link
            to="/shop"
            className="text-sm font-semibold text-[#0F766E] hover:underline whitespace-nowrap shrink-0"
          >
            {t('viewAll')}
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {CATEGORIES.map((cat) => {
            const count = products.filter((p) => p.category === cat.slug).length;
            return (
              <Link
                key={cat.slug}
                to={`/category/${cat.slug}`}
                className="group overflow-hidden rounded-2xl border border-black/[0.06] bg-white shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
              >
                <div className="aspect-[4/3] w-full overflow-hidden">
                  <LabeledImage
                    imageUrl={cat.imageUrl}
                    placeholder={cat.placeholder}
                    category={cat.slug}
                    alt={lang === 'ur' ? cat.nameUr : cat.nameEn}
                    compact
                    className="h-full w-full"
                  />
                </div>
                <div className="p-3.5">
                  <h3 className="text-sm font-bold text-[#18181B] group-hover:text-[#0F766E] transition-colors truncate">
                    {lang === 'ur' ? cat.nameUr : cat.nameEn}
                  </h3>
                  <p className="mt-0.5 text-xs text-[#52525B] tabular-nums">
                    {count} {lang === 'ur' ? 'مصنوعات' : 'products'}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 4. Flash Deals with Countdown */}
      <section aria-labelledby="flash-deals-heading" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-[#F97316]/25 bg-white p-5 sm:p-8 shadow-xs">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div>
              <h2 id="flash-deals-heading" className="font-display text-xl sm:text-2xl font-bold text-[#18181B]">
                {t('flashDealsTitle')}
              </h2>
              <p className="mt-1 text-sm text-[#52525B]">{t('flashDealsSubtitle')}</p>
            </div>

            <div className="flex items-center gap-3 self-start sm:self-auto">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-[#F97316]">
                <Clock className="h-4 w-4" aria-hidden="true" />
                <span>{lang === 'ur' ? 'ختم ہونے میں:' : 'Ends in'}</span>
              </div>
              <div className="flex items-center gap-1 font-mono-num text-sm font-bold text-white" aria-live="off">
                <span className="rounded-lg bg-[#18181B] px-2.5 py-1.5">{hours}</span>
                <span className="text-[#18181B]">:</span>
                <span className="rounded-lg bg-[#18181B] px-2.5 py-1.5">{mins}</span>
                <span className="text-[#18181B]">:</span>
                <span className="rounded-lg bg-[#F97316] px-2.5 py-1.5">{secs}</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {flashProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* 5. Trending Products */}
      <section aria-labelledby="trending-heading" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between gap-4 mb-6">
          <div>
            <h2 id="trending-heading" className="font-display text-xl sm:text-2xl font-bold text-[#18181B]">
              {t('trendingTitle')}
            </h2>
            <p className="mt-1 text-sm text-[#52525B]">{t('trendingSubtitle')}</p>
          </div>
          <Link
            to="/shop?sort=rating"
            className="text-sm font-semibold text-[#0F766E] hover:underline whitespace-nowrap shrink-0"
          >
            {t('viewAll')}
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {trendingProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* 6. Reseller Program Banner */}
      <section aria-label="Reseller Program" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-3xl bg-[#0F766E] text-white shadow-md">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-center p-6 sm:p-10 lg:p-12">
              <p className="text-xs font-semibold uppercase tracking-wider text-teal-100">
                {t('resellerBannerKicker')}
              </p>
              <h2 className="mt-2 font-display text-2xl sm:text-3xl font-extrabold leading-tight text-balance">
                {t('resellerBannerTitle')}
              </h2>
              <p className="mt-3 text-sm sm:text-base text-teal-50/90 leading-relaxed max-w-xl">
                {t('resellerBannerDesc')}
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  to="/reseller"
                  className="inline-flex min-h-[44px] items-center justify-center rounded-xl bg-[#F97316] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#EA580C] transition-colors whitespace-nowrap"
                >
                  {t('resellerBannerCta')}
                </Link>
                <Link
                  to="/reseller/dashboard"
                  className="inline-flex min-h-[44px] items-center justify-center rounded-xl border border-white/30 bg-white/10 px-5 py-2.5 text-sm font-semibold text-white hover:bg-white/20 transition-colors whitespace-nowrap"
                >
                  {t('resellerDashboardCta')}
                </Link>
              </div>
            </div>
            <div className="lg:col-span-5 relative min-h-[240px]">
              <img
                src={RESELLER_BANNER.imageUrl}
                alt="ApnaBazaar reseller preparing parcels"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
              <span className="absolute bottom-3 end-3 rounded-lg bg-black/65 px-2.5 py-1 text-[10px] font-mono-num text-white/90">
                {RESELLER_BANNER.slotCode} · {RESELLER_BANNER.replacePath}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 7. New Arrivals */}
      <section aria-labelledby="new-arrivals-heading" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between gap-4 mb-6">
          <div>
            <h2 id="new-arrivals-heading" className="font-display text-xl sm:text-2xl font-bold text-[#18181B]">
              {t('newArrivalsTitle')}
            </h2>
            <p className="mt-1 text-sm text-[#52525B]">{t('newArrivalsSubtitle')}</p>
          </div>
          <Link
            to="/shop"
            className="text-sm font-semibold text-[#0F766E] hover:underline whitespace-nowrap shrink-0"
          >
            {t('viewAll')}
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {newArrivals.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* 8. FAQ & Newsletter Split */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
          {/* FAQ Accordion */}
          <div className="lg:col-span-7 rounded-3xl border border-black/[0.06] bg-white p-6 sm:p-8 shadow-xs">
            <h2 className="font-display text-xl sm:text-2xl font-bold text-[#18181B] mb-5">
              {t('faqTitle')}
            </h2>
            <div className="divide-y divide-black/[0.06]">
              {FAQS.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={idx} className="py-3.5 first:pt-0 last:pb-0">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="flex w-full items-center justify-between gap-4 text-start text-sm font-semibold text-[#18181B] hover:text-[#0F766E] py-1"
                    >
                      <span>{lang === 'ur' ? faq.qUr : faq.qEn}</span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-[#52525B] transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-[#0F766E]' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <p className="mt-2 text-sm leading-relaxed text-[#52525B]">
                        {lang === 'ur' ? faq.aUr : faq.aEn}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Newsletter */}
          <div className="lg:col-span-5 rounded-3xl border border-black/[0.06] bg-white p-6 sm:p-8 shadow-xs">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#F97316]">
              {lang === 'ur' ? 'نیوز لیٹر' : 'Newsletter'}
            </p>
            <h2 className="mt-2 font-display text-xl sm:text-2xl font-bold text-[#18181B] text-balance">
              {t('newsletterTitle')}
            </h2>
            <p className="mt-2 text-sm text-[#52525B] leading-relaxed">{t('newsletterDesc')}</p>
            <form onSubmit={handleNewsletterSubmit} className="mt-5 space-y-3">
              <label htmlFor="newsletter-email" className="sr-only">
                {t('newsletterPlaceholder')}
              </label>
              <input
                id="newsletter-email"
                type="email"
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                placeholder={t('newsletterPlaceholder')}
                className="h-11 w-full rounded-xl border border-black/10 bg-[#FAFAF7] px-4 text-sm text-[#18181B] focus:border-[#0F766E] focus:outline-none focus:ring-2 focus:ring-[#0F766E]/15"
              />
              <button
                type="submit"
                className="inline-flex h-11 w-full items-center justify-center rounded-xl bg-[#0F766E] px-5 text-sm font-semibold text-white hover:bg-[#115E59] transition-colors"
              >
                {t('newsletterBtn')}
              </button>
            </form>
            <p className="mt-3 text-xs text-[#71717A]">{t('freeShippingNote')}</p>
          </div>
        </div>
      </section>
    </div>
  );
}
