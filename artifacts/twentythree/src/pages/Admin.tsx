import { useState, useEffect, useCallback } from "react";
import { Package, TrendingUp, Star, AlertCircle, Search, ChevronDown, X, Edit2, Trash2, Plus, RefreshCw } from "lucide-react";

const API_BASE = `${import.meta.env.BASE_URL}api`.replace(/\/+/g, "/").replace(/^\//, "/");

const CATEGORY_LABELS: Record<string, string> = {
  apparel: "Apparel",
  tees: "Tees",
  sets: "Sets",
  safari: "Safari",
  africa: "Africa",
  bags: "Bags",
  draws: "Draws",
  underwear: "Underwear",
  accessories: "Accessories",
};

type Product = {
  id: number;
  name: string;
  priceInCents: number;
  category: string;
  imageKey: string;
  inStock: boolean;
  featured: boolean;
  createdAt: string;
};

type Stats = {
  total: number;
  inStock: number;
  outOfStock: number;
  featured: number;
  byCategory: Record<string, number>;
  avgPrice: number;
  maxPrice: number;
  minPrice: number;
};

function formatPrice(cents: number) {
  return `$${(cents / 100).toLocaleString("en-US", { minimumFractionDigits: 0, maximumFractionDigits: 0 })}`;
}

function StatCard({ icon: Icon, label, value, sub }: { icon: React.ElementType; label: string; value: string | number; sub?: string }) {
  return (
    <div className="bg-zinc-900 border border-zinc-800 p-6 flex flex-col gap-3">
      <div className="flex items-center gap-2 text-zinc-500">
        <Icon size={14} />
        <span className="text-xs tracking-widest uppercase">{label}</span>
      </div>
      <div className="text-3xl font-light text-white tracking-tight">{value}</div>
      {sub && <div className="text-xs text-zinc-600 tracking-wide">{sub}</div>}
    </div>
  );
}

type EditModal = {
  product: Product;
};

export default function Admin() {
  const [products, setProducts] = useState<Product[]>([]);
  const [stats, setStats] = useState<Stats | null>(null);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [editModal, setEditModal] = useState<EditModal | null>(null);
  const [editForm, setEditForm] = useState({ name: "", priceInCents: 0, category: "", inStock: true, featured: false });
  const [addModal, setAddModal] = useState(false);
  const [addForm, setAddForm] = useState({ name: "", priceInCents: 0, category: "apparel", imageKey: "", inStock: true, featured: false });
  const [saving, setSaving] = useState(false);
  const [seeding, setSeeding] = useState(false);
  const [statusMsg, setStatusMsg] = useState<{ text: string; ok: boolean } | null>(null);

  const notify = (text: string, ok = true) => {
    setStatusMsg({ text, ok });
    setTimeout(() => setStatusMsg(null), 3000);
  };

  const fetchAll = useCallback(async () => {
    setLoading(true);
    try {
      const [pRes, sRes] = await Promise.all([
        fetch(`${API_BASE}/products`),
        fetch(`${API_BASE}/admin/stats`),
      ]);
      setProducts(await pRes.json());
      setStats(await sRes.json());
    } catch {
      notify("Failed to load data", false);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchAll();
  }, [fetchAll]);

  const handleSeed = async () => {
    setSeeding(true);
    try {
      const res = await fetch(`${API_BASE}/admin/seed`, { method: "POST" });
      const data = await res.json();
      notify(data.message || "Seeded");
      fetchAll();
    } catch {
      notify("Seed failed", false);
    } finally {
      setSeeding(false);
    }
  };

  const openEdit = (p: Product) => {
    setEditForm({ name: p.name, priceInCents: p.priceInCents, category: p.category, inStock: p.inStock, featured: p.featured });
    setEditModal({ product: p });
  };

  const saveEdit = async () => {
    if (!editModal) return;
    setSaving(true);
    try {
      const res = await fetch(`${API_BASE}/products/${editModal.product.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(editForm),
      });
      if (!res.ok) throw new Error();
      notify("Product updated");
      setEditModal(null);
      fetchAll();
    } catch {
      notify("Update failed", false);
    } finally {
      setSaving(false);
    }
  };

  const toggleField = async (p: Product, field: "inStock" | "featured") => {
    try {
      await fetch(`${API_BASE}/products/${p.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ [field]: !p[field] }),
      });
      setProducts((prev) => prev.map((x) => (x.id === p.id ? { ...x, [field]: !x[field] } : x)));
      if (stats) {
        fetchAll();
      }
    } catch {
      notify("Update failed", false);
    }
  };

  const deleteProduct = async (id: number) => {
    if (!confirm("Delete this product?")) return;
    try {
      await fetch(`${API_BASE}/products/${id}`, { method: "DELETE" });
      notify("Product deleted");
      fetchAll();
    } catch {
      notify("Delete failed", false);
    }
  };

  const saveAdd = async () => {
    setSaving(true);
    try {
      const res = await fetch(`${API_BASE}/products`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(addForm),
      });
      if (!res.ok) throw new Error();
      notify("Product added");
      setAddModal(false);
      setAddForm({ name: "", priceInCents: 0, category: "apparel", imageKey: "", inStock: true, featured: false });
      fetchAll();
    } catch {
      notify("Failed to add product", false);
    } finally {
      setSaving(false);
    }
  };

  const filtered = products.filter((p) => {
    const matchCat = categoryFilter === "all" || p.category === categoryFilter;
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  const categories = ["all", ...Object.keys(CATEGORY_LABELS)];

  return (
    <div className="min-h-screen bg-black text-white font-sans">
      {/* Toast */}
      {statusMsg && (
        <div className={`fixed top-4 right-4 z-50 px-5 py-3 text-sm tracking-wide border ${statusMsg.ok ? "bg-zinc-900 border-zinc-700 text-white" : "bg-red-950 border-red-800 text-red-300"}`}>
          {statusMsg.text}
        </div>
      )}

      {/* Header */}
      <header className="border-b border-zinc-800 px-8 py-5 flex items-center justify-between">
        <div className="flex items-center gap-6">
          <div>
            <div className="text-xs tracking-[0.4em] text-zinc-500 uppercase">23 Twentythree</div>
            <div className="text-lg tracking-widest uppercase font-light">Admin Dashboard</div>
          </div>
        </div>
        <div className="flex items-center gap-3">
          {products.length === 0 && !loading && (
            <button
              onClick={handleSeed}
              disabled={seeding}
              className="flex items-center gap-2 border border-zinc-600 text-zinc-300 px-4 py-2 text-xs tracking-widest uppercase hover:bg-zinc-900 transition-colors disabled:opacity-50"
            >
              <RefreshCw size={12} className={seeding ? "animate-spin" : ""} />
              {seeding ? "Seeding..." : "Seed Products"}
            </button>
          )}
          <button
            onClick={() => setAddModal(true)}
            className="flex items-center gap-2 bg-white text-black px-4 py-2 text-xs tracking-widest uppercase hover:bg-zinc-200 transition-colors"
          >
            <Plus size={12} />
            Add Product
          </button>
          <a href="/" className="border border-zinc-800 text-zinc-500 px-4 py-2 text-xs tracking-widest uppercase hover:text-white hover:border-zinc-600 transition-colors">
            View Store
          </a>
        </div>
      </header>

      <div className="px-8 py-8 space-y-8">
        {/* Stats */}
        {stats && (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <StatCard icon={Package} label="Total Products" value={stats.total} />
            <StatCard icon={TrendingUp} label="In Stock" value={stats.inStock} sub={`${stats.outOfStock} out of stock`} />
            <StatCard icon={Star} label="Featured" value={stats.featured} />
            <StatCard icon={AlertCircle} label="Avg Price" value={formatPrice(stats.avgPrice)} sub={`${formatPrice(stats.minPrice)} – ${formatPrice(stats.maxPrice)}`} />
          </div>
        )}

        {/* Category breakdown */}
        {stats && (
          <div className="bg-zinc-900 border border-zinc-800 p-6">
            <div className="text-xs tracking-widest uppercase text-zinc-500 mb-5">By Category</div>
            <div className="grid grid-cols-3 md:grid-cols-5 lg:grid-cols-9 gap-3">
              {Object.entries(stats.byCategory).map(([cat, count]) => (
                <button
                  key={cat}
                  onClick={() => setCategoryFilter(cat)}
                  className={`text-center p-3 border transition-colors ${categoryFilter === cat ? "border-white text-white" : "border-zinc-800 text-zinc-500 hover:border-zinc-600 hover:text-zinc-300"}`}
                >
                  <div className="text-2xl font-light">{count}</div>
                  <div className="text-xs tracking-wider uppercase mt-1">{CATEGORY_LABELS[cat] ?? cat}</div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Filters + Table */}
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1 max-w-sm">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search products…"
                className="w-full bg-zinc-900 border border-zinc-800 text-white pl-9 pr-4 py-2.5 text-sm focus:outline-none focus:border-zinc-600 placeholder-zinc-600"
              />
            </div>
            <div className="relative">
              <select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className="appearance-none bg-zinc-900 border border-zinc-800 text-white px-4 pr-8 py-2.5 text-sm focus:outline-none focus:border-zinc-600"
              >
                {categories.map((c) => (
                  <option key={c} value={c}>{c === "all" ? "All Categories" : CATEGORY_LABELS[c] ?? c}</option>
                ))}
              </select>
              <ChevronDown size={12} className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500 pointer-events-none" />
            </div>
            <div className="text-xs text-zinc-600 self-center tracking-wider">
              {filtered.length} PRODUCTS
            </div>
          </div>

          {loading ? (
            <div className="py-24 text-center text-zinc-600 text-sm tracking-widest">LOADING…</div>
          ) : filtered.length === 0 ? (
            <div className="py-24 text-center">
              <div className="text-zinc-600 text-sm tracking-widest mb-4">NO PRODUCTS FOUND</div>
              {products.length === 0 && (
                <button
                  onClick={handleSeed}
                  disabled={seeding}
                  className="border border-zinc-700 text-zinc-400 px-6 py-3 text-xs tracking-widest uppercase hover:bg-zinc-900 transition-colors"
                >
                  {seeding ? "Seeding…" : "Seed Products from Catalog"}
                </button>
              )}
            </div>
          ) : (
            <div className="border border-zinc-800">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-zinc-800 text-zinc-500">
                    <th className="text-left px-5 py-3 text-xs tracking-widest uppercase font-normal">ID</th>
                    <th className="text-left px-5 py-3 text-xs tracking-widest uppercase font-normal">Name</th>
                    <th className="text-left px-5 py-3 text-xs tracking-widest uppercase font-normal">Category</th>
                    <th className="text-right px-5 py-3 text-xs tracking-widest uppercase font-normal">Price</th>
                    <th className="text-center px-5 py-3 text-xs tracking-widest uppercase font-normal">In Stock</th>
                    <th className="text-center px-5 py-3 text-xs tracking-widest uppercase font-normal">Featured</th>
                    <th className="px-5 py-3"></th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((p, i) => (
                    <tr key={p.id} className={`border-b border-zinc-900 hover:bg-zinc-900/50 transition-colors ${i % 2 === 0 ? "" : "bg-zinc-950"}`}>
                      <td className="px-5 py-3.5 text-zinc-600 font-mono text-xs">{p.id}</td>
                      <td className="px-5 py-3.5 text-white">{p.name}</td>
                      <td className="px-5 py-3.5">
                        <span className="text-xs border border-zinc-700 text-zinc-400 px-2 py-0.5 tracking-wider uppercase">
                          {CATEGORY_LABELS[p.category] ?? p.category}
                        </span>
                      </td>
                      <td className="px-5 py-3.5 text-right font-mono text-zinc-300">{formatPrice(p.priceInCents)}</td>
                      <td className="px-5 py-3.5 text-center">
                        <button
                          onClick={() => toggleField(p, "inStock")}
                          className={`w-8 h-4 rounded-full transition-colors relative ${p.inStock ? "bg-white" : "bg-zinc-700"}`}
                        >
                          <span className={`absolute top-0.5 w-3 h-3 rounded-full bg-black transition-all ${p.inStock ? "right-0.5" : "left-0.5"}`} />
                        </button>
                      </td>
                      <td className="px-5 py-3.5 text-center">
                        <button
                          onClick={() => toggleField(p, "featured")}
                          className={`w-8 h-4 rounded-full transition-colors relative ${p.featured ? "bg-yellow-400" : "bg-zinc-700"}`}
                        >
                          <span className={`absolute top-0.5 w-3 h-3 rounded-full bg-black transition-all ${p.featured ? "right-0.5" : "left-0.5"}`} />
                        </button>
                      </td>
                      <td className="px-5 py-3.5">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => openEdit(p)}
                            className="p-1.5 text-zinc-600 hover:text-white transition-colors"
                          >
                            <Edit2 size={13} />
                          </button>
                          <button
                            onClick={() => deleteProduct(p.id)}
                            className="p-1.5 text-zinc-600 hover:text-red-400 transition-colors"
                          >
                            <Trash2 size={13} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {/* Edit Modal */}
      {editModal && (
        <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4">
          <div className="bg-zinc-900 border border-zinc-800 w-full max-w-md">
            <div className="flex items-center justify-between px-6 py-4 border-b border-zinc-800">
              <div className="text-xs tracking-widest uppercase text-zinc-400">Edit Product</div>
              <button onClick={() => setEditModal(null)} className="text-zinc-600 hover:text-white">
                <X size={16} />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="text-xs tracking-widest uppercase text-zinc-500 block mb-1.5">Name</label>
                <input
                  value={editForm.name}
                  onChange={(e) => setEditForm((f) => ({ ...f, name: e.target.value }))}
                  className="w-full bg-black border border-zinc-800 text-white px-4 py-2.5 text-sm focus:outline-none focus:border-zinc-600"
                />
              </div>
              <div>
                <label className="text-xs tracking-widest uppercase text-zinc-500 block mb-1.5">Price (cents)</label>
                <input
                  type="number"
                  value={editForm.priceInCents}
                  onChange={(e) => setEditForm((f) => ({ ...f, priceInCents: Number(e.target.value) }))}
                  className="w-full bg-black border border-zinc-800 text-white px-4 py-2.5 text-sm focus:outline-none focus:border-zinc-600"
                />
                <div className="text-xs text-zinc-600 mt-1">{formatPrice(editForm.priceInCents)}</div>
              </div>
              <div>
                <label className="text-xs tracking-widest uppercase text-zinc-500 block mb-1.5">Category</label>
                <div className="relative">
                  <select
                    value={editForm.category}
                    onChange={(e) => setEditForm((f) => ({ ...f, category: e.target.value }))}
                    className="w-full appearance-none bg-black border border-zinc-800 text-white px-4 pr-8 py-2.5 text-sm focus:outline-none focus:border-zinc-600"
                  >
                    {Object.keys(CATEGORY_LABELS).map((c) => (
                      <option key={c} value={c}>{CATEGORY_LABELS[c]}</option>
                    ))}
                  </select>
                  <ChevronDown size={12} className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500 pointer-events-none" />
                </div>
              </div>
              <div className="flex gap-6">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" checked={editForm.inStock} onChange={(e) => setEditForm((f) => ({ ...f, inStock: e.target.checked }))} className="sr-only" />
                  <div className={`w-8 h-4 rounded-full transition-colors relative ${editForm.inStock ? "bg-white" : "bg-zinc-700"}`}>
                    <span className={`absolute top-0.5 w-3 h-3 rounded-full bg-black transition-all ${editForm.inStock ? "right-0.5" : "left-0.5"}`} />
                  </div>
                  <span className="text-xs tracking-wider uppercase text-zinc-400">In Stock</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" checked={editForm.featured} onChange={(e) => setEditForm((f) => ({ ...f, featured: e.target.checked }))} className="sr-only" />
                  <div className={`w-8 h-4 rounded-full transition-colors relative ${editForm.featured ? "bg-yellow-400" : "bg-zinc-700"}`}>
                    <span className={`absolute top-0.5 w-3 h-3 rounded-full bg-black transition-all ${editForm.featured ? "right-0.5" : "left-0.5"}`} />
                  </div>
                  <span className="text-xs tracking-wider uppercase text-zinc-400">Featured</span>
                </label>
              </div>
            </div>
            <div className="flex gap-3 px-6 pb-6">
              <button
                onClick={saveEdit}
                disabled={saving}
                className="flex-1 bg-white text-black py-2.5 text-xs tracking-widest uppercase hover:bg-zinc-200 transition-colors disabled:opacity-50"
              >
                {saving ? "Saving…" : "Save Changes"}
              </button>
              <button
                onClick={() => setEditModal(null)}
                className="flex-1 border border-zinc-700 text-zinc-400 py-2.5 text-xs tracking-widest uppercase hover:bg-zinc-800 transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add Modal */}
      {addModal && (
        <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4">
          <div className="bg-zinc-900 border border-zinc-800 w-full max-w-md">
            <div className="flex items-center justify-between px-6 py-4 border-b border-zinc-800">
              <div className="text-xs tracking-widest uppercase text-zinc-400">Add Product</div>
              <button onClick={() => setAddModal(false)} className="text-zinc-600 hover:text-white">
                <X size={16} />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="text-xs tracking-widest uppercase text-zinc-500 block mb-1.5">Name</label>
                <input
                  value={addForm.name}
                  onChange={(e) => setAddForm((f) => ({ ...f, name: e.target.value }))}
                  className="w-full bg-black border border-zinc-800 text-white px-4 py-2.5 text-sm focus:outline-none focus:border-zinc-600"
                />
              </div>
              <div>
                <label className="text-xs tracking-widest uppercase text-zinc-500 block mb-1.5">Price (cents)</label>
                <input
                  type="number"
                  value={addForm.priceInCents}
                  onChange={(e) => setAddForm((f) => ({ ...f, priceInCents: Number(e.target.value) }))}
                  className="w-full bg-black border border-zinc-800 text-white px-4 py-2.5 text-sm focus:outline-none focus:border-zinc-600"
                />
                <div className="text-xs text-zinc-600 mt-1">{formatPrice(addForm.priceInCents)}</div>
              </div>
              <div>
                <label className="text-xs tracking-widest uppercase text-zinc-500 block mb-1.5">Category</label>
                <div className="relative">
                  <select
                    value={addForm.category}
                    onChange={(e) => setAddForm((f) => ({ ...f, category: e.target.value }))}
                    className="w-full appearance-none bg-black border border-zinc-800 text-white px-4 pr-8 py-2.5 text-sm focus:outline-none focus:border-zinc-600"
                  >
                    {Object.keys(CATEGORY_LABELS).map((c) => (
                      <option key={c} value={c}>{CATEGORY_LABELS[c]}</option>
                    ))}
                  </select>
                  <ChevronDown size={12} className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500 pointer-events-none" />
                </div>
              </div>
              <div>
                <label className="text-xs tracking-widest uppercase text-zinc-500 block mb-1.5">Image Key</label>
                <input
                  value={addForm.imageKey}
                  onChange={(e) => setAddForm((f) => ({ ...f, imageKey: e.target.value }))}
                  placeholder="e.g. design-hoodie-black"
                  className="w-full bg-black border border-zinc-800 text-white px-4 py-2.5 text-sm focus:outline-none focus:border-zinc-600 placeholder-zinc-700"
                />
              </div>
              <div className="flex gap-6">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" checked={addForm.inStock} onChange={(e) => setAddForm((f) => ({ ...f, inStock: e.target.checked }))} className="sr-only" />
                  <div className={`w-8 h-4 rounded-full transition-colors relative ${addForm.inStock ? "bg-white" : "bg-zinc-700"}`}>
                    <span className={`absolute top-0.5 w-3 h-3 rounded-full bg-black transition-all ${addForm.inStock ? "right-0.5" : "left-0.5"}`} />
                  </div>
                  <span className="text-xs tracking-wider uppercase text-zinc-400">In Stock</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" checked={addForm.featured} onChange={(e) => setAddForm((f) => ({ ...f, featured: e.target.checked }))} className="sr-only" />
                  <div className={`w-8 h-4 rounded-full transition-colors relative ${addForm.featured ? "bg-yellow-400" : "bg-zinc-700"}`}>
                    <span className={`absolute top-0.5 w-3 h-3 rounded-full bg-black transition-all ${addForm.featured ? "right-0.5" : "left-0.5"}`} />
                  </div>
                  <span className="text-xs tracking-wider uppercase text-zinc-400">Featured</span>
                </label>
              </div>
            </div>
            <div className="flex gap-3 px-6 pb-6">
              <button
                onClick={saveAdd}
                disabled={saving}
                className="flex-1 bg-white text-black py-2.5 text-xs tracking-widest uppercase hover:bg-zinc-200 transition-colors disabled:opacity-50"
              >
                {saving ? "Adding…" : "Add Product"}
              </button>
              <button
                onClick={() => setAddModal(false)}
                className="flex-1 border border-zinc-700 text-zinc-400 py-2.5 text-xs tracking-widest uppercase hover:bg-zinc-800 transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
