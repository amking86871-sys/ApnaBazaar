import React, { useState } from 'react';
import { BarChart3, Edit3, Package, Plus, ShoppingCart, Trash2, X } from 'lucide-react';
import { Breadcrumb } from '../components/common/Breadcrumb';
import { useLanguage } from '../context/LanguageContext';
import { useStore } from '../context/StoreContext';
import { useToast } from '../context/ToastContext';
import { CATEGORIES } from '../data/categories';
import { SAMPLE_MONTHLY_SALES } from '../data/orders';
import { formatPKR } from '../data/translations';
import { CategorySlug, OrderStatus, Product } from '../types';

export function AdminPage() {
  const { lang } = useLanguage();
  const { products, orders, addProduct, updateProduct, deleteProduct, updateOrderStatus } =
    useStore();
  const { showToast } = useToast();

  const [tab, setTab] = useState<'analytics' | 'products' | 'orders'>('analytics');
  const [prodSearch, setProdSearch] = useState('');

  // Modal state for Add / Edit Product
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formNameEn, setFormNameEn] = useState('');
  const [formNameUr, setFormNameUr] = useState('');
  const [formCategory, setFormCategory] = useState<CategorySlug>('womens-fashion');
  const [formPrice, setFormPrice] = useState(2500);
  const [formOriginalPrice, setFormOriginalPrice] = useState(3200);
  const [formStock, setFormStock] = useState(25);
  const [formMargin, setFormMargin] = useState(400);
  const [formDesc, setFormDesc] = useState('');

  const openAddModal = () => {
    setEditingId(null);
    setFormNameEn('');
    setFormNameUr('');
    setFormCategory('womens-fashion');
    setFormPrice(2500);
    setFormOriginalPrice(3200);
    setFormStock(25);
    setFormMargin(400);
    setFormDesc('Quality product sourced from verified Pakistani supplier.');
    setModalOpen(true);
  };

  const openEditModal = (p: Product) => {
    setEditingId(p.id);
    setFormNameEn(p.nameEn);
    setFormNameUr(p.nameUr);
    setFormCategory(p.category);
    setFormPrice(p.price);
    setFormOriginalPrice(p.originalPrice);
    setFormStock(p.stock);
    setFormMargin(p.resellerMargin);
    setFormDesc(p.descriptionEn);
    setModalOpen(true);
  };

  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formNameEn.trim()) {
      showToast('Product name is required', 'error');
      return;
    }
    const orig = Math.max(formOriginalPrice, formPrice);
    const discountPercent = orig > formPrice ? Math.round(((orig - formPrice) / orig) * 100) : 0;

    if (editingId) {
      const existing = products.find((p) => p.id === editingId);
      if (existing) {
        updateProduct({
          ...existing,
          nameEn: formNameEn.trim(),
          nameUr: formNameUr.trim() || formNameEn.trim(),
          category: formCategory,
          price: formPrice,
          originalPrice: orig,
          discountPercent,
          stock: formStock,
          resellerMargin: formMargin,
          descriptionEn: formDesc.trim() || existing.descriptionEn,
        });
        showToast('Product updated', 'success');
      }
    } else {
      const newId = `p-${Date.now()}`;
      const sku = `AB-NEW-${Math.floor(10 + Math.random() * 89)}`;
      addProduct({
        id: newId,
        slug: `${sku.toLowerCase()}-${formNameEn.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`,
        sku,
        nameEn: formNameEn.trim(),
        nameUr: formNameUr.trim() || formNameEn.trim(),
        category: formCategory,
        price: formPrice,
        originalPrice: orig,
        discountPercent,
        rating: 4.7,
        reviewCount: 1,
        stock: formStock,
        sizes: ['Standard'],
        colors: ['Default'],
        isFlashDeal: discountPercent >= 20,
        isTrending: false,
        isNewArrival: true,
        resellerMargin: formMargin,
        descriptionEn: formDesc.trim(),
        descriptionUr: formDesc.trim(),
        imageUrl: '',
        imagePlaceholder: {
          code: sku,
          labelEn: formNameEn.trim(),
          labelUr: formNameUr.trim() || formNameEn.trim(),
          replacePath: `public/images/products/${sku.toLowerCase()}.jpg`,
          aspect: '4:3',
          tone: 'teal',
        },
        galleryPlaceholders: [],
        sampleReviews: [],
      });
      showToast('New product added to store', 'success');
    }
    setModalOpen(false);
  };

  const handleDeleteProduct = (p: Product) => {
    deleteProduct(p.id);
    showToast(`Deleted ${p.nameEn}`, 'info');
  };

  const filteredProducts = products.filter(
    (p) =>
      p.nameEn.toLowerCase().includes(prodSearch.toLowerCase()) ||
      p.sku.toLowerCase().includes(prodSearch.toLowerCase())
  );

  const maxRevenue = Math.max(...SAMPLE_MONTHLY_SALES.map((m) => m.revenue));

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-6">
      <Breadcrumb items={[{ label: 'Admin Panel (Demo)' }]} />

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-[#F97316]">
            Demo Operations Console · Sample Analytics
          </p>
          <h1 className="mt-1 font-display text-2xl sm:text-3xl font-extrabold text-[#18181B]">
            ApnaBazaar Admin Panel
          </h1>
        </div>

        <div className="flex flex-wrap gap-2">
          {[
            { key: 'analytics', label: 'Sales Charts', icon: BarChart3 },
            { key: 'products', label: `Products (${products.length})`, icon: Package },
            { key: 'orders', label: `Orders (${orders.length})`, icon: ShoppingCart },
          ].map((item) => (
            <button
              key={item.key}
              type="button"
              onClick={() => setTab(item.key as typeof tab)}
              className={`inline-flex h-10 items-center gap-2 rounded-xl px-4 text-xs font-semibold transition-colors ${
                tab === item.key
                  ? 'bg-[#0F766E] text-white'
                  : 'border border-black/10 bg-white text-[#52525B] hover:text-[#18181B]'
              }`}
            >
              <item.icon className="h-4 w-4" />
              <span>{item.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Tab 1: Analytics & Sample Charts */}
      {tab === 'analytics' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { label: 'Monthly GMV (Sample)', val: 'PKR 910,000' },
              { label: 'Active Products', val: String(products.length) },
              { label: 'Orders in Queue', val: String(orders.length) },
              { label: 'COD Success Rate (Sample)', val: '94.2%' },
            ].map((k) => (
              <div
                key={k.label}
                className="rounded-2xl border border-black/[0.06] bg-white p-5 shadow-xs"
              >
                <p className="text-xs font-medium text-[#52525B]">{k.label}</p>
                <p className="mt-2 text-2xl font-extrabold text-[#18181B] tabular-nums">{k.val}</p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Monthly Revenue Bar Chart */}
            <div className="lg:col-span-7 rounded-3xl border border-black/[0.06] bg-white p-6 shadow-xs">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="font-display text-lg font-bold text-[#18181B]">
                    Monthly Sales Revenue (PKR)
                  </h2>
                  <p className="text-xs text-[#52525B]">Sample 6-month marketplace data</p>
                </div>
                <span className="text-xs font-semibold text-[#0F766E]">Jun – Nov 2026</span>
              </div>

              <div className="grid grid-cols-6 gap-3 items-end h-56 pt-4">
                {SAMPLE_MONTHLY_SALES.map((m) => {
                  const pct = Math.round((m.revenue / maxRevenue) * 100);
                  return (
                    <div key={m.month} className="flex flex-col items-center h-full justify-end gap-2">
                      <span className="text-[11px] font-mono-num font-semibold text-[#52525B]">
                        {(m.revenue / 1000).toFixed(0)}k
                      </span>
                      <div className="w-full max-w-[44px] flex-1 flex items-end">
                        <div
                          style={{ height: `${pct}%` }}
                          className="w-full rounded-t-xl bg-[#0F766E] transition-all hover:bg-[#F97316]"
                          title={`${m.month}: ${formatPKR(m.revenue, lang)}`}
                        />
                      </div>
                      <span className="text-xs font-semibold text-[#18181B]">{m.month}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Category Share */}
            <div className="lg:col-span-5 rounded-3xl border border-black/[0.06] bg-white p-6 shadow-xs">
              <h2 className="font-display text-lg font-bold text-[#18181B] mb-1">
                Catalog Distribution by Category
              </h2>
              <p className="text-xs text-[#52525B] mb-5">Live product count per department</p>

              <div className="space-y-3">
                {CATEGORIES.map((cat) => {
                  const count = products.filter((p) => p.category === cat.slug).length;
                  const pct = products.length ? Math.round((count / products.length) * 100) : 0;
                  return (
                    <div key={cat.slug} className="space-y-1">
                      <div className="flex justify-between text-xs font-medium">
                        <span className="text-[#18181B]">{cat.nameEn}</span>
                        <span className="tabular-nums text-[#52525B]">
                          {count} ({pct}%)
                        </span>
                      </div>
                      <div className="h-2 w-full overflow-hidden rounded-full bg-[#FAFAF7]">
                        <div
                          style={{ width: `${Math.max(8, pct * 3)}%` }}
                          className="h-full rounded-full bg-[#0F766E]"
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: Manage Products */}
      {tab === 'products' && (
        <div className="rounded-3xl border border-black/[0.06] bg-white p-6 shadow-xs space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <input
              type="search"
              value={prodSearch}
              onChange={(e) => setProdSearch(e.target.value)}
              placeholder="Search products by name or SKU..."
              aria-label="Search admin products"
              className="h-10 w-full sm:w-72 rounded-xl border border-black/10 bg-[#FAFAF7] px-3.5 text-xs"
            />
            <button
              type="button"
              onClick={openAddModal}
              className="inline-flex h-10 items-center justify-center gap-1.5 rounded-xl bg-[#0F766E] px-4 text-xs font-semibold text-white hover:bg-[#115E59] whitespace-nowrap"
            >
              <Plus className="h-4 w-4" />
              <span>Add Product</span>
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-black/[0.06] text-xs uppercase text-[#52525B]">
                <tr>
                  <th className="py-3 pe-4">SKU</th>
                  <th className="py-3 pe-4">Product</th>
                  <th className="py-3 pe-4">Category</th>
                  <th className="py-3 pe-4">Price (PKR)</th>
                  <th className="py-3 pe-4">Stock</th>
                  <th className="py-3 text-end">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-black/[0.06]">
                {filteredProducts.map((p) => (
                  <tr key={p.id}>
                    <td className="py-3 pe-4 font-mono-num text-xs text-[#52525B]">{p.sku}</td>
                    <td className="py-3 pe-4 font-semibold text-[#18181B]">{p.nameEn}</td>
                    <td className="py-3 pe-4 text-xs text-[#52525B]">{p.category}</td>
                    <td className="py-3 pe-4 font-bold text-[#0F766E] tabular-nums">
                      {formatPKR(p.price, lang)}
                    </td>
                    <td className="py-3 pe-4 tabular-nums">{p.stock}</td>
                    <td className="py-3 text-end whitespace-nowrap">
                      <button
                        type="button"
                        aria-label={`Edit ${p.nameEn}`}
                        onClick={() => openEditModal(p)}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-[#0F766E] hover:bg-[#0F766E]/10"
                      >
                        <Edit3 className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        aria-label={`Delete ${p.nameEn}`}
                        onClick={() => handleDeleteProduct(p)}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-red-600 hover:bg-red-50"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Tab 3: Manage Orders */}
      {tab === 'orders' && (
        <div className="rounded-3xl border border-black/[0.06] bg-white p-6 shadow-xs">
          <h2 className="font-display text-lg font-bold text-[#18181B] mb-4">
            Manage Demo Orders
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-black/[0.06] text-xs uppercase text-[#52525B]">
                <tr>
                  <th className="py-3 pe-4">Order ID</th>
                  <th className="py-3 pe-4">Customer</th>
                  <th className="py-3 pe-4">City</th>
                  <th className="py-3 pe-4">Total</th>
                  <th className="py-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-black/[0.06]">
                {orders.map((order) => (
                  <tr key={order.id}>
                    <td className="py-3 pe-4 font-mono-num font-bold">{order.id}</td>
                    <td className="py-3 pe-4">
                      <p className="font-semibold text-[#18181B]">{order.customerName}</p>
                      <p className="text-xs text-[#52525B] font-mono-num">{order.phone}</p>
                    </td>
                    <td className="py-3 pe-4 text-[#52525B]">{order.city}</td>
                    <td className="py-3 pe-4 font-bold text-[#0F766E] tabular-nums">
                      {formatPKR(order.total, lang)}
                    </td>
                    <td className="py-3">
                      <select
                        value={order.status}
                        aria-label={`Order status for ${order.id}`}
                        onChange={(e) => {
                          const status = e.target.value as OrderStatus;
                          updateOrderStatus(order.id, status);
                          showToast(`Order ${order.id} set to ${status}`, 'success');
                        }}
                        className="h-9 rounded-lg border border-black/10 bg-[#FAFAF7] px-2.5 text-xs font-semibold"
                      >
                        {(['Placed', 'Packed', 'Shipped', 'Delivered', 'Cancelled'] as OrderStatus[]).map(
                          (st) => (
                            <option key={st} value={st}>
                              {st}
                            </option>
                          )
                        )}
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Add / Edit Product Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs">
          <form
            onSubmit={handleSaveProduct}
            className="w-full max-w-lg rounded-3xl bg-white p-6 shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between">
              <h2 className="font-display text-lg font-bold text-[#18181B]">
                {editingId ? 'Edit Product' : 'Add New Product'}
              </h2>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                aria-label="Close modal"
                className="flex h-8 w-8 items-center justify-center rounded-lg hover:bg-zinc-100"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div>
              <label className="block text-xs font-semibold mb-1">Product Name (English) *</label>
              <input
                type="text"
                value={formNameEn}
                onChange={(e) => setFormNameEn(e.target.value)}
                className="h-10 w-full rounded-xl border border-black/10 bg-[#FAFAF7] px-3 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold mb-1">Product Name (Urdu)</label>
              <input
                type="text"
                value={formNameUr}
                onChange={(e) => setFormNameUr(e.target.value)}
                className="h-10 w-full rounded-xl border border-black/10 bg-[#FAFAF7] px-3 text-sm"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold mb-1">Category</label>
                <select
                  value={formCategory}
                  onChange={(e) => setFormCategory(e.target.value as CategorySlug)}
                  className="h-10 w-full rounded-xl border border-black/10 bg-[#FAFAF7] px-3 text-sm"
                >
                  {CATEGORIES.map((c) => (
                    <option key={c.slug} value={c.slug}>
                      {c.nameEn}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Stock</label>
                <input
                  type="number"
                  min={0}
                  value={formStock}
                  onChange={(e) => setFormStock(Number(e.target.value))}
                  className="h-10 w-full rounded-xl border border-black/10 bg-[#FAFAF7] px-3 text-sm"
                />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-semibold mb-1">Price (PKR)</label>
                <input
                  type="number"
                  min={100}
                  value={formPrice}
                  onChange={(e) => setFormPrice(Number(e.target.value))}
                  className="h-10 w-full rounded-xl border border-black/10 bg-[#FAFAF7] px-3 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Original PKR</label>
                <input
                  type="number"
                  min={100}
                  value={formOriginalPrice}
                  onChange={(e) => setFormOriginalPrice(Number(e.target.value))}
                  className="h-10 w-full rounded-xl border border-black/10 bg-[#FAFAF7] px-3 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Reseller Margin</label>
                <input
                  type="number"
                  min={0}
                  value={formMargin}
                  onChange={(e) => setFormMargin(Number(e.target.value))}
                  className="h-10 w-full rounded-xl border border-black/10 bg-[#FAFAF7] px-3 text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold mb-1">Description</label>
              <textarea
                rows={2}
                value={formDesc}
                onChange={(e) => setFormDesc(e.target.value)}
                className="w-full rounded-xl border border-black/10 bg-[#FAFAF7] p-3 text-sm"
              />
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="h-10 rounded-xl border border-black/10 px-4 text-xs font-semibold"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="h-10 rounded-xl bg-[#0F766E] px-5 text-xs font-semibold text-white"
              >
                {editingId ? 'Save Changes' : 'Create Product'}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
