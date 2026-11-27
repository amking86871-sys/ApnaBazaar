import React, { useState } from 'react';
import { BookOpen, Mail, MapPin, Phone, ShieldAlert, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Breadcrumb } from '../components/common/Breadcrumb';
import { LabeledImage } from '../components/common/LabeledImage';
import { useLanguage } from '../context/LanguageContext';
import { useToast } from '../context/ToastContext';
import { BLOG_POSTS } from '../data/banners';
import { BlogPost } from '../types';

export function AboutPage() {
  const { lang } = useLanguage();

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8 space-y-8">
      <Breadcrumb items={[{ label: lang === 'ur' ? 'ہمارے بارے میں' : 'About ApnaBazaar' }]} />

      <div className="rounded-3xl border border-black/[0.06] bg-white p-6 sm:p-10 shadow-xs space-y-5">
        <p className="text-xs font-semibold uppercase tracking-wider text-[#0F766E]">
          {lang === 'ur' ? 'ہماری کہانی' : 'Built for Pakistan'}
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#18181B]">
          {lang === 'ur'
            ? 'اپنا بازار — معیاری خریداری اور گھر بیٹھے روزگار'
            : 'Connecting Pakistani Makers, Shoppers, and Home Resellers'}
        </h1>
        <p className="text-base leading-relaxed text-[#52525B]">
          {lang === 'ur'
            ? 'اپنا بازار کا مقصد لاہور، کراچی، فیصل آباد، ملتان اور سیالکوٹ کے معیاری کاروباروں کو براہ راست خریداروں اور ری سیلرز سے جوڑنا ہے۔'
            : 'ApnaBazaar was designed around two everyday realities in Pakistan: shoppers deserve verified quality on Cash on Delivery, and aspiring entrepreneurs deserve an honest way to earn from home without risking capital on unsold inventory.'}
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
          <div className="aspect-[16/9] overflow-hidden rounded-2xl border border-black/[0.06]">
            <img
              src="/src/assets/images/hero_pakistani_fashion_editorial_1795761830818.jpg"
              alt="Pakistani fashion and handcrafted footwear collection"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="aspect-[16/9] overflow-hidden rounded-2xl border border-black/[0.06]">
            <img
              src="/src/assets/images/reseller_network_showcase_1795761833111.jpg"
              alt="ApnaBazaar reseller entrepreneur preparing orders"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
          {[
            { num: '40+', label: lang === 'ur' ? 'منتخب مصنوعات' : 'Curated Products Across 8 Categories' },
            { num: '120+', label: lang === 'ur' ? 'پاکستانی شہر' : 'Cities Served via COD' },
            { num: 'PKR 0', label: lang === 'ur' ? 'ری سیلر فیس' : 'Upfront Investment to Start Reselling' },
          ].map((stat) => (
            <div key={stat.label} className="rounded-2xl bg-[#FAFAF7] p-5 border border-black/[0.06]">
              <p className="font-display text-2xl font-extrabold text-[#0F766E] tabular-nums">
                {stat.num}
              </p>
              <p className="mt-1 text-xs font-medium text-[#52525B]">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function ContactPage() {
  const { lang } = useLanguage();
  const { showToast } = useToast();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      showToast('Please fill in all fields', 'error');
      return;
    }
    showToast(
      lang === 'ur' ? 'آپ کا پیغام موصول ہو گیا (ڈیمو)' : 'Message sent to ApnaBazaar support (Demo)',
      'success'
    );
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8 space-y-8">
      <Breadcrumb items={[{ label: lang === 'ur' ? 'رابطہ' : 'Contact Us' }]} />

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="lg:col-span-5 rounded-3xl border border-black/[0.06] bg-white p-6 sm:p-8 shadow-xs space-y-5">
          <h1 className="font-display text-2xl font-extrabold text-[#18181B]">
            {lang === 'ur' ? 'ہم سے رابطہ کریں' : 'Contact Support'}
          </h1>
          <p className="text-sm text-[#52525B] leading-relaxed">
            Questions about COD delivery, reseller payouts, or supplier onboarding? Reach our Lahore team Monday to Saturday, 9 AM – 7 PM PKT.
          </p>
          <div className="space-y-3 text-sm text-[#18181B]">
            <p className="flex items-center gap-2.5">
              <MapPin className="h-4 w-4 text-[#0F766E]" />
              <span>Office 14, Main Boulevard Gulberg III, Lahore</span>
            </p>
            <p className="flex items-center gap-2.5">
              <Phone className="h-4 w-4 text-[#0F766E]" />
              <span className="font-mono-num">+92 300 000 1122 (Demo)</span>
            </p>
            <p className="flex items-center gap-2.5">
              <Mail className="h-4 w-4 text-[#0F766E]" />
              <span>support@apnabazaar.pk</span>
            </p>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="lg:col-span-7 rounded-3xl border border-black/[0.06] bg-white p-6 sm:p-8 shadow-xs space-y-4"
        >
          <h2 className="font-display text-xl font-bold text-[#18181B]">
            {lang === 'ur' ? 'پیغام بھیجیں' : 'Send a Message (Demo)'}
          </h2>
          <div>
            <label htmlFor="c-name" className="block text-xs font-semibold mb-1">
              Name
            </label>
            <input
              id="c-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="h-11 w-full rounded-xl border border-black/10 bg-[#FAFAF7] px-3.5 text-sm"
            />
          </div>
          <div>
            <label htmlFor="c-email" className="block text-xs font-semibold mb-1">
              Email
            </label>
            <input
              id="c-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="h-11 w-full rounded-xl border border-black/10 bg-[#FAFAF7] px-3.5 text-sm"
            />
          </div>
          <div>
            <label htmlFor="c-msg" className="block text-xs font-semibold mb-1">
              Message
            </label>
            <textarea
              id="c-msg"
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="w-full rounded-xl border border-black/10 bg-[#FAFAF7] p-3.5 text-sm"
            />
          </div>
          <button
            type="submit"
            className="h-11 rounded-xl bg-[#0F766E] px-6 text-sm font-semibold text-white hover:bg-[#115E59]"
          >
            Send Message
          </button>
        </form>
      </div>
    </div>
  );
}

export function BlogPage() {
  const { lang } = useLanguage();
  const [activePost, setActivePost] = useState<BlogPost | null>(null);

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8 space-y-8">
      <Breadcrumb items={[{ label: lang === 'ur' ? 'بلاگ' : 'Blog' }]} />

      <div>
        <h1 className="font-display text-3xl font-extrabold text-[#18181B]">
          {lang === 'ur' ? 'اپنا بازار جرنل' : 'ApnaBazaar Journal'}
        </h1>
        <p className="mt-1 text-sm text-[#52525B]">
          Stories on Pakistani textile craft, smart COD shopping, and growing a home reselling business.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {BLOG_POSTS.map((post) => (
          <article
            key={post.id}
            className="overflow-hidden rounded-3xl border border-black/[0.06] bg-white shadow-xs flex flex-col"
          >
            <div className="aspect-[16/9]">
              <LabeledImage
                imageUrl={post.imageUrl}
                placeholder={post.placeholder}
                alt={lang === 'ur' ? post.titleUr : post.titleEn}
                className="h-full w-full"
              />
            </div>
            <div className="p-6 flex-1 flex flex-col">
              <div className="flex items-center gap-2 text-xs text-[#52525B]">
                <span className="font-semibold text-[#0F766E]">
                  {lang === 'ur' ? post.categoryUr : post.categoryEn}
                </span>
                <span aria-hidden="true">·</span>
                <span>{post.date}</span>
                <span aria-hidden="true">·</span>
                <span>{post.readTime}</span>
              </div>
              <h2 className="mt-2 font-display text-lg font-bold text-[#18181B] leading-snug">
                {lang === 'ur' ? post.titleUr : post.titleEn}
              </h2>
              <p className="mt-2 text-sm text-[#52525B] leading-relaxed">
                {lang === 'ur' ? post.excerptUr : post.excerptEn}
              </p>
              <button
                type="button"
                onClick={() => setActivePost(post)}
                className="mt-4 inline-flex items-center gap-1.5 self-start text-xs font-bold text-[#0F766E] hover:underline"
              >
                <BookOpen className="h-3.5 w-3.5" />
                <span>{lang === 'ur' ? 'مکمل مضمون پڑھیں' : 'Read Article'}</span>
              </button>
            </div>
          </article>
        ))}
      </div>

      {activePost && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs">
          <div className="w-full max-w-2xl rounded-3xl bg-white p-6 sm:p-8 shadow-2xl max-h-[85vh] overflow-y-auto space-y-4">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold text-[#0F766E]">
                  {lang === 'ur' ? activePost.categoryUr : activePost.categoryEn} · {activePost.date}
                </p>
                <h2 className="mt-1 font-display text-xl sm:text-2xl font-bold text-[#18181B]">
                  {lang === 'ur' ? activePost.titleUr : activePost.titleEn}
                </h2>
                <p className="text-xs text-[#52525B] mt-1">By {activePost.author}</p>
              </div>
              <button
                type="button"
                onClick={() => setActivePost(null)}
                aria-label="Close article"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl hover:bg-zinc-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="space-y-3 text-sm leading-relaxed text-[#3F3F46] pt-2 border-t border-black/[0.06]">
              {(lang === 'ur' ? activePost.contentUr : activePost.contentEn).map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export function PolicyPage({ type }: { type: 'terms' | 'privacy' | 'returns' }) {
  const { lang } = useLanguage();

  const content = {
    terms: {
      title: lang === 'ur' ? 'شرائط و ضوابط' : 'Terms of Service (Demo)',
      sections: [
        'ApnaBazaar operates this storefront as a demonstration e-commerce and social reselling platform. No live financial transactions or real courier dispatches occur.',
        'All prices are displayed in Pakistani Rupees (PKR). Standard shipping is PKR 200 for orders below PKR 3,000 and free for orders of PKR 3,000 or more.',
        'Resellers must communicate accurate product descriptions, sizes, and final COD prices to end customers.',
      ],
    },
    privacy: {
      title: lang === 'ur' ? 'پرائیویسی پالیسی' : 'Privacy Policy (Demo)',
      sections: [
        'This demo application stores cart items, wishlist selections, and demo user preferences locally in your browser via localStorage. No personal credentials are sent to an external server.',
        'In a live deployment, delivery phone numbers and street addresses are shared solely with verified courier partners for Cash on Delivery parcel fulfillment.',
      ],
    },
    returns: {
      title: lang === 'ur' ? 'واپسی اور تبدیلی کی پالیسی' : '7-Day Return & Exchange Policy',
      sections: [
        'Unused items with original tags, boxes, and seals may be returned or exchanged within 7 calendar days of delivery.',
        'Electronics and beauty items are eligible for replacement if received damaged, defective, or mismatched from the order summary.',
        'To initiate a return, share your Order ID (e.g., AB-10482) with our support desk.',
      ],
    },
  }[type];

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
      <Breadcrumb items={[{ label: content.title }]} />
      <div className="rounded-3xl border border-black/[0.06] bg-white p-6 sm:p-10 shadow-xs space-y-5">
        <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-[#18181B]">
          {content.title}
        </h1>
        <div className="space-y-4 text-sm leading-relaxed text-[#52525B]">
          {content.sections.map((s, idx) => (
            <p key={idx}>{s}</p>
          ))}
        </div>
      </div>
    </div>
  );
}

export function NotFoundPage() {
  const { lang, t } = useLanguage();
  return (
    <div className="mx-auto max-w-2xl px-4 py-16 text-center">
      <div className="rounded-3xl border border-black/[0.06] bg-white p-8 sm:p-12 shadow-xs">
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F97316]/10 text-[#F97316]">
          <ShieldAlert className="h-7 w-7" />
        </div>
        <p className="font-mono-num text-sm font-bold text-[#F97316]">404</p>
        <h1 className="mt-2 font-display text-2xl sm:text-3xl font-extrabold text-[#18181B]">
          {lang === 'ur' ? 'صفحہ نہیں ملا' : 'Page Not Found'}
        </h1>
        <p className="mt-2 text-sm text-[#52525B]">
          {lang === 'ur'
            ? 'آپ جس صفحے کی تلاش کر رہے ہیں وہ موجود نہیں ہے۔'
            : 'The page you are looking for does not exist or has moved.'}
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link
            to="/"
            className="inline-flex min-h-[44px] items-center rounded-xl bg-[#0F766E] px-6 text-sm font-semibold text-white hover:bg-[#115E59]"
          >
            {t('navHome')}
          </Link>
          <Link
            to="/shop"
            className="inline-flex min-h-[44px] items-center rounded-xl border border-black/10 px-6 text-sm font-semibold text-[#18181B] hover:border-[#0F766E]"
          >
            {t('backToShop')}
          </Link>
        </div>
      </div>
    </div>
  );
}
