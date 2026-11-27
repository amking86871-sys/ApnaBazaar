import { CategorySlug } from '../../types';

interface ProductIllustrationProps {
  category?: CategorySlug;
  sku?: string;
  title?: string;
  className?: string;
}

export function ProductIllustration({
  category,
  sku = '',
  className = '',
}: ProductIllustrationProps) {
  const baseSku = sku.replace(/-\d{2}$/, '');

  // Beauty — specific per product
  if (baseSku === 'AB-BT-03') {
    return (
      <svg viewBox="0 0 400 300" className={`h-full w-full ${className}`} role="img" aria-label="Matte Lip Tint Trio">
        <defs>
          <linearGradient id="lipBg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FFF1F2" />
            <stop offset="100%" stopColor="#FFE4E6" />
          </linearGradient>
        </defs>
        <rect width="400" height="300" fill="url(#lipBg)" />
        <rect x="75" y="218" width="250" height="44" rx="8" fill="#F3D7DB" />
        {[
          { x: 120, color: '#9F1239', label: 'CRIMSON' },
          { x: 185, color: '#BE4B5E', label: 'ROSE' },
          { x: 250, color: '#8C4A32', label: 'CHAI' },
        ].map((tube) => (
          <g key={tube.label}>
            <rect x={tube.x} y="108" width="34" height="114" rx="7" fill={tube.color} />
            <rect x={tube.x + 5} y="75" width="24" height="34" rx="4" fill="#18181B" />
            <rect x={tube.x + 6} y="128" width="22" height="54" rx="3" fill="#FAFAF7" opacity="0.92" />
            <text x={tube.x + 17} y="158" textAnchor="middle" fontSize="6" fontWeight="700" fill="#18181B" fontFamily="sans-serif">
              {tube.label}
            </text>
          </g>
        ))}
        <text x="18" y="282" fontSize="10" fill="#881337" fontFamily="monospace">{sku}</text>
      </svg>
    );
  }

  if (baseSku === 'AB-BT-04') {
    return (
      <svg viewBox="0 0 400 300" className={`h-full w-full ${className}`} role="img" aria-label="Amla & Rosemary Hair Oil">
        <defs>
          <linearGradient id="oilBg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#ECFDF5" />
            <stop offset="100%" stopColor="#D1FAE5" />
          </linearGradient>
        </defs>
        <rect width="400" height="300" fill="url(#oilBg)" />
        <rect x="85" y="218" width="230" height="44" rx="8" fill="#B7E4CE" />
        <rect x="160" y="96" width="80" height="126" rx="16" fill="#065F46" />
        <rect x="184" y="72" width="32" height="24" rx="4" fill="#D97706" />
        <rect x="172" y="126" width="56" height="68" rx="6" fill="#FAFAF7" />
        <text x="200" y="154" textAnchor="middle" fontSize="9" fontWeight="800" fill="#065F46" fontFamily="sans-serif">
          AMLA
        </text>
        <text x="200" y="168" textAnchor="middle" fontSize="7" fill="#52525B" fontFamily="sans-serif">
          HERBAL OIL
        </text>
        <ellipse cx="122" cy="190" rx="22" ry="10" transform="rotate(-30 122 190)" fill="#0F766E" opacity="0.6" />
        <ellipse cx="278" cy="188" rx="22" ry="10" transform="rotate(30 278 188)" fill="#0F766E" opacity="0.6" />
        <text x="18" y="282" fontSize="10" fill="#065F46" fontFamily="monospace">{sku}</text>
      </svg>
    );
  }

  if (baseSku === 'AB-BT-05' || baseSku === 'AB-BT-02') {
    return (
      <svg viewBox="0 0 400 300" className={`h-full w-full ${className}`} role="img" aria-label="Skincare Mist & Sunscreen">
        <defs>
          <linearGradient id="mistBg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FFF7ED" />
            <stop offset="100%" stopColor="#FDE8D7" />
          </linearGradient>
        </defs>
        <rect width="400" height="300" fill="url(#mistBg)" />
        <rect x="85" y="218" width="230" height="44" rx="8" fill="#EBD2BE" />
        <rect x="158" y="102" width="84" height="120" rx="18" fill="#FFFFFF" stroke="#E5E7EB" strokeWidth="2" />
        <rect x="182" y="74" width="36" height="28" rx="4" fill="#F97316" />
        <rect x="170" y="132" width="60" height="56" rx="5" fill="#0F766E" />
        <text x="200" y="157" textAnchor="middle" fontSize="9" fontWeight="700" fill="#FFFFFF" fontFamily="sans-serif">
          {baseSku === 'AB-BT-02' ? 'SPF 50+' : 'ROSE MIST'}
        </text>
        <text x="200" y="172" textAnchor="middle" fontSize="7" fill="#CCFBF1" fontFamily="sans-serif">
          APNABAZAAR
        </text>
        <text x="18" y="282" fontSize="10" fill="#9A3412" fontFamily="monospace">{sku}</text>
      </svg>
    );
  }

  // Jewellery variations
  if (baseSku === 'AB-JW-02') {
    return (
      <svg viewBox="0 0 400 300" className={`h-full w-full ${className}`} role="img" aria-label="22K Gold-Plated Bangles">
        <rect width="400" height="300" fill="#FBF5E6" />
        <rect x="75" y="212" width="250" height="46" rx="10" fill="#E9DCC0" />
        {[0, 1, 2, 3, 4].map((i) => (
          <ellipse
            key={i}
            cx={165 + i * 16}
            cy={158 + (i % 2) * 4}
            rx="48"
            ry="58"
            fill="none"
            stroke={i % 2 === 0 ? '#D97706' : '#F59E0B'}
            strokeWidth="8"
          />
        ))}
        <text x="18" y="282" fontSize="10" fill="#785A3A" fontFamily="monospace">{sku}</text>
      </svg>
    );
  }

  if (baseSku === 'AB-JW-03' || baseSku === 'AB-JW-04') {
    return (
      <svg viewBox="0 0 400 300" className={`h-full w-full ${className}`} role="img" aria-label="Pendant & Bridal Choker">
        <rect width="400" height="300" fill="#F9F3EB" />
        <path d="M125 235 L155 85 Q200 72 245 85 L275 235 Z" fill="#FFFFFF" stroke="#E5DEC9" strokeWidth="2" />
        <path d="M150 110 Q200 185 250 110" fill="none" stroke="#D97706" strokeWidth="4" />
        <polygon points="200,152 214,170 200,190 186,170" fill="#0F766E" stroke="#F59E0B" strokeWidth="3" />
        <circle cx="180" cy="156" r="4" fill="#FFFFFF" stroke="#D97706" strokeWidth="1" />
        <circle cx="220" cy="156" r="4" fill="#FFFFFF" stroke="#D97706" strokeWidth="1" />
        <text x="18" y="282" fontSize="10" fill="#785A3A" fontFamily="monospace">{sku}</text>
      </svg>
    );
  }

  // Footwear variations
  if (baseSku === 'AB-SH-02') {
    return (
      <svg viewBox="0 0 400 300" className={`h-full w-full ${className}`} role="img" aria-label="Peshawari Chappal">
        <rect width="400" height="300" fill="#F5EFE6" />
        <rect x="65" y="212" width="270" height="48" rx="8" fill="#DFD3C0" />
        <path d="M95 190 Q120 155 185 162 L292 152 Q315 165 300 198 L108 205 Z" fill="#9A5B25" />
        <path d="M155 160 L215 125 L265 155" fill="none" stroke="#7C3F11" strokeWidth="16" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="132" y="156" width="14" height="18" rx="3" fill="#F59E0B" />
        <path d="M105 204 L296 198 L292 212 L108 214 Z" fill="#18181B" />
        <text x="18" y="282" fontSize="10" fill="#785A3A" fontFamily="monospace">{sku}</text>
      </svg>
    );
  }

  if (baseSku === 'AB-SH-03') {
    return (
      <svg viewBox="0 0 400 300" className={`h-full w-full ${className}`} role="img" aria-label="Running Sneakers">
        <rect width="400" height="300" fill="#EFF7F6" />
        <rect x="65" y="214" width="270" height="44" rx="8" fill="#D4E5E2" />
        <path d="M95 190 L118 135 L168 152 Q225 140 296 172 Q314 185 304 202 L102 204 Z" fill="#0F766E" />
        <path d="M98 200 L306 198 L302 214 L100 214 Z" fill="#FFFFFF" />
        <path d="M150 175 L235 168" stroke="#F97316" strokeWidth="6" strokeLinecap="round" />
        <text x="18" y="282" fontSize="10" fill="#0F766E" fontFamily="monospace">{sku}</text>
      </svg>
    );
  }

  // Electronics variations (Power Bank / GaN Charger / Ring Light)
  if (baseSku === 'AB-EL-03' || baseSku === 'AB-EL-04') {
    return (
      <svg viewBox="0 0 400 300" className={`h-full w-full ${className}`} role="img" aria-label="Power Bank & Fast Charger">
        <rect width="400" height="300" fill="#F1F4FA" />
        <rect x="75" y="215" width="250" height="45" rx="8" fill="#DCE2F0" />
        <rect x="135" y="92" width="130" height="128" rx="16" fill="#1E293B" />
        <rect x="155" y="114" width="90" height="38" rx="6" fill="#0F172A" />
        <text x="200" y="138" textAnchor="middle" fontSize="14" fontWeight="700" fill="#14B8A6" fontFamily="monospace">
          {baseSku === 'AB-EL-03' ? '100%' : '35W PD'}
        </text>
        <rect x="165" y="180" width="26" height="10" rx="3" fill="#F97316" />
        <rect x="206" y="180" width="26" height="10" rx="3" fill="#94A3B8" />
        <text x="18" y="282" fontSize="10" fill="#1E3A8A" fontFamily="monospace">{sku}</text>
      </svg>
    );
  }

  if (baseSku === 'AB-EL-05') {
    return (
      <svg viewBox="0 0 400 300" className={`h-full w-full ${className}`} role="img" aria-label="Studio Ring Light">
        <rect width="400" height="300" fill="#FFF7ED" />
        <line x1="200" y1="185" x2="200" y2="270" stroke="#18181B" strokeWidth="8" />
        <line x1="200" y1="228" x2="145" y2="275" stroke="#18181B" strokeWidth="6" strokeLinecap="round" />
        <line x1="200" y1="228" x2="255" y2="275" stroke="#18181B" strokeWidth="6" strokeLinecap="round" />
        <circle cx="200" cy="115" r="68" fill="none" stroke="#FFFFFF" strokeWidth="18" />
        <circle cx="200" cy="115" r="68" fill="none" stroke="#F97316" strokeWidth="3" opacity="0.45" />
        <rect x="184" y="90" width="32" height="52" rx="6" fill="#18181B" />
        <text x="18" y="282" fontSize="10" fill="#9A3412" fontFamily="monospace">{sku}</text>
      </svg>
    );
  }

  // Home & Kitchen variations (Karahi / Bedsheet / Spice Rack)
  if (baseSku === 'AB-HK-01') {
    return (
      <svg viewBox="0 0 400 300" className={`h-full w-full ${className}`} role="img" aria-label="Granite Non-Stick Karahi">
        <rect width="400" height="300" fill="#EFF7F3" />
        <rect x="75" y="215" width="250" height="45" rx="8" fill="#D7E8DF" />
        <path d="M105 145 Q200 225 295 145 Z" fill="#334155" />
        <path d="M112 145 Q200 105 288 145 Z" fill="#CBD5E1" opacity="0.55" />
        <circle cx="200" cy="114" r="9" fill="#0F766E" />
        <rect x="82" y="138" width="24" height="10" rx="5" fill="#1E293B" />
        <rect x="294" y="138" width="24" height="10" rx="5" fill="#1E293B" />
        <text x="18" y="282" fontSize="10" fill="#065F46" fontFamily="monospace">{sku}</text>
      </svg>
    );
  }

  if (baseSku === 'AB-HK-03' || baseSku === 'AB-HK-04') {
    return (
      <svg viewBox="0 0 400 300" className={`h-full w-full ${className}`} role="img" aria-label="Home Textiles & Spice Jars">
        <rect width="400" height="300" fill="#F7F4EE" />
        <rect x="80" y="140" width="240" height="80" rx="12" fill="#0F766E" />
        <rect x="92" y="110" width="96" height="44" rx="10" fill="#FFFFFF" stroke="#E5E0D5" strokeWidth="2" />
        <rect x="212" y="110" width="96" height="44" rx="10" fill="#FFFFFF" stroke="#E5E0D5" strokeWidth="2" />
        <rect x="80" y="175" width="240" height="14" fill="#F97316" opacity="0.85" />
        <text x="18" y="282" fontSize="10" fill="#785A3A" fontFamily="monospace">{sku}</text>
      </svg>
    );
  }

  if (category === 'beauty') {
    return (
      <svg viewBox="0 0 400 300" className={`h-full w-full ${className}`} role="img" aria-label="Beauty & Skincare studio illustration">
        <defs>
          <linearGradient id="beautyBg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FDF4F5" />
            <stop offset="100%" stopColor="#F5E4E8" />
          </linearGradient>
          <linearGradient id="amberGlass" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#92400E" />
            <stop offset="45%" stopColor="#D97706" />
            <stop offset="100%" stopColor="#78350F" />
          </linearGradient>
          <linearGradient id="stonePedestal" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#EAE5DC" />
            <stop offset="100%" stopColor="#D6CFC2" />
          </linearGradient>
        </defs>
        <rect width="400" height="300" fill="url(#beautyBg)" />
        <polygon points="0,0 160,0 260,300 40,300" fill="#FFFFFF" opacity="0.35" />
        <rect x="85" y="215" width="230" height="55" rx="6" fill="url(#stonePedestal)" />
        <rect x="85" y="215" width="230" height="8" rx="3" fill="#F5F2EB" />
        <path d="M85 215 Q70 155 105 95" stroke="#0F766E" strokeWidth="2.5" fill="none" opacity="0.7" />
        <ellipse cx="83" cy="145" rx="14" ry="8" transform="rotate(-35 83 145)" fill="#0F766E" opacity="0.55" />
        <ellipse cx="104" cy="122" rx="13" ry="7" transform="rotate(25 104 122)" fill="#14B8A6" opacity="0.45" />
        <rect x="165" y="118" width="66" height="102" rx="12" fill="url(#amberGlass)" />
        <rect x="171" y="142" width="54" height="56" rx="4" fill="#FAFAF7" />
        <text x="198" y="164" textAnchor="middle" fontSize="9" fontWeight="700" fill="#0F766E" fontFamily="sans-serif">
          APNA
        </text>
        <text x="198" y="177" textAnchor="middle" fontSize="7" fill="#52525B" fontFamily="sans-serif">
          VIT-C SERUM
        </text>
        <rect x="184" y="102" width="28" height="18" rx="3" fill="#18181B" />
        <path d="M190 102 L190 80 Q198 70 206 80 L206 102 Z" fill="#27272A" />
        <rect x="245" y="145" width="44" height="75" rx="8" fill="#0F766E" />
        <rect x="251" y="158" width="32" height="38" rx="3" fill="#FAFAF7" opacity="0.95" />
        <text x="267" y="175" textAnchor="middle" fontSize="7" fontWeight="700" fill="#0F766E" fontFamily="sans-serif">
          GLOW
        </text>
        <rect x="256" y="218" width="22" height="10" rx="2" fill="#F97316" />
        {sku && (
          <text x="18" y="282" fontSize="10" fill="#71717A" fontFamily="monospace">
            {sku}
          </text>
        )}
      </svg>
    );
  }

  if (category === 'jewellery') {
    return (
      <svg viewBox="0 0 400 300" className={`h-full w-full ${className}`} role="img" aria-label="Artisan Jewellery studio illustration">
        <defs>
          <linearGradient id="jewelBg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FEF8EA" />
            <stop offset="100%" stopColor="#F6E9CB" />
          </linearGradient>
          <linearGradient id="goldGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#F59E0B" />
            <stop offset="50%" stopColor="#D97706" />
            <stop offset="100%" stopColor="#92400E" />
          </linearGradient>
        </defs>
        <rect width="400" height="300" fill="url(#jewelBg)" />
        <rect x="70" y="205" width="260" height="65" rx="10" fill="#E8DEC8" />
        <path d="M120 205 L135 120 Q200 100 265 120 L280 205 Z" fill="#FAFAF7" stroke="#E2D6BD" strokeWidth="2" />
        {[158, 242].map((cx, idx) => (
          <g key={idx}>
            <circle cx={cx} cy="110" r="14" fill="url(#goldGrad)" />
            <circle cx={cx} cy="110" r="6" fill="#0F766E" />
            <path d={`M${cx - 22} 165 Q${cx} 122 ${cx + 22} 165 Z`} fill="url(#goldGrad)" />
            {[-15, -7, 0, 7, 15].map((dx) => (
              <circle key={dx} cx={cx + dx} cy="171" r="3.3" fill="#FFFFFF" stroke="#D97706" strokeWidth="0.8" />
            ))}
          </g>
        ))}
        <ellipse cx="200" cy="222" rx="46" ry="15" fill="none" stroke="url(#goldGrad)" strokeWidth="9" />
        <polygon points="200,138 210,152 200,166 190,152" fill="#0F766E" stroke="#D97706" strokeWidth="2.5" />
        {sku && (
          <text x="18" y="282" fontSize="10" fill="#785A3A" fontFamily="monospace">
            {sku}
          </text>
        )}
      </svg>
    );
  }

  if (category === 'shoes') {
    return (
      <svg viewBox="0 0 400 300" className={`h-full w-full ${className}`} role="img" aria-label="Handcrafted Footwear studio illustration">
        <defs>
          <linearGradient id="shoeBg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#F6F3EC" />
            <stop offset="100%" stopColor="#E9E2D4" />
          </linearGradient>
        </defs>
        <rect width="400" height="300" fill="url(#shoeBg)" />
        <rect x="65" y="210" width="270" height="52" rx="8" fill="#DCD3C1" />
        <path d="M95 190 Q110 140 165 152 Q215 162 275 148 Q315 138 308 178 Q295 205 220 205 L115 205 Q92 205 95 190 Z" fill="#0F766E" />
        <path d="M108 205 L292 205 L286 214 L112 214 Z" fill="#78350F" />
        <path d="M235 168 Q265 156 290 165" stroke="#FBBF24" strokeWidth="3" fill="none" strokeLinecap="round" />
        <circle cx="255" cy="175" r="3" fill="#F97316" />
        {sku && (
          <text x="18" y="282" fontSize="10" fill="#785A3A" fontFamily="monospace">
            {sku}
          </text>
        )}
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 400 300" className={`h-full w-full ${className}`} role="img" aria-label="ApnaBazaar editorial illustration">
      <defs>
        <linearGradient id="genBg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#EFF7F6" />
          <stop offset="100%" stopColor="#E1F0ED" />
        </linearGradient>
      </defs>
      <rect width="400" height="300" fill="url(#genBg)" />
      <circle cx="200" cy="140" r="64" fill="#0F766E" opacity="0.12" />
      <rect x="135" y="105" width="130" height="90" rx="14" fill="#FFFFFF" stroke="#0F766E" strokeWidth="2" />
      <path d="M165 105 L165 92 Q200 72 235 92 L235 105" fill="none" stroke="#F97316" strokeWidth="4" strokeLinecap="round" />
      <text x="200" y="156" textAnchor="middle" fontSize="16" fontWeight="800" fill="#0F766E" fontFamily="sans-serif">
        ApnaBazaar
      </text>
      {sku && (
        <text x="18" y="282" fontSize="10" fill="#52525B" fontFamily="monospace">
          {sku}
        </text>
      )}
    </svg>
  );
}
