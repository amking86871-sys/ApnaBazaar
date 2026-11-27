import { Heart, Home, Search, Store, User } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';
import { useWishlist } from '../../context/WishlistContext';

export function BottomNav() {
  const { t } = useLanguage();
  const { user } = useAuth();
  const { wishlistIds } = useWishlist();

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `relative flex flex-col items-center justify-center min-h-[48px] py-1.5 text-[11px] font-medium transition-colors ${
      isActive ? 'text-[#0F766E]' : 'text-[#52525B] hover:text-[#18181B]'
    }`;

  return (
    <nav
      aria-label="Mobile bottom navigation"
      className="fixed bottom-0 inset-x-0 z-40 grid grid-cols-5 border-t border-black/[0.08] bg-white/95 backdrop-blur-md md:hidden pb-[env(safe-area-inset-bottom)]"
    >
      <NavLink to="/" end className={linkClass}>
        <Home className="h-5 w-5" aria-hidden="true" />
        <span className="mt-0.5 truncate">{t('navHome')}</span>
      </NavLink>

      <NavLink to="/shop" className={linkClass}>
        <Store className="h-5 w-5" aria-hidden="true" />
        <span className="mt-0.5 truncate">{t('navShop')}</span>
      </NavLink>

      <NavLink to="/search" className={linkClass}>
        <Search className="h-5 w-5" aria-hidden="true" />
        <span className="mt-0.5 truncate">{t('navSearch')}</span>
      </NavLink>

      <NavLink to="/wishlist" className={linkClass}>
        <div className="relative">
          <Heart className="h-5 w-5" aria-hidden="true" />
          {wishlistIds.length > 0 && (
            <span className="absolute -top-1 -end-2 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#F97316] px-1 text-[9px] font-bold text-white tabular-nums">
              {wishlistIds.length}
            </span>
          )}
        </div>
        <span className="mt-0.5 truncate">{t('navWishlist')}</span>
      </NavLink>

      <NavLink to={user ? '/dashboard' : '/login'} className={linkClass}>
        <User className="h-5 w-5" aria-hidden="true" />
        <span className="mt-0.5 truncate">{t('navAccount')}</span>
      </NavLink>
    </nav>
  );
}
