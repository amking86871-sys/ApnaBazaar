import { useMemo, useState } from 'react';
import { PackageSearch } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { Breadcrumb } from '../components/common/Breadcrumb';
import { EmptyState } from '../components/common/EmptyState';
import { ProductCard } from '../components/common/ProductCard';
import { useLanguage } from '../context/LanguageContext';
import { useStore } from '../context/StoreContext';
import { CATEGORIES } from '../data/categories';

export function CategoryPage() {
  const { slug } = useParams<{ slug: string }>();
  const { lang, t } = useLanguage();
  const { products } = useStore();
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc' | 'rating'>('featured');

  const category = CATEGORIES.find((c) => c.slug === slug);

  const items = useMemo(() => {
    const base = products.filter((p) => p.category === slug);
    if (sortBy === 'price-asc') return [...base].sort((a, b) => a.price - b.price);
    if (sortBy === 'price-desc') return [...base].sort((a, b) => b.price - a.price);
    if (sortBy === 'rating') return [...base].sort((a, b) => b.rating - a.rating);
    return base;
  }, [products, slug, sortBy]);

  if (!category) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <EmptyState
          icon={<PackageSearch className="h-6 w-6" />}
          title={lang === 'ur' ? 'کیٹیگری موجود نہیں' : 'Category not found'}
          description={
            lang === 'ur'
              ? 'مطلوبہ کیٹیگری دستیاب نہیں ہے۔ تمام مصنوعات دیکھنے کے لیے دکان پر جائیں۔'
              : 'The requested category could not be found. Browse our full storefront instead.'
          }
          actionLabel={t('backToShop')}
          actionTo="/shop"
        />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <Breadcrumb
        items={[
          { label: t('navShop'), to: '/shop' },
          { label: lang === 'ur' ? category.nameUr : category.nameEn },
        ]}
      />

      {/* Category Switcher Tabs */}
      <div className="mb-6 flex items-center gap-2 overflow-x-auto pb-2">
        {CATEGORIES.map((c) => (
          <Link
            key={c.slug}
            to={`/category/${c.slug}`}
            className={`rounded-xl px-4 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
              c.slug === slug
                ? 'bg-[#0F766E] text-white'
                : 'border border-black/10 bg-white text-[#52525B] hover:border-[#0F766E] hover:text-[#0F766E]'
            }`}
          >
            {lang === 'ur' ? c.nameUr : c.nameEn}
          </Link>
        ))}
      </div>

      {/* Header */}
      <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4 rounded-3xl border border-black/[0.06] bg-white p-6 sm:p-8 shadow-xs">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-[#18181B]">
            {lang === 'ur' ? category.nameUr : category.nameEn}
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-[#52525B]">
            {lang === 'ur' ? category.descriptionUr : category.descriptionEn}
          </p>
        </div>

        <select
          value={sortBy}
          aria-label="Sort category products"
          onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
          className="h-10 rounded-xl border border-black/10 bg-[#FAFAF7] px-3.5 text-xs sm:text-sm font-medium text-[#18181B] self-start sm:self-auto"
        >
          <option value="featured">{lang === 'ur' ? 'ترتیب: نمایاں' : 'Sort: Featured'}</option>
          <option value="price-asc">{lang === 'ur' ? 'کم سے زیادہ قیمت' : 'Price: Low to High'}</option>
          <option value="price-desc">{lang === 'ur' ? 'زیادہ سے کم قیمت' : 'Price: High to Low'}</option>
          <option value="rating">{lang === 'ur' ? 'بہترین ریٹنگ' : 'Highest Rated'}</option>
        </select>
      </div>

      {items.length === 0 ? (
        <EmptyState
          icon={<PackageSearch className="h-6 w-6" />}
          title={lang === 'ur' ? 'کوئی پروڈکٹ موجود نہیں' : 'No products in this category yet'}
          description={
            lang === 'ur'
              ? 'اس وقت اس کیٹیگری میں کوئی پروڈکٹ دستیاب نہیں۔'
              : 'Check back soon or browse other categories.'
          }
          actionLabel={t('backToShop')}
          actionTo="/shop"
        />
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
