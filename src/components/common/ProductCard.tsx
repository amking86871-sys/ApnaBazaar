import React from 'react';
import { Heart, ShoppingCart, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { useLanguage } from '../../context/LanguageContext';
import { useToast } from '../../context/ToastContext';
import { useWishlist } from '../../context/WishlistContext';
import { CATEGORIES } from '../../data/categories';
import { formatPKR } from '../../data/translations';
import { Product } from '../../types';
import { LabeledImage } from './LabeledImage';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { lang, t } = useLanguage();
  const { addToCart } = useCart();
  const { isWishlisted, toggleWishlist } = useWishlist();
  const { showToast } = useToast();

  const wishlisted = isWishlisted(product.id);
  const name = lang === 'ur' ? product.nameUr : product.nameEn;
  const catInfo = CATEGORIES.find((c) => c.slug === product.category);
  const catLabel = catInfo ? (lang === 'ur' ? catInfo.nameUr : catInfo.nameEn) : product.category;

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (product.stock <= 0) return;
    addToCart(product.id, 1);
    showToast(
      lang === 'ur'
        ? `${name} کارٹ میں شامل ہو گیا`
        : `${name} added to cart`,
      'success'
    );
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const added = toggleWishlist(product.id);
    showToast(
      added
        ? lang === 'ur'
          ? 'پسندیدہ فہرست میں شامل کر دیا گیا'
          : 'Saved to your wishlist'
        : lang === 'ur'
          ? 'پسندیدہ فہرست سے ہٹا دیا گیا'
          : 'Removed from wishlist',
      'info'
    );
  };

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl bg-white border border-black/[0.06] shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
      <Link
        to={`/product/${product.id}`}
        className="relative block aspect-[4/3] w-full overflow-hidden focus-visible:outline-2 focus-visible:outline-[#0F766E]"
      >
        <LabeledImage
          imageUrl={product.imageUrl}
          focalClass={product.imageFocalClass}
          placeholder={product.imagePlaceholder}
          category={product.category}
          alt={name}
          className="h-full w-full"
        />

        {/* Single clean corner tag */}
        {product.discountPercent > 0 && (
          <span className="absolute top-3 start-3 rounded-md bg-[#F97316] px-2 py-0.5 text-[11px] font-semibold text-white tabular-nums shadow-xs">
            -{product.discountPercent}%
          </span>
        )}

        {/* Wishlist touch target >= 40px */}
        <button
          type="button"
          onClick={handleWishlist}
          aria-label={wishlisted ? `Remove ${name} from wishlist` : `Save ${name} to wishlist`}
          className={`absolute top-2 end-2 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 backdrop-blur-xs shadow-xs transition-colors focus-visible:outline-2 focus-visible:outline-[#0F766E] ${
            wishlisted ? 'text-[#F97316]' : 'text-[#52525B] hover:text-[#18181B]'
          }`}
        >
          <Heart className={`h-4 w-4 ${wishlisted ? 'fill-current' : ''}`} />
        </button>
      </Link>

      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-center justify-between gap-2 text-xs text-[#52525B]">
          <span className="uppercase tracking-wider font-medium truncate">{catLabel}</span>
          <span className="inline-flex items-center gap-1 shrink-0 tabular-nums font-medium text-[#18181B]">
            <Star className="h-3.5 w-3.5 fill-[#F97316] text-[#F97316]" aria-hidden="true" />
            {product.rating.toFixed(1)}
            <span className="text-[#52525B] font-normal">({product.reviewCount})</span>
          </span>
        </div>

        <Link
          to={`/product/${product.id}`}
          className="mt-1.5 text-[15px] font-semibold leading-snug text-[#18181B] line-clamp-2 hover:text-[#0F766E] transition-colors focus-visible:outline-2 focus-visible:outline-[#0F766E] rounded-xs"
        >
          {name}
        </Link>

        <div className="mt-auto pt-3 flex items-baseline justify-between gap-2">
          <div className="flex flex-wrap items-baseline gap-2">
            <span className="text-base font-bold text-[#0F766E] tabular-nums">
              {formatPKR(product.price, lang)}
            </span>
            {product.originalPrice > product.price && (
              <span className="text-xs text-[#71717A] line-through tabular-nums">
                {formatPKR(product.originalPrice, lang)}
              </span>
            )}
          </div>
        </div>

        <button
          type="button"
          onClick={handleAddToCart}
          disabled={product.stock <= 0}
          className="mt-3 inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-xl bg-[#0F766E] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#115E59] active:scale-[0.99] disabled:bg-zinc-300 disabled:text-zinc-600 disabled:cursor-not-allowed whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F766E]"
        >
          <ShoppingCart className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{product.stock > 0 ? t('addToCart') : t('outOfStock')}</span>
        </button>
      </div>
    </article>
  );
}
