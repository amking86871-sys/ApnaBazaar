import React, { useEffect, useRef, useState } from 'react';
import {
  ChevronDown,
  Globe,
  Heart,
  Search,
  ShoppingBag,
  User as UserIcon,
  X,
} from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';
import { useLanguage } from '../../context/LanguageContext';
import { useStore } from '../../context/StoreContext';
import { useWishlist } from '../../context/WishlistContext';
import { CATEGORIES } from '../../data/categories';
import { formatPKR } from '../../data/translations';
import { Logo } from '../common/Logo';

export function Header() {
  const { lang, toggleLanguage, t } = useLanguage();
  const { totalCount } = useCart();
  const { wishlistIds } = useWishlist();
  const { user } = useAuth();
  const { products } = useStore();
  const navigate = useNavigate();

  const [query, setQuery] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [showCatMenu, setShowCatMenu] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);

  const searchBoxRef = useRef<HTMLDivElement>(null);
  const catMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (searchBoxRef.current && !searchBoxRef.current.contains(e.target as Node)) {
        setShowSuggestions(false);
      }
      if (catMenuRef.current && !catMenuRef.current.contains(e.target as Node)) {
        setShowCatMenu(false);
      }
    };
    document.addEventListener('mousedown', onClickOutside);
    return () => document.removeEventListener('mousedown', onClickOutside);
  }, []);

  const suggestions =
    query.trim().length >= 2
      ? products
          .filter((p) => {
            const q = query.toLowerCase();
            return (
              p.nameEn.toLowerCase().includes(q) ||
              p.nameUr.includes(query) ||
              p.category.toLowerCase().includes(q) ||
              p.sku.toLowerCase().includes(q)
            );
          })
          .slice(0, 5)
      : [];

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = query.trim();
    setShowSuggestions(false);
    setMobileSearchOpen(false);
    navigate(trimmed ? `/search?q=${encodeURIComponent(trimmed)}` : '/search');
  };

  return (
    <header className="sticky top-0 z-40 border-b border-black/[0.07] bg-[#FAFAF7]/95 backdrop-blur-md">
      <div className="mx-auto flex h-14 md:h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Brand Wordmark */}
        <Logo size="md" />

        {/* Zone 2: Desktop Navigation Links */}
        <nav
          aria-label="Main navigation"
          className="hidden lg:flex items-center gap-6 text-sm font-medium text-[#3F3F46]"
        >
          <Link
            to="/shop"
            className="hover:text-[#0F766E] transition-colors whitespace-nowrap shrink-0"
          >
            {t('navShop')}
          </Link>

          <div ref={catMenuRef} className="relative">
            <button
              type="button"
              onClick={() => setShowCatMenu((prev) => !prev)}
              aria-expanded={showCatMenu}
              className="inline-flex items-center gap-1 hover:text-[#0F766E] transition-colors whitespace-nowrap shrink-0 py-1"
            >
              <span>{t('navCategories')}</span>
              <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
            </button>

            {showCatMenu && (
              <div className="absolute top-full start-0 mt-2 w-64 rounded-2xl border border-black/[0.08] bg-white p-2 shadow-xl z-50">
                {CATEGORIES.map((cat) => (
                  <Link
                    key={cat.slug}
                    to={`/category/${cat.slug}`}
                    onClick={() => setShowCatMenu(false)}
                    className="flex items-center justify-between rounded-xl px-3 py-2 text-sm text-[#18181B] hover:bg-[#0F766E]/8 hover:text-[#0F766E] transition-colors"
                  >
                    <span>{lang === 'ur' ? cat.nameUr : cat.nameEn}</span>
                    <span className="text-[11px] font-mono-num text-[#71717A]">
                      {products.filter((p) => p.category === cat.slug).length}
                    </span>
                  </Link>
                ))}
              </div>
            )}
          </div>

          <Link
            to="/reseller"
            className="hover:text-[#0F766E] transition-colors whitespace-nowrap shrink-0"
          >
            {t('navResell')}
          </Link>

          <Link
            to="/track-order"
            className="hover:text-[#0F766E] transition-colors whitespace-nowrap shrink-0"
          >
            {t('navTrack')}
          </Link>
        </nav>

        {/* Desktop Search Bar */}
        <div ref={searchBoxRef} className="relative hidden md:block flex-1 max-w-xs lg:max-w-sm">
          <form onSubmit={handleSearchSubmit} className="relative flex items-center">
            <Search
              className="pointer-events-none absolute start-3.5 h-4 w-4 text-[#71717A]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onFocus={() => setShowSuggestions(true)}
              onChange={(e) => {
                setQuery(e.target.value);
                setShowSuggestions(true);
              }}
              placeholder={t('searchPlaceholder')}
              aria-label={t('searchPlaceholder')}
              className="h-10 w-full rounded-xl border border-black/[0.09] bg-white ps-10 pe-3 text-sm text-[#18181B] placeholder:text-[#71717A] focus:border-[#0F766E] focus:outline-none focus:ring-2 focus:ring-[#0F766E]/15"
            />
          </form>

          {showSuggestions && suggestions.length > 0 && (
            <div className="absolute top-full inset-x-0 mt-1.5 rounded-2xl border border-black/[0.08] bg-white p-2 shadow-xl z-50">
              {suggestions.map((item) => (
                <Link
                  key={item.id}
                  to={`/product/${item.id}`}
                  onClick={() => setShowSuggestions(false)}
                  className="flex items-center justify-between gap-3 rounded-xl px-3 py-2 text-sm hover:bg-[#FAFAF7] transition-colors"
                >
                  <span className="truncate font-medium text-[#18181B]">
                    {lang === 'ur' ? item.nameUr : item.nameEn}
                  </span>
                  <span className="shrink-0 text-xs font-semibold text-[#0F766E] tabular-nums">
                    {formatPKR(item.price, lang)}
                  </span>
                </Link>
              ))}
            </div>
          )}
        </div>

        {/* Zone 3: Actions (Language Toggle, Wishlist, Account, Cart) */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          {/* Mobile Search Toggle */}
          <button
            type="button"
            onClick={() => setMobileSearchOpen((prev) => !prev)}
            aria-label={t('navSearch')}
            className="md:hidden flex h-10 w-10 items-center justify-center rounded-xl text-[#18181B] hover:bg-black/5"
          >
            {mobileSearchOpen ? <X className="h-5 w-5" /> : <Search className="h-5 w-5" />}
          </button>

          {/* English / Urdu RTL Toggle */}
          <button
            type="button"
            onClick={toggleLanguage}
            aria-label={lang === 'en' ? 'Switch to Urdu' : 'Switch to English'}
            className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-black/[0.08] bg-white px-2.5 sm:px-3 text-xs font-semibold text-[#18181B] hover:border-[#0F766E] hover:text-[#0F766E] transition-colors whitespace-nowrap shrink-0"
          >
            <Globe className="h-3.5 w-3.5 text-[#0F766E]" aria-hidden="true" />
            <span>{t('langToggle')}</span>
          </button>

          {/* Wishlist (desktop) */}
          <Link
            to="/wishlist"
            aria-label={t('navWishlist')}
            className="hidden sm:inline-flex relative h-10 w-10 items-center justify-center rounded-xl text-[#18181B] hover:bg-black/5 transition-colors"
          >
            <Heart className="h-5 w-5" />
            {wishlistIds.length > 0 && (
              <span className="absolute top-1.5 end-1.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#F97316] px-1 text-[10px] font-bold text-white tabular-nums">
                {wishlistIds.length}
              </span>
            )}
          </Link>

          {/* Account / Sign In */}
          <Link
            to={user ? '/dashboard' : '/login'}
            className="hidden sm:inline-flex h-10 items-center gap-1.5 rounded-xl px-2.5 text-xs font-semibold text-[#18181B] hover:bg-black/5 transition-colors whitespace-nowrap shrink-0"
          >
            <UserIcon className="h-4 w-4 text-[#0F766E]" aria-hidden="true" />
            <span className="max-w-[90px] truncate">
              {user ? user.name.split(' ')[0] : t('navLogin')}
            </span>
          </Link>

          {/* Cart */}
          <Link
            to="/cart"
            aria-label={`${t('navCart')} (${totalCount})`}
            className="relative inline-flex h-10 items-center gap-1.5 rounded-xl bg-[#0F766E] px-3 text-xs font-semibold text-white hover:bg-[#115E59] transition-colors whitespace-nowrap shrink-0"
          >
            <ShoppingBag className="h-4 w-4" aria-hidden="true" />
            <span className="hidden sm:inline">{t('navCart')}</span>
            <span className="inline-flex h-5 min-w-[20px] items-center justify-center rounded-md bg-white/20 px-1 text-[11px] font-bold tabular-nums">
              {totalCount}
            </span>
          </Link>
        </div>
      </div>

      {/* Expandable Mobile Search Bar */}
      {mobileSearchOpen && (
        <div className="border-t border-black/[0.06] bg-white px-4 py-2.5 md:hidden">
          <form onSubmit={handleSearchSubmit} className="flex items-center gap-2">
            <input
              type="search"
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t('searchPlaceholder')}
              aria-label={t('searchPlaceholder')}
              className="h-10 flex-1 rounded-xl border border-black/10 bg-[#FAFAF7] px-3.5 text-sm focus:border-[#0F766E] focus:outline-none"
            />
            <button
              type="submit"
              className="h-10 rounded-xl bg-[#0F766E] px-4 text-xs font-semibold text-white whitespace-nowrap"
            >
              {t('searchBtn')}
            </button>
          </form>
        </div>
      )}
    </header>
  );
}
