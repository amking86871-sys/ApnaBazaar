import { useEffect, useMemo, useState } from 'react';
import { Filter, SlidersHorizontal, X } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import { Breadcrumb } from '../components/common/Breadcrumb';
import { EmptyState } from '../components/common/EmptyState';
import { ProductCard } from '../components/common/ProductCard';
import { SkeletonCard } from '../components/common/SkeletonCard';
import { useLanguage } from '../context/LanguageContext';
import { useStore } from '../context/StoreContext';
import { CATEGORIES } from '../data/categories';
import { formatPKR } from '../data/translations';
import { CategorySlug } from '../types';

type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'rating';

const ITEMS_PER_PAGE = 12;

export function ShopPage() {
  const { lang, t } = useLanguage();
  const { products } = useStore();
  const [searchParams, setSearchParams] = useSearchParams();

  const [selectedCategories, setSelectedCategories] = useState<CategorySlug[]>([]);
  const [maxPrice, setMaxPrice] = useState<number>(10000);
  const [minRating, setMinRating] = useState<number>(0);
  const [onlyFlashDeals, setOnlyFlashDeals] = useState<boolean>(false);
  const [sortBy, setSortBy] = useState<SortOption>(
    (searchParams.get('sort') as SortOption) || 'featured'
  );
  const [page, setPage] = useState<number>(1);
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setIsLoading(true);
    const timer = setTimeout(() => setIsLoading(false), 220);
    return () => clearTimeout(timer);
  }, [selectedCategories, maxPrice, minRating, onlyFlashDeals, sortBy, page]);

  const toggleCategory = (slug: CategorySlug) => {
    setPage(1);
    setSelectedCategories((prev) =>
      prev.includes(slug) ? prev.filter((c) => c !== slug) : [...prev, slug]
    );
  };

  const resetFilters = () => {
    setSelectedCategories([]);
    setMaxPrice(10000);
    setMinRating(0);
    setOnlyFlashDeals(false);
    setSortBy('featured');
    setPage(1);
    setSearchParams({});
  };

  const filtered = useMemo(() => {
    let list = products.filter((p) => {
      if (selectedCategories.length > 0 && !selectedCategories.includes(p.category)) {
        return false;
      }
      if (p.price > maxPrice) return false;
      if (p.rating < minRating) return false;
      if (onlyFlashDeals && !p.isFlashDeal) return false;
      return true;
    });

    if (sortBy === 'price-asc') {
      list = [...list].sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      list = [...list].sort((a, b) => b.price - a.price);
    } else if (sortBy === 'rating') {
      list = [...list].sort((a, b) => b.rating - a.rating);
    }
    return list;
  }, [products, selectedCategories, maxPrice, minRating, onlyFlashDeals, sortBy]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / ITEMS_PER_PAGE));
  const currentPage = Math.min(page, totalPages);
  const paginated = filtered.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  const filterPanel = (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-bold text-[#18181B] flex items-center gap-2">
          <Filter className="h-4 w-4 text-[#0F766E]" aria-hidden="true" />
          <span>{lang === 'ur' ? 'فلٹرز' : 'Filters'}</span>
        </h2>
        <button
          type="button"
          onClick={resetFilters}
          className="text-xs font-semibold text-[#0F766E] hover:underline"
        >
          {lang === 'ur' ? 'ری سیٹ' : 'Reset all'}
        </button>
      </div>

      {/* Category Checkboxes */}
      <div>
        <h3 className="text-xs font-semibold uppercase tracking-wider text-[#52525B] mb-3">
          {t('navCategories')}
        </h3>
        <div className="space-y-2">
          {CATEGORIES.map((cat) => (
            <label
              key={cat.slug}
              className="flex items-center gap-2.5 text-sm text-[#18181B] cursor-pointer py-0.5"
            >
              <input
                type="checkbox"
                checked={selectedCategories.includes(cat.slug)}
                onChange={() => toggleCategory(cat.slug)}
                className="h-4 w-4 rounded border-zinc-300 text-[#0F766E] focus:ring-[#0F766E]"
              />
              <span>{lang === 'ur' ? cat.nameUr : cat.nameEn}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Max Price Slider */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-[#52525B]">
            {lang === 'ur' ? 'زیادہ سے زیادہ قیمت' : 'Max Price'}
          </h3>
          <span className="text-xs font-bold text-[#0F766E] tabular-nums">
            {formatPKR(maxPrice, lang)}
          </span>
        </div>
        <input
          type="range"
          min={1000}
          max={10000}
          step={250}
          value={maxPrice}
          aria-label="Maximum price in PKR"
          onChange={(e) => {
            setPage(1);
            setMaxPrice(Number(e.target.value));
          }}
          className="w-full accent-[#0F766E]"
        />
        <div className="flex justify-between text-[11px] text-[#71717A] tabular-nums mt-1">
          <span>PKR 1,000</span>
          <span>PKR 10,000</span>
        </div>
      </div>

      {/* Minimum Rating */}
      <div>
        <h3 className="text-xs font-semibold uppercase tracking-wider text-[#52525B] mb-2.5">
          {lang === 'ur' ? 'کم از کم ریٹنگ' : 'Minimum Rating'}
        </h3>
        <div className="flex flex-wrap gap-2">
          {[0, 4, 4.5, 4.8].map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => {
                setPage(1);
                setMinRating(r);
              }}
              className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                minRating === r
                  ? 'border-[#0F766E] bg-[#0F766E] text-white'
                  : 'border-black/10 bg-[#FAFAF7] text-[#18181B] hover:border-[#0F766E]'
              }`}
            >
              {r === 0 ? (lang === 'ur' ? 'سب' : 'Any') : `${r}★ +`}
            </button>
          ))}
        </div>
      </div>

      {/* Flash Deals Toggle */}
      <div>
        <label className="flex items-center gap-2.5 text-sm font-medium text-[#18181B] cursor-pointer">
          <input
            type="checkbox"
            checked={onlyFlashDeals}
            onChange={(e) => {
              setPage(1);
              setOnlyFlashDeals(e.target.checked);
            }}
            className="h-4 w-4 rounded border-zinc-300 text-[#F97316] focus:ring-[#F97316]"
          />
          <span>{t('flashDealsTitle')}</span>
        </label>
      </div>
    </div>
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <Breadcrumb items={[{ label: t('navShop') }]} />

      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-[#18181B]">
            {lang === 'ur' ? 'اپنا بازار کی تمام مصنوعات' : 'All Products'}
          </h1>
          <p className="mt-1 text-sm text-[#52525B] tabular-nums">
            {lang === 'ur'
              ? `${filtered.length} مصنوعات دستیاب ہیں`
              : `Showing ${paginated.length} of ${filtered.length} products`}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setMobileFilterOpen(true)}
            className="lg:hidden inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-black/10 bg-white px-4 text-xs font-semibold text-[#18181B]"
          >
            <SlidersHorizontal className="h-4 w-4 text-[#0F766E]" />
            <span>{lang === 'ur' ? 'فلٹرز' : 'Filters'}</span>
          </button>

          <label htmlFor="shop-sort" className="sr-only">
            Sort products
          </label>
          <select
            id="shop-sort"
            value={sortBy}
            onChange={(e) => {
              setPage(1);
              setSortBy(e.target.value as SortOption);
            }}
            className="h-[42px] rounded-xl border border-black/10 bg-white px-3.5 text-xs sm:text-sm font-medium text-[#18181B] focus:border-[#0F766E] focus:outline-none"
          >
            <option value="featured">{lang === 'ur' ? 'ترتیب: نمایاں' : 'Sort: Featured'}</option>
            <option value="price-asc">{lang === 'ur' ? 'کم سے زیادہ قیمت' : 'Price: Low to High'}</option>
            <option value="price-desc">{lang === 'ur' ? 'زیادہ سے کم قیمت' : 'Price: High to Low'}</option>
            <option value="rating">{lang === 'ur' ? 'بہترین ریٹنگ' : 'Highest Rated'}</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Desktop Sidebar */}
        <aside className="hidden lg:block lg:col-span-3">
          <div className="sticky top-22 rounded-2xl border border-black/[0.06] bg-white p-5 shadow-xs">
            {filterPanel}
          </div>
        </aside>

        {/* Product Grid */}
        <div className="lg:col-span-9">
          {isLoading ? (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {Array.from({ length: 6 }).map((_, idx) => (
                <SkeletonCard key={idx} />
              ))}
            </div>
          ) : paginated.length === 0 ? (
            <EmptyState
              icon={<Filter className="h-6 w-6" />}
              title={lang === 'ur' ? 'کوئی پروڈکٹ نہیں ملی' : 'No matching products'}
              description={
                lang === 'ur'
                  ? 'منتخب فلٹرز کے مطابق کوئی پروڈکٹ دستیاب نہیں۔ فلٹرز ری سیٹ کر کے دوبارہ دیکھیں۔'
                  : 'Try adjusting your price range, rating, or category filters to see more products.'
              }
              actionLabel={lang === 'ur' ? 'فلٹرز صاف کریں' : 'Reset Filters'}
              onAction={resetFilters}
            />
          ) : (
            <>
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
                {paginated.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>

              {/* Pagination */}
              {totalPages > 1 && (
                <nav
                  aria-label="Pagination"
                  className="mt-10 flex items-center justify-center gap-2"
                >
                  <button
                    type="button"
                    disabled={currentPage <= 1}
                    onClick={() => setPage((p) => Math.max(1, p - 1))}
                    className="min-h-[40px] rounded-xl border border-black/10 bg-white px-3.5 text-xs font-semibold text-[#18181B] disabled:opacity-40 hover:border-[#0F766E]"
                  >
                    {lang === 'ur' ? 'پچھلا' : 'Prev'}
                  </button>
                  {Array.from({ length: totalPages }).map((_, idx) => {
                    const pNum = idx + 1;
                    return (
                      <button
                        key={pNum}
                        type="button"
                        onClick={() => setPage(pNum)}
                        aria-current={pNum === currentPage ? 'page' : undefined}
                        className={`min-h-[40px] min-w-[40px] rounded-xl text-xs font-bold tabular-nums transition-colors ${
                          pNum === currentPage
                            ? 'bg-[#0F766E] text-white'
                            : 'border border-black/10 bg-white text-[#18181B] hover:border-[#0F766E]'
                        }`}
                      >
                        {pNum}
                      </button>
                    );
                  })}
                  <button
                    type="button"
                    disabled={currentPage >= totalPages}
                    onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                    className="min-h-[40px] rounded-xl border border-black/10 bg-white px-3.5 text-xs font-semibold text-[#18181B] disabled:opacity-40 hover:border-[#0F766E]"
                  >
                    {lang === 'ur' ? 'اگلا' : 'Next'}
                  </button>
                </nav>
              )}
            </>
          )}
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      {mobileFilterOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-xs lg:hidden">
          <div className="h-full w-full max-w-xs overflow-y-auto bg-white p-5 shadow-2xl">
            <div className="flex items-center justify-between border-b border-black/10 pb-3 mb-4">
              <span className="font-bold text-[#18181B]">
                {lang === 'ur' ? 'فلٹرز' : 'Filter Products'}
              </span>
              <button
                type="button"
                onClick={() => setMobileFilterOpen(false)}
                aria-label="Close filters"
                className="flex h-9 w-9 items-center justify-center rounded-lg hover:bg-zinc-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            {filterPanel}
            <button
              type="button"
              onClick={() => setMobileFilterOpen(false)}
              className="mt-6 h-11 w-full rounded-xl bg-[#0F766E] text-sm font-semibold text-white"
            >
              {lang === 'ur' ? 'نتائج دیکھیں' : `Show ${filtered.length} Results`}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
