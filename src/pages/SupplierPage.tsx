import React, { useState } from 'react';
import { Building2, CheckCircle2, Globe, PackageCheck } from 'lucide-react';
import { Breadcrumb } from '../components/common/Breadcrumb';
import { useLanguage } from '../context/LanguageContext';
import { useToast } from '../context/ToastContext';
import { CATEGORIES, PAKISTANI_CITIES } from '../data/categories';

export function SupplierPage() {
  const { lang } = useLanguage();
  const { showToast } = useToast();

  const [businessName, setBusinessName] = useState('');
  const [contactPerson, setContactPerson] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('Lahore');
  const [category, setCategory] = useState(CATEGORIES[0].slug);
  const [monthlyCapacity, setMonthlyCapacity] = useState('100-500 units');
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!businessName.trim() || !contactPerson.trim() || !phone.trim()) {
      showToast(
        lang === 'ur' ? 'کاروبار کا نام، رابطہ شخص اور فون نمبر درج کریں' : 'Please fill all required supplier fields',
        'error'
      );
      return;
    }
    setSubmitted(true);
    showToast(
      lang === 'ur' ? 'سپلائر درخواست موصول ہو گئی (ڈیمو)' : 'Supplier registration submitted (Demo)',
      'success'
    );
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8 space-y-10">
      <Breadcrumb items={[{ label: lang === 'ur' ? 'سپلائر بنیں' : 'Supplier Partner' }]} />

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
        <div className="lg:col-span-5 space-y-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#0F766E]">
              {lang === 'ur' ? 'تاجروں اور مینوفیکچررز کے لیے' : 'For Pakistani Brands & Manufacturers'}
            </p>
            <h1 className="mt-2 font-display text-3xl font-extrabold text-[#18181B] leading-tight">
              {lang === 'ur'
                ? 'اپنی مصنوعات اپنا بازار اور ہزاروں ری سیلرز تک پہنچائیں'
                : 'Sell Wholesale & Direct Across Pakistan'}
            </h1>
            <p className="mt-3 text-sm text-[#52525B] leading-relaxed">
              {lang === 'ur'
                ? 'کراچی، لاہور، فیصل آباد، سیالکوٹ اور ملتان کے سپلائرز اپنا بازار پر زیرو لسٹنگ فیس کے ساتھ اپنی مصنوعات درج کر سکتے ہیں۔'
                : 'List your textile, footwear, home, beauty, or electronics inventory on ApnaBazaar and let both shoppers and our reseller network drive orders.'}
            </p>
          </div>

          <div className="aspect-[16/9] overflow-hidden rounded-2xl border border-black/[0.06] shadow-xs">
            <img
              src="/src/assets/images/hero_home_lifestyle_bazaar_1795761832677.jpg"
              alt="Pakistani home and artisanal products ready for dispatch"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
            />
          </div>

          <div className="space-y-3">
            {[
              {
                icon: Building2,
                title: 'Zero Listing Fee',
                desc: 'Only pay a transparent marketplace commission on delivered orders.',
              },
              {
                icon: PackageCheck,
                title: 'Nationwide COD Logistics',
                desc: 'Integrated courier pickups across major industrial hubs.',
              },
              {
                icon: Globe,
                title: 'Bilingual Reach (EN + اردو)',
                desc: 'Your catalog automatically reaches shoppers and social resellers.',
              },
            ].map((b) => (
              <div
                key={b.title}
                className="flex items-start gap-3 rounded-2xl border border-black/[0.06] bg-white p-4 shadow-xs"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#0F766E]/10 text-[#0F766E]">
                  <b.icon className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="text-sm font-bold text-[#18181B]">{b.title}</h2>
                  <p className="text-xs text-[#52525B] mt-0.5">{b.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-7 rounded-3xl border border-black/[0.06] bg-white p-6 sm:p-8 shadow-xs">
          {submitted ? (
            <div className="py-8 text-center space-y-3">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#0F766E]/10 text-[#0F766E]">
                <CheckCircle2 className="h-8 w-8" />
              </div>
              <h2 className="font-display text-xl font-bold text-[#18181B]">
                Supplier Application Received (Demo)
              </h2>
              <p className="text-sm text-[#52525B] max-w-md mx-auto">
                Thank you, <strong>{contactPerson}</strong> from <strong>{businessName}</strong> ({city}). In production, our onboarding team contacts suppliers within 24 hours.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setBusinessName('');
                  setNotes('');
                }}
                className="mt-4 inline-flex h-10 items-center rounded-xl bg-[#0F766E] px-5 text-xs font-semibold text-white"
              >
                Submit Another Application
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <h2 className="font-display text-xl font-bold text-[#18181B]">
                {lang === 'ur' ? 'سپلائر رجسٹریشن فارم (ڈیمو)' : 'Supplier Registration Form (Demo)'}
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="sup-biz" className="block text-xs font-semibold mb-1">
                    Business / Brand Name *
                  </label>
                  <input
                    id="sup-biz"
                    type="text"
                    value={businessName}
                    onChange={(e) => setBusinessName(e.target.value)}
                    placeholder="Faisalabad Looms Pvt Ltd"
                    className="h-11 w-full rounded-xl border border-black/10 bg-[#FAFAF7] px-3.5 text-sm"
                  />
                </div>
                <div>
                  <label htmlFor="sup-contact" className="block text-xs font-semibold mb-1">
                    Contact Person *
                  </label>
                  <input
                    id="sup-contact"
                    type="text"
                    value={contactPerson}
                    onChange={(e) => setContactPerson(e.target.value)}
                    placeholder="Tariq Mahmood"
                    className="h-11 w-full rounded-xl border border-black/10 bg-[#FAFAF7] px-3.5 text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="sup-phone" className="block text-xs font-semibold mb-1">
                    Phone / WhatsApp *
                  </label>
                  <input
                    id="sup-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="0300-1234567"
                    className="h-11 w-full rounded-xl border border-black/10 bg-[#FAFAF7] px-3.5 text-sm font-mono-num"
                  />
                </div>
                <div>
                  <label htmlFor="sup-city" className="block text-xs font-semibold mb-1">
                    City *
                  </label>
                  <select
                    id="sup-city"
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

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="sup-cat" className="block text-xs font-semibold mb-1">
                    Primary Category
                  </label>
                  <select
                    id="sup-cat"
                    value={category}
                    onChange={(e) => setCategory(e.target.value as typeof category)}
                    className="h-11 w-full rounded-xl border border-black/10 bg-[#FAFAF7] px-3 text-sm"
                  >
                    {CATEGORIES.map((c) => (
                      <option key={c.slug} value={c.slug}>
                        {c.nameEn}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="sup-cap" className="block text-xs font-semibold mb-1">
                    Monthly Stock Capacity
                  </label>
                  <select
                    id="sup-cap"
                    value={monthlyCapacity}
                    onChange={(e) => setMonthlyCapacity(e.target.value)}
                    className="h-11 w-full rounded-xl border border-black/10 bg-[#FAFAF7] px-3 text-sm"
                  >
                    <option value="50-100 units">50–100 units</option>
                    <option value="100-500 units">100–500 units</option>
                    <option value="500-2,000 units">500–2,000 units</option>
                    <option value="2,000+ units">2,000+ units</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="sup-notes" className="block text-xs font-semibold mb-1">
                  Catalog Overview
                </label>
                <textarea
                  id="sup-notes"
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Describe your product range, wholesale pricing tiers, and dispatch lead times..."
                  className="w-full rounded-xl border border-black/10 bg-[#FAFAF7] p-3 text-sm"
                />
              </div>

              <button
                type="submit"
                className="h-11 w-full rounded-xl bg-[#0F766E] text-sm font-semibold text-white hover:bg-[#115E59]"
              >
                {lang === 'ur' ? 'درخواست جمع کروائیں' : 'Submit Supplier Registration'}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
