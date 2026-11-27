import React, { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import { Breadcrumb } from '../components/common/Breadcrumb';
import { EmptyState } from '../components/common/EmptyState';
import { ProductCard } from '../components/common/ProductCard';
import { useLanguage } from '../context/LanguageContext';
import { useStore } from '../context/StoreContext';

const POPULAR_TERMS = [
  'Lawn',
  'Khussa',
  'Smart Watch',
  'Serum',
  'Jhumka',
  'Kurta',
  'Karahi',
  'Chappal',
];

export function SearchPage() {
  const { lang, t } = useLanguage();
  const { products } = useStore();
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQuery = searchParams.get('q') || '';
  const [input, setInput] = useState(initialQuery);

  const activeQuery = searchParams.get('q') || '';

  const results = useMemo(() => {
    const q = activeQuery.trim().toLowerCase();
    if (!q) return products.slice(0, 8);
    return products.filter(
      (p) =>
        p.nameEn.toLowerCase().includes(q) ||
        p.nameUr.includes(activeQuery.trim()) ||
        p.descriptionEn.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.sku.toLowerCase().includes(q)
    );
  }, [products, activeQuery]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = input.trim();
    setSearchParams(trimmed ? { q: trimmed } : {});
  };

  const applySuggestion = (term: string) => {
    setInput(term);
    setSearchParams({ q: term });
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <Breadcrumb items={[{ label: t('navSearch') }]} />

      <div className="rounded-3xl border border-black/[0.06] bg-white p-6 sm:p-8 shadow-xs mb-8">
        <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-[#18181B]">
          {lang === 'ur' ? 'مصنوعات تلاش کریں' : 'Search ApnaBazaar'}
        </h1>

        <form onSubmit={handleSubmit} className="mt-4 flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search
              className="pointer-events-none absolute start-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#71717A]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={t('searchPlaceholder')}
              aria-label={t('searchPlaceholder')}
              className="h-11 w-full rounded-xl border border-black/10 bg-[#FAFAF7] ps-10 pe-4 text-sm focus:border-[#0F766E] focus:outline-none focus:ring-2 focus:ring-[#0F766E]/15"
            />
          </div>
          <button
            type="submit"
            className="h-11 rounded-xl bg-[#0F766E] px-6 text-sm font-semibold text-white hover:bg-[#115E59] transition-colors whitespace-nowrap"
          >
            {t('searchBtn')}
          </button>
        </form>

        <div className="mt-4 flex flex-wrap items-center gap-2">
          <span className="text-xs font-medium text-[#52525B]">
            {lang === 'ur' ? 'مقبول تلاش:' : 'Popular:'}
          </span>
          {POPULAR_TERMS.map((term) => (
            <button
              key={term}
              type="button"
              onClick={() => applySuggestion(term)}
              className="rounded-lg border border-black/10 bg-[#FAFAF7] px-3 py-1 text-xs font-medium text-[#18181B] hover:border-[#0F766E] hover:text-[#0F766E] transition-colors"
            >
              {term}
            </button>
          ))}
        </div>
      </div>

      {activeQuery && (
        <p className="mb-4 text-sm text-[#52525B]">
          {lang === 'ur'
            ? `"${activeQuery}" کے لیے ${results.length} نتائج`
            : `${results.length} results for "${activeQuery}"`}
        </p>
      )}

      {!activeQuery && (
        <h2 className="mb-4 font-display text-lg font-bold text-[#18181B]">
          {lang === 'ur' ? 'تجویز کردہ مصنوعات' : 'Suggested Products'}
        </h2>
      )}

      {results.length === 0 ? (
        <EmptyState
          icon={<Search className="h-6 w-6" />}
          title={
            lang === 'ur'
              ? `"${activeQuery}" کے لیے کوئی نتیجہ نہیں ملا`
              : `No products matched "${activeQuery}"`
          }
          description={
            lang === 'ur'
              ? 'دوسرے الفاظ استعمال کریں یا اوپر دی گئی تجاویز میں سے منتخب کریں۔'
              : 'Try searching with a broader term like Lawn, Kurta, Watch, or browse the full shop.'
          }
          actionLabel={t('backToShop')}
          actionTo="/shop"
        />
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {results.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
