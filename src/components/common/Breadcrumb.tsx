import { ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';

export interface BreadcrumbItem {
  label: string;
  to?: string;
}

export function Breadcrumb({ items }: { items: BreadcrumbItem[] }) {
  const { t, dir } = useLanguage();

  return (
    <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-1.5 text-xs text-[#52525B]">
      <Link to="/" className="hover:text-[#0F766E] transition-colors">
        {t('navHome')}
      </Link>
      {items.map((item, idx) => (
        <span key={idx} className="inline-flex items-center gap-1.5">
          <ChevronRight
            className={`h-3.5 w-3.5 opacity-60 ${dir === 'rtl' ? 'rotate-180' : ''}`}
            aria-hidden="true"
          />
          {item.to ? (
            <Link to={item.to} className="hover:text-[#0F766E] transition-colors">
              {item.label}
            </Link>
          ) : (
            <span className="font-medium text-[#18181B] truncate max-w-[220px]">{item.label}</span>
          )}
        </span>
      ))}
    </nav>
  );
}
