import { useState } from 'react';
import { Copy, Share2, TrendingUp, Wallet, X } from 'lucide-react';
import { Breadcrumb } from '../components/common/Breadcrumb';
import { LabeledImage } from '../components/common/LabeledImage';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { useStore } from '../context/StoreContext';
import { useToast } from '../context/ToastContext';
import { SAMPLE_RESELLER_ORDERS } from '../data/orders';
import { formatPKR } from '../data/translations';
import { Product } from '../types';

export function ResellerDashboardPage() {
  const { lang } = useLanguage();
  const { products } = useStore();
  const { user } = useAuth();
  const { showToast } = useToast();

  const [search, setSearch] = useState('');
  const [customMargins, setCustomMargins] = useState<Record<string, number>>({});
  const [shareModalProduct, setShareModalProduct] = useState<Product | null>(null);

  const filteredCatalog = products
    .filter((p) => {
      const q = search.toLowerCase();
      return p.nameEn.toLowerCase().includes(q) || p.sku.toLowerCase().includes(q);
    })
    .slice(0, 8);

  const getMargin = (p: Product) => customMargins[p.id] ?? p.resellerMargin;

  const copyWhatsAppPitch = async (p: Product) => {
    const resalePrice = p.price + getMargin(p);
    const name = lang === 'ur' ? p.nameUr : p.nameEn;
    const message = `*${name}*\nPrice: ${formatPKR(resalePrice, lang)} (Cash on Delivery across Pakistan)\nAvailable Sizes: ${p.sizes.join(', ')}\nDM to order now!`;

    try {
      if (navigator.clipboard) {
        await navigator.clipboard.writeText(message);
      }
      showToast(
        lang === 'ur'
          ? 'واٹس ایپ پیغام کاپی ہو گیا!'
          : 'Product share text copied for WhatsApp!',
        'success'
      );
    } catch {
      showToast('Share preview ready', 'info');
    }
    setShareModalProduct(p);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-8">
      <Breadcrumb
        items={[
          { label: lang === 'ur' ? 'ری سیلر' : 'Reseller', to: '/reseller' },
          { label: lang === 'ur' ? 'ڈیش بورڈ' : 'Dashboard' },
        ]}
      />

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-[#F97316]">
            Sample Data · Demo Reseller Workspace
          </p>
          <h1 className="mt-1 font-display text-2xl sm:text-3xl font-extrabold text-[#18181B]">
            {user?.resellerStoreName || 'Sara Closet PK'} — Dashboard
          </h1>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: 'Total Earnings (Sample)', value: 'PKR 28,450', icon: Wallet, accent: 'text-[#0F766E]' },
          { label: 'Pending COD Payout', value: 'PKR 4,950', icon: TrendingUp, accent: 'text-[#F97316]' },
          { label: 'Orders Delivered', value: '42', icon: Share2, accent: 'text-[#18181B]' },
          { label: 'Avg. Margin / Order', value: 'PKR 585', icon: Copy, accent: 'text-[#0F766E]' },
        ].map((kpi) => (
          <div
            key={kpi.label}
            className="rounded-2xl border border-black/[0.06] bg-white p-5 shadow-xs"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-[#52525B]">{kpi.label}</span>
              <kpi.icon className={`h-4 w-4 ${kpi.accent}`} aria-hidden="true" />
            </div>
            <p className={`mt-2 text-2xl font-extrabold tabular-nums ${kpi.accent}`}>
              {kpi.value}
            </p>
          </div>
        ))}
      </div>

      {/* Share Product Catalog */}
      <section className="rounded-3xl border border-black/[0.06] bg-white p-6 shadow-xs space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-lg font-bold text-[#18181B]">
              {lang === 'ur' ? 'شیئر ایبل ری سیلر کیٹلاگ' : 'Quick Share Product Catalog'}
            </h2>
            <p className="text-xs text-[#52525B]">
              Adjust your PKR profit margin and click Share Product to copy a ready-to-send WhatsApp listing.
            </p>
          </div>
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Filter catalog..."
            aria-label="Filter reseller catalog"
            className="h-10 w-full sm:w-64 rounded-xl border border-black/10 bg-[#FAFAF7] px-3.5 text-xs"
          />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {filteredCatalog.map((p) => {
            const margin = getMargin(p);
            const resaleTotal = p.price + margin;
            return (
              <div
                key={p.id}
                className="flex flex-col rounded-2xl border border-black/[0.06] bg-[#FAFAF7] overflow-hidden"
              >
                <div className="aspect-[4/3]">
                  <LabeledImage
                    imageUrl={p.imageUrl}
                    placeholder={p.imagePlaceholder}
                    category={p.category}
                    alt={p.nameEn}
                    compact
                    className="h-full w-full"
                  />
                </div>
                <div className="p-4 flex-1 flex flex-col gap-2">
                  <h3 className="text-sm font-bold text-[#18181B] line-clamp-1">
                    {lang === 'ur' ? p.nameUr : p.nameEn}
                  </h3>
                  <div className="text-xs text-[#52525B] tabular-nums">
                    Wholesale: <strong className="text-[#18181B]">{formatPKR(p.price, lang)}</strong>
                  </div>

                  <label className="flex items-center justify-between gap-2 text-xs">
                    <span className="text-[#52525B]">Margin (PKR):</span>
                    <input
                      type="number"
                      min={50}
                      max={5000}
                      step={50}
                      value={margin}
                      onChange={(e) =>
                        setCustomMargins((prev) => ({
                          ...prev,
                          [p.id]: Math.max(0, Number(e.target.value)),
                        }))
                      }
                      className="h-8 w-24 rounded-lg border border-black/10 bg-white px-2 text-end font-mono-num font-bold text-[#0F766E]"
                    />
                  </label>

                  <div className="text-xs font-semibold text-[#F97316] tabular-nums">
                    Customer Price: {formatPKR(resaleTotal, lang)}
                  </div>

                  <button
                    type="button"
                    onClick={() => copyWhatsAppPitch(p)}
                    className="mt-auto inline-flex h-10 w-full items-center justify-center gap-1.5 rounded-xl bg-[#0F766E] px-3 text-xs font-semibold text-white hover:bg-[#115E59]"
                  >
                    <Share2 className="h-3.5 w-3.5" />
                    <span>{lang === 'ur' ? 'پروڈکٹ شیئر کریں' : 'Share Product'}</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Sample Reseller Orders Table */}
      <section className="rounded-3xl border border-black/[0.06] bg-white p-6 shadow-xs">
        <h2 className="font-display text-lg font-bold text-[#18181B] mb-4">
          {lang === 'ur' ? 'حالیہ ری سیلر آرڈرز (نمونہ)' : 'Recent Reseller Orders (Sample Data)'}
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-black/[0.06] text-xs uppercase text-[#52525B]">
              <tr>
                <th className="py-3 pe-4">Order ID</th>
                <th className="py-3 pe-4">Product</th>
                <th className="py-3 pe-4">City</th>
                <th className="py-3 pe-4">Resale Price</th>
                <th className="py-3 pe-4">Your Margin</th>
                <th className="py-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-black/[0.06]">
              {SAMPLE_RESELLER_ORDERS.map((row) => (
                <tr key={row.id}>
                  <td className="py-3 pe-4 font-mono-num font-semibold">{row.id}</td>
                  <td className="py-3 pe-4 font-medium text-[#18181B]">{row.productName}</td>
                  <td className="py-3 pe-4 text-[#52525B]">{row.customerCity}</td>
                  <td className="py-3 pe-4 tabular-nums">{formatPKR(row.resalePrice, lang)}</td>
                  <td className="py-3 pe-4 font-bold text-[#0F766E] tabular-nums">
                    +{formatPKR(row.marginEarned, lang)}
                  </td>
                  <td className="py-3">
                    <span className="rounded-md bg-[#FAFAF7] border border-black/10 px-2.5 py-1 text-xs font-semibold">
                      {row.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Share Preview Modal */}
      {shareModalProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs">
          <div className="w-full max-w-md rounded-3xl bg-white p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-[#18181B]">WhatsApp / Social Share Preview</h3>
              <button
                type="button"
                onClick={() => setShareModalProduct(null)}
                aria-label="Close share modal"
                className="flex h-8 w-8 items-center justify-center rounded-lg hover:bg-zinc-100"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="rounded-2xl bg-[#FAFAF7] p-4 text-xs leading-relaxed text-[#18181B] whitespace-pre-line border border-black/[0.06]">
              {`*${shareModalProduct.nameEn}*\nPrice: ${formatPKR(
                shareModalProduct.price + getMargin(shareModalProduct),
                lang
              )} (Cash on Delivery across Pakistan)\nAvailable Sizes: ${shareModalProduct.sizes.join(
                ', '
              )}\nDM to order now!`}
            </div>
            <button
              type="button"
              onClick={() => setShareModalProduct(null)}
              className="h-10 w-full rounded-xl bg-[#0F766E] text-xs font-semibold text-white"
            >
              Done
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
