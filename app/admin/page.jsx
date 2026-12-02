'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  Plus,
  Pencil,
  Trash2,
  X,
  ExternalLink,
  Search,
  Check,
  ArrowLeft,
} from 'lucide-react';
import { CartProvider, useCart } from '../../context/CartContext';

const EMPTY_FORM = {
  name: '',
  category: 'Basins',
  subcategory: '',
  price: '',
  material: '',
  finish: '',
  dimensions: '',
  image: '/images/col_wood_exact_match.jpg',
  tagline: '',
  description: '',
  inStock: true,
  buyLinks: [
    { platform: 'Amazon', url: 'https://www.amazon.ae' },
    { platform: 'Noon', url: 'https://www.noon.com' },
  ],
};

function AdminPortalContent() {
  const { refreshProducts } = useCart();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [filterCat, setFilterCat] = useState('All');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [uploadingImage, setUploadingImage] = useState(false);
  const [toast, setToast] = useState(null);

  const handleImageUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingImage(true);
    const reader = new FileReader();
    reader.onload = (ev) => {
      const img = new Image();
      img.onload = () => {
        const maxDim = 1200;
        let { width, height } = img;
        if (width > maxDim || height > maxDim) {
          if (width > height) {
            height = Math.round((height * maxDim) / width);
            width = maxDim;
          } else {
            width = Math.round((width * maxDim) / height);
            height = maxDim;
          }
        }
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, width, height);
        const dataUrl = canvas.toDataURL('image/jpeg', 0.82);
        setForm((prev) => ({ ...prev, image: dataUrl }));
        setUploadingImage(false);
        showToast('Image uploaded');
      };
      img.onerror = () => {
        setUploadingImage(false);
        showToast('Invalid image file');
      };
      img.src = ev.target?.result;
    };
    reader.readAsDataURL(file);
  };

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3000);
  };

  const loadProducts = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/products', { cache: 'no-store' });
      const data = await res.json();
      setProducts(Array.isArray(data?.products) ? data.products : []);
    } catch {
      setProducts([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProducts();
  }, []);

  const openCreate = () => {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setModalOpen(true);
  };

  const openEdit = (product) => {
    setEditingId(product.id);
    setForm({
      name: product.name || '',
      category: product.category || 'Basins',
      subcategory: product.subcategory || '',
      price: product.price ?? '',
      material: product.material || '',
      finish: product.finish || '',
      dimensions: product.dimensions || '',
      image: product.image || '/images/col_wood_exact_match.jpg',
      tagline: product.tagline || '',
      description: product.description || '',
      inStock: product.inStock !== false,
      buyLinks:
        Array.isArray(product.buyLinks) && product.buyLinks.length > 0
          ? product.buyLinks.map((l) => ({ ...l }))
          : [{ platform: 'Amazon', url: '' }],
    });
    setModalOpen(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = {
        ...form,
        price: Number(form.price) || 0,
        buyLinks: form.buyLinks.filter((l) => l.platform.trim() && l.url.trim()),
      };

      const url = editingId ? `/api/products/${encodeURIComponent(editingId)}` : '/api/products';
      const method = editingId ? 'PUT' : 'POST';

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error || 'Failed to save product');
      }

      setModalOpen(false);
      await loadProducts();
      await refreshProducts();
      showToast(editingId ? 'Product updated' : 'Product added');
    } catch (err) {
      showToast(err.message || 'Error saving product');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (product) => {
    if (!window.confirm(`Delete "${product.name}"?`)) return;
    try {
      const res = await fetch(`/api/products/${encodeURIComponent(product.id)}`, {
        method: 'DELETE',
      });
      if (!res.ok) throw new Error('Delete failed');
      await loadProducts();
      await refreshProducts();
      showToast('Product deleted');
    } catch (err) {
      showToast(err.message || 'Error deleting product');
    }
  };

  const addBuyLink = () => {
    setForm((prev) => ({
      ...prev,
      buyLinks: [...prev.buyLinks, { platform: '', url: '' }],
    }));
  };

  const updateBuyLink = (idx, field, value) => {
    setForm((prev) => ({
      ...prev,
      buyLinks: prev.buyLinks.map((item, i) => (i === idx ? { ...item, [field]: value } : item)),
    }));
  };

  const removeBuyLink = (idx) => {
    setForm((prev) => ({
      ...prev,
      buyLinks: prev.buyLinks.filter((_, i) => i !== idx),
    }));
  };

  const filtered = products.filter((p) => {
    const matchesCat = filterCat === 'All' || p.category === filterCat;
    const q = search.trim().toLowerCase();
    const matchesSearch =
      !q ||
      `${p.name} ${p.category} ${p.subcategory} ${p.material}`.toLowerCase().includes(q);
    return matchesCat && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-[#0a0a09] text-stone-200">
      {toast && (
        <div className="fixed bottom-6 right-6 z-50 bg-[#141312] border border-gold-400/50 text-white px-4 py-3 rounded-lg shadow-2xl flex items-center gap-2.5 text-xs">
          <Check className="w-4 h-4 text-gold-400" />
          <span>{toast}</span>
        </div>
      )}

      {/* Top Bar */}
      <header className="border-b border-white/10 bg-[#0e0d0b]">
        <div className="max-w-[1400px] mx-auto px-6 sm:px-10 py-5 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <Link
              href="/shop"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-stone-400 hover:text-white transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>View Shop</span>
            </Link>
            <span className="text-white/20">|</span>
            <div>
              <p className="text-[10px] uppercase tracking-[0.28em] text-gold-400">
                MOSAKA Bathware
              </p>
              <h1 className="font-serif text-2xl text-white">Product Admin Portal</h1>
            </div>
          </div>

          <button
            onClick={openCreate}
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-gold-400 hover:bg-gold-300 text-stone-950 font-semibold text-xs uppercase tracking-[0.18em] rounded transition-colors"
          >
            <Plus className="w-4 h-4" />
            <span>Add Product</span>
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-[1400px] mx-auto px-6 sm:px-10 py-10">
        {/* Filters */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div className="flex items-center gap-2 flex-wrap">
            {['All', 'Basins', 'Taps', 'Accessories'].map((cat) => (
              <button
                key={cat}
                onClick={() => setFilterCat(cat)}
                className={`px-4 py-2 rounded text-xs uppercase tracking-[0.18em] transition-colors ${
                  filterCat === cat
                    ? 'bg-gold-400 text-stone-950 font-semibold'
                    : 'bg-[#141312] text-stone-300 border border-white/10 hover:border-white/25'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 text-stone-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search products..."
              className="w-full bg-[#141312] border border-white/10 rounded pl-10 pr-4 py-2 text-sm text-white placeholder-stone-500 focus:outline-none focus:border-gold-400/60"
            />
          </div>
        </div>

        {/* Product Table */}
        {loading ? (
          <div className="py-20 text-center text-stone-400 text-sm">Loading products...</div>
        ) : filtered.length === 0 ? (
          <div className="py-20 text-center border border-white/10 rounded-xl bg-[#11100e]">
            <p className="text-stone-400 mb-4">No products found.</p>
            <button
              onClick={openCreate}
              className="px-5 py-2.5 bg-gold-400 text-stone-950 text-xs uppercase tracking-[0.18em] font-semibold rounded"
            >
              Add Your First Product
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((product) => (
              <div
                key={product.id}
                className="rounded-xl bg-[#11100e] border border-white/10 overflow-hidden flex flex-col"
              >
                <div className="aspect-[1.5/1] bg-[#0a0a09] relative overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded bg-black/75 text-[10px] uppercase tracking-[0.2em] text-gold-300 border border-white/10">
                    {product.category}
                  </span>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <h2 className="font-serif text-xl text-white">{product.name}</h2>
                      <span className="text-sm font-medium text-gold-300 whitespace-nowrap">
                        AED {Number(product.price || 0).toLocaleString()}
                      </span>
                    </div>
                    <p className="text-xs text-stone-400 mt-1">
                      {product.material || product.subcategory}
                    </p>

                    {Array.isArray(product.buyLinks) && product.buyLinks.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 mt-3">
                        {product.buyLinks.map((link, idx) => (
                          <a
                            key={idx}
                            href={link.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-white/5 border border-white/10 text-[10px] uppercase tracking-wider text-stone-300 hover:text-gold-300"
                          >
                            <span>{link.platform}</span>
                            <ExternalLink className="w-2.5 h-2.5" />
                          </a>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-white/10">
                    <Link
                      href={`/shop/${product.slug}`}
                      className="text-xs text-stone-400 hover:text-white transition-colors"
                    >
                      View Page →
                    </Link>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => openEdit(product)}
                        className="p-2 rounded bg-white/5 hover:bg-white/10 text-stone-200 transition-colors"
                        title="Edit"
                      >
                        <Pencil className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(product)}
                        className="p-2 rounded bg-red-500/10 hover:bg-red-500/20 text-red-400 transition-colors"
                        title="Delete"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      {/* Add / Edit Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-[#11100e] border border-white/15 rounded-xl w-full max-w-2xl my-8 overflow-hidden shadow-2xl">
            <div className="px-6 py-4 border-b border-white/10 flex items-center justify-between">
              <h2 className="font-serif text-2xl text-white">
                {editingId ? 'Edit Product' : 'Add New Product'}
              </h2>
              <button
                onClick={() => setModalOpen(false)}
                className="p-1.5 text-stone-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="p-6 space-y-5 max-h-[80vh] overflow-y-auto">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] uppercase tracking-[0.18em] text-stone-400 mb-1.5">
                    Product Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full bg-[#0a0a09] border border-white/10 rounded px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-gold-400/60"
                  />
                </div>

                <div>
                  <label className="block text-[11px] uppercase tracking-[0.18em] text-stone-400 mb-1.5">
                    Category *
                  </label>
                  <select
                    value={form.category}
                    onChange={(e) => setForm({ ...form, category: e.target.value })}
                    className="w-full bg-[#0a0a09] border border-white/10 rounded px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-gold-400/60"
                  >
                    <option value="Basins">Basins</option>
                    <option value="Taps">Taps</option>
                    <option value="Accessories">Accessories</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-[11px] uppercase tracking-[0.18em] text-stone-400 mb-1.5">
                    Price (AED) *
                  </label>
                  <input
                    type="number"
                    required
                    min="0"
                    value={form.price}
                    onChange={(e) => setForm({ ...form, price: e.target.value })}
                    className="w-full bg-[#0a0a09] border border-white/10 rounded px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-gold-400/60"
                  />
                </div>

                <div>
                  <label className="block text-[11px] uppercase tracking-[0.18em] text-stone-400 mb-1.5">
                    Material
                  </label>
                  <input
                    type="text"
                    value={form.material}
                    onChange={(e) => setForm({ ...form, material: e.target.value })}
                    placeholder="e.g. Solid Teak"
                    className="w-full bg-[#0a0a09] border border-white/10 rounded px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-gold-400/60"
                  />
                </div>

                <div>
                  <label className="block text-[11px] uppercase tracking-[0.18em] text-stone-400 mb-1.5">
                    Finish
                  </label>
                  <input
                    type="text"
                    value={form.finish}
                    onChange={(e) => setForm({ ...form, finish: e.target.value })}
                    placeholder="e.g. Brushed Gold"
                    className="w-full bg-[#0a0a09] border border-white/10 rounded px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-gold-400/60"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] uppercase tracking-[0.18em] text-stone-400 mb-1.5">
                    Product Image (Upload or URL)
                  </label>
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      value={form.image}
                      onChange={(e) => setForm({ ...form, image: e.target.value })}
                      placeholder="/images/..."
                      className="flex-1 bg-[#0a0a09] border border-white/10 rounded px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-gold-400/60"
                    />
                    <label className="px-3.5 py-2.5 bg-white/10 hover:bg-white/15 border border-white/15 rounded text-xs uppercase tracking-wider text-gold-300 cursor-pointer whitespace-nowrap">
                      {uploadingImage ? 'Uploading...' : 'Upload'}
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleImageUpload}
                        className="hidden"
                      />
                    </label>
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] uppercase tracking-[0.18em] text-stone-400 mb-1.5">
                    Dimensions
                  </label>
                  <input
                    type="text"
                    value={form.dimensions}
                    onChange={(e) => setForm({ ...form, dimensions: e.target.value })}
                    placeholder="520 × 380 × 145 mm"
                    className="w-full bg-[#0a0a09] border border-white/10 rounded px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-gold-400/60"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] uppercase tracking-[0.18em] text-stone-400 mb-1.5">
                  Description
                </label>
                <textarea
                  rows={3}
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  className="w-full bg-[#0a0a09] border border-white/10 rounded px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-gold-400/60 resize-none"
                />
              </div>

              {/* Buy Now Platform Links */}
              <div className="pt-2 border-t border-white/10">
                <div className="flex items-center justify-between mb-3">
                  <label className="text-[11px] uppercase tracking-[0.18em] text-gold-300 font-medium">
                    Buy Now Platforms (Amazon, Noon, etc.)
                  </label>
                  <button
                    type="button"
                    onClick={addBuyLink}
                    className="text-xs text-gold-300 hover:text-gold-200 flex items-center gap-1"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add Platform</span>
                  </button>
                </div>

                <div className="space-y-2.5">
                  {form.buyLinks.map((link, idx) => (
                    <div key={idx} className="flex items-center gap-2.5">
                      <input
                        type="text"
                        value={link.platform}
                        onChange={(e) => updateBuyLink(idx, 'platform', e.target.value)}
                        placeholder="Platform (e.g. Amazon)"
                        className="w-1/3 bg-[#0a0a09] border border-white/10 rounded px-3 py-2 text-sm text-white focus:outline-none focus:border-gold-400/60"
                      />
                      <input
                        type="url"
                        value={link.url}
                        onChange={(e) => updateBuyLink(idx, 'url', e.target.value)}
                        placeholder="https://..."
                        className="flex-1 bg-[#0a0a09] border border-white/10 rounded px-3 py-2 text-sm text-white focus:outline-none focus:border-gold-400/60"
                      />
                      <button
                        type="button"
                        onClick={() => removeBuyLink(idx)}
                        className="p-2 text-stone-400 hover:text-red-400"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-white/10">
                <label className="flex items-center gap-2 text-xs text-stone-300 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={form.inStock}
                    onChange={(e) => setForm({ ...form, inStock: e.target.checked })}
                    className="accent-gold-400"
                  />
                  <span>In Stock</span>
                </label>

                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setModalOpen(false)}
                    className="px-4 py-2 text-xs uppercase tracking-[0.18em] text-stone-400 hover:text-white"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={saving}
                    className="px-6 py-2.5 bg-gold-400 hover:bg-gold-300 text-stone-950 font-semibold text-xs uppercase tracking-[0.18em] rounded disabled:opacity-50"
                  >
                    {saving ? 'Saving...' : editingId ? 'Save Changes' : 'Create Product'}
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default function AdminPage() {
  return (
    <CartProvider>
      <AdminPortalContent />
    </CartProvider>
  );
}

