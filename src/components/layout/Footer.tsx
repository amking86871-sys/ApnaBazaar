import { Mail, MapPin, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';
import { Logo } from '../common/Logo';

export function Footer() {
  const { lang, t } = useLanguage();

  return (
    <footer className="border-t border-black/[0.08] bg-white pb-20 md:pb-8">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div>
            <Logo size="md" />
            <p className="mt-3 text-sm leading-relaxed text-[#52525B]">
              {lang === 'ur'
                ? 'پاکستان کا جدید ای کامرس اور ری سیلنگ پلیٹ فارم جہاں آپ پورے ملک میں کیش آن ڈیلیوری پر معیاری مصنوعات خرید اور فروخت کر سکتے ہیں۔'
                : "Pakistan's original e-commerce and social reselling marketplace. Shop verified local goods in PKR or earn weekly margins from home."}
            </p>
            <div className="mt-4 space-y-2 text-xs text-[#52525B]">
              <p className="flex items-center gap-2">
                <MapPin className="h-3.5 w-3.5 text-[#0F766E] shrink-0" aria-hidden="true" />
                <span>Gulberg III, Lahore, Pakistan</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="h-3.5 w-3.5 text-[#0F766E] shrink-0" aria-hidden="true" />
                <span className="font-mono-num">+92 300 000 1122 (Demo)</span>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="h-3.5 w-3.5 text-[#0F766E] shrink-0" aria-hidden="true" />
                <span>support@apnabazaar.pk</span>
              </p>
            </div>
          </div>

          {/* Shop Links */}
          <div>
            <h3 className="text-sm font-bold text-[#18181B]">
              {lang === 'ur' ? 'خریداری' : 'Marketplace'}
            </h3>
            <ul className="mt-3 space-y-2.5 text-sm text-[#52525B]">
              <li>
                <Link to="/shop" className="hover:text-[#0F766E] transition-colors">
                  {t('navShop')}
                </Link>
              </li>
              <li>
                <Link to="/category/womens-fashion" className="hover:text-[#0F766E] transition-colors">
                  {lang === 'ur' ? 'خواتین کا فیشن' : "Women's Fashion"}
                </Link>
              </li>
              <li>
                <Link to="/category/mens-fashion" className="hover:text-[#0F766E] transition-colors">
                  {lang === 'ur' ? 'مردوں کا فیشن' : "Men's Fashion"}
                </Link>
              </li>
              <li>
                <Link to="/category/electronics" className="hover:text-[#0F766E] transition-colors">
                  {lang === 'ur' ? 'الیکٹرانکس' : 'Electronics'}
                </Link>
              </li>
              <li>
                <Link to="/category/home-kitchen" className="hover:text-[#0F766E] transition-colors">
                  {lang === 'ur' ? 'گھر اور کچن' : 'Home & Kitchen'}
                </Link>
              </li>
            </ul>
          </div>

          {/* Partner & Tools */}
          <div>
            <h3 className="text-sm font-bold text-[#18181B]">
              {lang === 'ur' ? 'شراکت داری اور ٹولز' : 'Partners & Tools'}
            </h3>
            <ul className="mt-3 space-y-2.5 text-sm text-[#52525B]">
              <li>
                <Link to="/reseller" className="hover:text-[#0F766E] transition-colors">
                  {t('resellerBannerCta')}
                </Link>
              </li>
              <li>
                <Link to="/reseller/dashboard" className="hover:text-[#0F766E] transition-colors">
                  {t('resellerDashboardCta')}
                </Link>
              </li>
              <li>
                <Link to="/supplier" className="hover:text-[#0F766E] transition-colors">
                  {t('footerSupplier')}
                </Link>
              </li>
              <li>
                <Link to="/track-order" className="hover:text-[#0F766E] transition-colors">
                  {t('navTrack')}
                </Link>
              </li>
              <li>
                <Link to="/admin" className="hover:text-[#0F766E] transition-colors">
                  {t('footerAdmin')}
                </Link>
              </li>
            </ul>
          </div>

          {/* Company & Policies */}
          <div>
            <h3 className="text-sm font-bold text-[#18181B]">
              {lang === 'ur' ? 'معلومات اور پالیسیاں' : 'Company & Policies'}
            </h3>
            <ul className="mt-3 space-y-2.5 text-sm text-[#52525B]">
              <li>
                <Link to="/about" className="hover:text-[#0F766E] transition-colors">
                  {t('footerAbout')}
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#0F766E] transition-colors">
                  {t('footerContact')}
                </Link>
              </li>
              <li>
                <Link to="/blog" className="hover:text-[#0F766E] transition-colors">
                  {t('footerBlog')}
                </Link>
              </li>
              <li>
                <Link to="/returns" className="hover:text-[#0F766E] transition-colors">
                  {t('footerReturns')}
                </Link>
              </li>
              <li>
                <Link to="/terms" className="hover:text-[#0F766E] transition-colors">
                  {t('footerTerms')}
                </Link>
              </li>
              <li>
                <Link to="/privacy" className="hover:text-[#0F766E] transition-colors">
                  {t('footerPrivacy')}
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-black/[0.06] pt-6 text-xs text-[#52525B] sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} ApnaBazaar Pakistan. All rights reserved.</p>
          <p className="font-medium text-[#0F766E]">{t('footerDemoBadge')}</p>
        </div>
      </div>
    </footer>
  );
}
