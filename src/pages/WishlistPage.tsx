import { Heart } from 'lucide-react';
import { Breadcrumb } from '../components/common/Breadcrumb';
import { EmptyState } from '../components/common/EmptyState';
import { ProductCard } from '../components/common/ProductCard';
import { useLanguage } from '../context/LanguageContext';
import { useStore } from '../context/StoreContext';
import { useToast } from '../context/ToastContext';
import { useWishlist } from '../context/WishlistContext';

export function WishlistPage() {
  const { lang, t } = useLanguage();
  const { products } = useStore();
  const { wishlistIds, clearWishlist } = useWishlist();
  const { showToast } = useToast();

  const savedProducts = products.filter((p) => wishlistIds.includes(p.id));

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <Breadcrumb items={[{ label: t('navWishlist') }]} />

      <div className="flex items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-[#18181B]">
            {t('navWishlist')}
          </h1>
          <p className="mt-1 text-sm text-[#52525B] tabular-nums">
            {savedProducts.length} {lang === 'ur' ? 'محفوظ مصنوعات' : 'saved items'}
          </p>
        </div>

        {savedProducts.length > 0 && (
          <button
            type="button"
            onClick={() => {
              clearWishlist();
              showToast('Wishlist cleared', 'info');
            }}
            className="text-xs font-semibold text-red-600 hover:underline"
          >
            {lang === 'ur' ? 'فہرست صاف کریں' : 'Clear Wishlist'}
          </button>
        )}
      </div>

      {savedProducts.length === 0 ? (
        <EmptyState
          icon={<Heart className="h-6 w-6" />}
          title={t('emptyWishlistTitle')}
          description={t('emptyWishlistDesc')}
          actionLabel={t('backToShop')}
          actionTo="/shop"
        />
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {savedProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
