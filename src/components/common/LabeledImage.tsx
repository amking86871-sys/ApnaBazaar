import { useState } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { CategorySlug, ImagePlaceholderMeta } from '../../types';
import { ProductIllustration } from './ProductIllustration';

interface LabeledImageProps {
  imageUrl?: string;
  focalClass?: string;
  placeholder: ImagePlaceholderMeta;
  category?: CategorySlug;
  alt: string;
  className?: string;
  compact?: boolean;
}

export function LabeledImage({
  imageUrl,
  focalClass = 'object-cover',
  placeholder,
  category,
  alt,
  className = '',
}: LabeledImageProps) {
  const { lang } = useLanguage();
  const [imgError, setImgError] = useState(false);

  const hasValidImage = Boolean(imageUrl && imageUrl.trim().length > 0 && !imgError);
  const label = lang === 'ur' ? placeholder.labelUr : placeholder.labelEn;

  if (hasValidImage) {
    return (
      <div
        className={`relative overflow-hidden bg-[#F2F1EB] ${className}`}
        data-placeholder-slot={placeholder.code}
        data-replace-path={placeholder.replacePath}
      >
        <img
          src={imageUrl}
          alt={alt}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setImgError(true)}
          className={`h-full w-full transition-transform duration-300 group-hover:scale-[1.03] ${focalClass}`}
        />
        <span className="pointer-events-none absolute bottom-2 end-2 rounded-md bg-black/50 px-1.5 py-0.5 text-[10px] font-mono-num text-white/90 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
          {placeholder.code}
        </span>
      </div>
    );
  }

  return (
    <div
      className={`relative overflow-hidden bg-[#F5F3EC] ${className}`}
      role="img"
      aria-label={`${alt} — ${label}`}
      data-placeholder-slot={placeholder.code}
      data-replace-path={placeholder.replacePath}
    >
      <ProductIllustration
        category={category}
        sku={placeholder.code}
        title={label}
        className="transition-transform duration-300 group-hover:scale-[1.03]"
      />
      <span className="pointer-events-none absolute bottom-2 end-2 rounded-md bg-black/50 px-1.5 py-0.5 text-[10px] font-mono-num text-white/90 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
        {placeholder.code}
      </span>
    </div>
  );
}
