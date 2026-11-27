import { Link } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';

interface LogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

export function Logo({ className = '', size = 'md' }: LogoProps) {
  const { lang } = useLanguage();

  const sizeClass =
    size === 'sm'
      ? 'text-lg'
      : size === 'lg'
        ? 'text-2xl sm:text-3xl'
        : 'text-xl sm:text-2xl';

  return (
    <Link
      to="/"
      className={`inline-flex items-center gap-2 font-display font-extrabold tracking-tight whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0F766E] rounded-md ${sizeClass} ${className}`}
      aria-label="ApnaBazaar Home"
    >
      <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-[#0F766E] text-white text-sm font-bold shadow-xs">
        {lang === 'ur' ? 'ا' : 'A'}
      </span>
      <span>
        <span className="text-[#0F766E]">{lang === 'ur' ? 'اپنا' : 'Apna'}</span>
        <span className="text-[#F97316]">{lang === 'ur' ? 'بازار' : 'Bazaar'}</span>
      </span>
    </Link>
  );
}
