import { useState, useEffect, useCallback } from "react";
import {
  Package, TrendingUp, Star, AlertCircle, Search, ChevronDown, X,
  Edit2, Trash2, Plus, RefreshCw, ShoppingBag, DollarSign, Clock, ChevronRight,
} from "lucide-react";

const API_BASE = `${import.meta.env.BASE_URL}api`.replace(/\/+/g, "/").replace(/^\//, "/");

const CATEGORY_LABELS: Record<string, string> = {
  apparel: "Apparel", tees: "Tees", sets: "Sets", safari: "Safari",
  africa: "Africa", bags: "Bags", draws: "Draws", underwear: "Underwear", accessories: "Accessories",
};

const ORDER_STATUSES = ["pending", "processing", "shipped", "delivered", "cancelled"] as const;
type OrderStatus = typeof ORDER_STATUSES[number];

const STATUS_STYLES: Record<OrderStatus, string> = {
  pending: "border-yellow-700 text-yellow-400",
  processing: "border-blue-700 text-blue-400",
  shipped: "border-purple-700 text-purple-400",
  delivered: "border-green-700 text-green-400",
  cancelled: "border-zinc-700 text-zinc-500",
};

type Product = {
  id: number; name: string; priceInCents: number; category: string;
  imageKey: string; inStock: boolean; featured: boolean; createdAt: string;
};

type OrderItem = {
  id: number; orderId: number; productId: number | null;
  productName: string; category: string; quantity: number; priceInCents: number;
};

type Order = {
  id: number; customerName: string; customerEmail: string; status: OrderStatus;
  totalInCents: number; notes: string | null; createdAt: string; updatedAt: string;
  items: OrderItem[];
};

type ProductStats = {
  total: number; inStock: number; outOfStock: number; featured: number;
  byCategory: Record<string, number>; avgPrice: number; maxPrice: number; minPrice: number;
};

type OrderStats = {
  total: number; totalRevenue: number; avgOrderValue: number; byStatus: Record<string, number>;
};

function formatPrice(cents: number) {
  return `$${(cents / 100).toLocaleString("en-US", { minimumFractionDigits: 0 })}`;
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}

function Toggle({ on, yellow, onClick }: { on: boolean; yellow?: boolean; onClick: () => void }) {
  return (
    <button onClick={onClick} className={`w-8 h-4 rounded-full transition-colors relative ${on ? (yellow ? "bg-yellow-400" : "bg-white") : "bg-zinc-700"}`}>
      <span className={`absolute top-0.5 w-3 h-3 rounded-full bg-black transition-all ${on ? "right-0.5" : "left-0.5"}`} />
    </button>
  );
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

export default function Admin() {
  const [tab, setTab] = useState<"products" | "orders">("products");

  // Products state
  const [products, setProducts] = useState<Product[]>([]);
  const [productStats, setProductStats] = useState<ProductStats | null>(null);
  const [productsLoading, setProductsLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [editModal, setEditModal] = useState<{ product: Product } | null>(null);
  const [editForm, setEditForm] = useState({ name: "", priceInCents: 0, category: "", inStock: true, featured: false });
  const [addModal, setAddModal] = useState(false);
  const [addForm, setAddForm] = useState({ name: "", priceInCents: 0, category: "apparel", imageKey: "", inStock: true, featured: false });
  const [seeding, setSeeding] = useState(false);

  // Orders state
  const [orders, setOrders] = useState<Order[]>([]);
  const [orderStats, setOrderStats] = useState<OrderStats | null>(null);
  const [ordersLoading, setOrdersLoading] = useState(true);
  const [orderSearch, setOrderSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [expandedOrder, setExpandedOrder] = useState<number | null>(null);
  const [editingOrderStatus, setEditingOrderStatus] = useState<number | null>(null);
  const [seedingOrders, setSeedingOrders] = useState(false);
  const [addOrderModal, setAddOrderModal] = useState(false);
  const [addOrderForm, setAddOrderForm] = useState({ customerName: "", customerEmail: "", status: "pending" as OrderStatus, notes: "" });

  // Shared
  const [saving, setSaving] = useState(false);
  const [statusMsg, setStatusMsg] = useState<{ text: string; ok: boolean } | null>(null);

  const notify = (text: string, ok = true) => {
    setStatusMsg({ text, ok });
    setTimeout(() => setStatusMsg(null), 3000);
  };

  const fetchProducts = useCallback(async () => {
    setProductsLoading(true);
    try {
      const [pRes, sRes] = await Promise.all([fetch(`${API_BASE}/products`), fetch(`${API_BASE}/admin/stats`)]);
      setProducts(await pRes.json());
      setProductStats(await sRes.json());
    } catch { notify("Failed to load products", false); }
    finally { setProductsLoading(false); }
  }, []);

  const fetchOrders = useCallback(async () => {
    setOrdersLoading(true);
    try {
      const [oRes, sRes] = await Promise.all([fetch(`${API_BASE}/orders`), fetch(`${API_BASE}/admin/order-stats`)]);
      setOrders(await oRes.json());
      setOrderStats(await sRes.json());
    } catch { notify("Failed to load orders", false); }
    finally { setOrdersLoading(false); }
  }, []);

  useEffect(() => { fetchProducts(); }, [fetchProducts]);
  useEffect(() => { fetchOrders(); }, [fetchOrders]);

  // Products actions
  const handleSeedProducts = async () => {
    setSeeding(true);
    try {
      const res = await fetch(`${API_BASE}/admin/seed`, { method: "POST" });
      const data = await res.json();
      notify(data.message || "Seeded");
      fetchProducts();
    } catch { notify("Seed failed", false); }
    finally { setSeeding(false); }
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
        method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(editForm),
      });
      if (!res.ok) throw new Error();
      notify("Product updated");
      setEditModal(null);
      fetchProducts();
    } catch { notify("Update failed", false); }
    finally { setSaving(false); }
  };

  const toggleField = async (p: Product, field: "inStock" | "featured") => {
    try {
      await fetch(`${API_BASE}/products/${p.id}`, {
        method: "PUT", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ [field]: !p[field] }),
      });
      setProducts((prev) => prev.map((x) => x.id === p.id ? { ...x, [field]: !x[field] } : x));
      fetchProducts();
    } catch { notify("Update failed", false); }
  };

  const deleteProduct = async (id: number) => {
    if (!confirm("Delete this product?")) return;
    try {
      await fetch(`${API_BASE}/products/${id}`, { method: "DELETE" });
      notify("Product deleted");
      fetchProducts();
    } catch { notify("Delete failed", false); }
  };

  const saveAdd = async () => {
    setSaving(true);
    try {
      const res = await fetch(`${API_BASE}/products`, {
        method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(addForm),
      });
      if (!res.ok) throw new Error();
      notify("Product added");
      setAddModal(false);
      setAddForm({ name: "", priceInCents: 0, category: "apparel", imageKey: "", inStock: true, featured: false });
      fetchProducts();
    } catch { notify("Failed to add product", false); }
    finally { setSaving(false); }
  };

  // Orders actions
  const handleSeedOrders = async () => {
    setSeedingOrders(true);
    try {
      const res = await fetch(`${API_BASE}/admin/seed-orders`, { method: "POST" });
      const data = await res.json();
      notify(data.message || "Orders seeded");
      fetchOrders();
    } catch { notify("Seed failed", false); }
    finally { setSeedingOrders(false); }
  };

  const updateOrderStatus = async (id: number, status: OrderStatus) => {
    try {
      const res = await fetch(`${API_BASE}/orders/${id}`, {
        method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ status }),
      });
      if (!res.ok) throw new Error();
      setOrders((prev) => prev.map((o) => o.id === id ? { ...o, status } : o));
      setEditingOrderStatus(null);
      fetchOrders();
      notify("Status updated");
    } catch { notify("Update failed", false); }
  };

  const deleteOrder = async (id: number) => {
    if (!confirm("Delete this order?")) return;
    try {
      await fetch(`${API_BASE}/orders/${id}`, { method: "DELETE" });
      notify("Order deleted");
      fetchOrders();
    } catch { notify("Delete failed", false); }
  };

  const saveAddOrder = async () => {
    if (!addOrderForm.customerName || !addOrderForm.customerEmail) {
      notify("Name and email are required", false);
      return;
    }
    setSaving(true);
    try {
      const res = await fetch(`${API_BASE}/orders`, {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...addOrderForm, totalInCents: 0, items: [] }),
      });
      if (!res.ok) throw new Error();
      notify("Order created");
      setAddOrderModal(false);
      setAddOrderForm({ customerName: "", customerEmail: "", status: "pending", notes: "" });
      fetchOrders();
    } catch { notify("Failed to create order", false); }
    finally { setSaving(false); }
  };

  const filteredProducts = products.filter((p) =>
    (categoryFilter === "all" || p.category === categoryFilter) &&
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  const filteredOrders = orders.filter((o) =>
    (statusFilter === "all" || o.status === statusFilter) &&
    (o.customerName.toLowerCase().includes(orderSearch.toLowerCase()) ||
      o.customerEmail.toLowerCase().includes(orderSearch.toLowerCase()) ||
      String(o.id).includes(orderSearch))
  );

  return (
    <div className="min-h-screen bg-black text-white font-sans">
      {statusMsg && (
        <div className={`fixed top-4 right-4 z-50 px-5 py-3 text-sm tracking-wide border ${statusMsg.ok ? "bg-zinc-900 border-zinc-700 text-white" : "bg-red-950 border-red-800 text-red-300"}`}>
          {statusMsg.text}
        </div>
      )}

      {/* Header */}
      <header className="border-b border-zinc-800 px-8 py-5 flex items-center justify-between">
        <div>
          <div className="text-xs tracking-[0.4em] text-zinc-500 uppercase">23 Twentythree</div>
          <div className="text-lg tracking-widest uppercase font-light">Admin Dashboard</div>
        </div>
        <div className="flex items-center gap-3">
          {tab === "products" && products.length === 0 && !productsLoading && (
            <button onClick={handleSeedProducts} disabled={seeding}
              className="flex items-center gap-2 border border-zinc-600 text-zinc-300 px-4 py-2 text-xs tracking-widest uppercase hover:bg-zinc-900 transition-colors disabled:opacity-50">
              <RefreshCw size={12} className={seeding ? "animate-spin" : ""} />
              {seeding ? "Seeding…" : "Seed Products"}
            </button>
          )}
          {tab === "orders" && orders.length === 0 && !ordersLoading && (
            <button onClick={handleSeedOrders} disabled={seedingOrders}
              className="flex items-center gap-2 border border-zinc-600 text-zinc-300 px-4 py-2 text-xs tracking-widest uppercase hover:bg-zinc-900 transition-colors disabled:opacity-50">
              <RefreshCw size={12} className={seedingOrders ? "animate-spin" : ""} />
              {seedingOrders ? "Seeding…" : "Seed Orders"}
            </button>
          )}
          {tab === "products" && (
            <button onClick={() => setAddModal(true)}
              className="flex items-center gap-2 bg-white text-black px-4 py-2 text-xs tracking-widest uppercase hover:bg-zinc-200 transition-colors">
              <Plus size={12} /> Add Product
            </button>
          )}
          {tab === "orders" && (
            <button onClick={() => setAddOrderModal(true)}
              className="flex items-center gap-2 bg-white text-black px-4 py-2 text-xs tracking-widest uppercase hover:bg-zinc-200 transition-colors">
              <Plus size={12} /> New Order
            </button>
          )}
          <a href="/" className="border border-zinc-800 text-zinc-500 px-4 py-2 text-xs tracking-widest uppercase hover:text-white hover:border-zinc-600 transition-colors">
            View Store
          </a>
        </div>
      </header>

      {/* Tabs */}
      <div className="border-b border-zinc-800 px-8">
        <div className="flex gap-0">
          {(["products", "orders"] as const).map((t) => (
            <button key={t} onClick={() => setTab(t)}
              className={`px-6 py-4 text-xs tracking-widest uppercase transition-colors border-b-2 -mb-px ${tab === t ? "border-white text-white" : "border-transparent text-zinc-500 hover:text-zinc-300"}`}>
              {t === "products" ? <span className="flex items-center gap-2"><Package size={12} />Products</span> : <span className="flex items-center gap-2"><ShoppingBag size={12} />Orders</span>}
            </button>
          ))}
        </div>
      </div>

      <div className="px-8 py-8 space-y-8">

        {/* ── PRODUCTS TAB ── */}
        {tab === "products" && (
          <>
            {productStats && (
              <>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <StatCard icon={Package} label="Total Products" value={productStats.total} />
                  <StatCard icon={TrendingUp} label="In Stock" value={productStats.inStock} sub={`${productStats.outOfStock} out of stock`} />
                  <StatCard icon={Star} label="Featured" value={productStats.featured} />
                  <StatCard icon={AlertCircle} label="Avg Price" value={formatPrice(productStats.avgPrice)} sub={`${formatPrice(productStats.minPrice)} – ${formatPrice(productStats.maxPrice)}`} />
                </div>
                <div className="bg-zinc-900 border border-zinc-800 p-6">
                  <div className="text-xs tracking-widest uppercase text-zinc-500 mb-5">By Category</div>
                  <div className="grid grid-cols-3 md:grid-cols-5 lg:grid-cols-9 gap-3">
                    {Object.entries(productStats.byCategory).map(([cat, count]) => (
                      <button key={cat} onClick={() => setCategoryFilter(cat)}
                        className={`text-center p-3 border transition-colors ${categoryFilter === cat ? "border-white text-white" : "border-zinc-800 text-zinc-500 hover:border-zinc-600 hover:text-zinc-300"}`}>
                        <div className="text-2xl font-light">{count}</div>
                        <div className="text-xs tracking-wider uppercase mt-1">{CATEGORY_LABELS[cat] ?? cat}</div>
                      </button>
                    ))}
                  </div>
                </div>
              </>
            )}

            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="relative flex-1 max-w-sm">
                  <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" />
                  <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search products…"
                    className="w-full bg-zinc-900 border border-zinc-800 text-white pl-9 pr-4 py-2.5 text-sm focus:outline-none focus:border-zinc-600 placeholder-zinc-600" />
                </div>
                <div className="relative">
                  <select value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)}
                    className="appearance-none bg-zinc-900 border border-zinc-800 text-white px-4 pr-8 py-2.5 text-sm focus:outline-none focus:border-zinc-600">
                    <option value="all">All Categories</option>
                    {Object.entries(CATEGORY_LABELS).map(([c, l]) => <option key={c} value={c}>{l}</option>)}
                  </select>
                  <ChevronDown size={12} className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500 pointer-events-none" />
                </div>
                <div className="text-xs text-zinc-600 self-center tracking-wider">{filteredProducts.length} PRODUCTS</div>
              </div>

              {productsLoading ? (
                <div className="py-24 text-center text-zinc-600 text-sm tracking-widest">LOADING…</div>
              ) : filteredProducts.length === 0 ? (
                <div className="py-24 text-center">
                  <div className="text-zinc-600 text-sm tracking-widest mb-4">NO PRODUCTS FOUND</div>
                  {products.length === 0 && (
                    <button onClick={handleSeedProducts} disabled={seeding}
                      className="border border-zinc-700 text-zinc-400 px-6 py-3 text-xs tracking-widest uppercase hover:bg-zinc-900 transition-colors">
                      {seeding ? "Seeding…" : "Seed Products from Catalog"}
                    </button>
                  )}
                </div>
              ) : (
                <div className="border border-zinc-800">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-zinc-800 text-zinc-500">
                        {["ID", "Name", "Category", "Price", "In Stock", "Featured", ""].map((h, i) => (
                          <th key={i} className={`px-5 py-3 text-xs tracking-widest uppercase font-normal ${i >= 3 ? "text-center" : "text-left"} ${i === 3 ? "text-right" : ""}`}>{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {filteredProducts.map((p, i) => (
                        <tr key={p.id} className={`border-b border-zinc-900 hover:bg-zinc-900/50 transition-colors ${i % 2 === 0 ? "" : "bg-zinc-950"}`}>
                          <td className="px-5 py-3.5 text-zinc-600 font-mono text-xs">{p.id}</td>
                          <td className="px-5 py-3.5 text-white">{p.name}</td>
                          <td className="px-5 py-3.5">
                            <span className="text-xs border border-zinc-700 text-zinc-400 px-2 py-0.5 tracking-wider uppercase">{CATEGORY_LABELS[p.category] ?? p.category}</span>
                          </td>
                          <td className="px-5 py-3.5 text-right font-mono text-zinc-300">{formatPrice(p.priceInCents)}</td>
                          <td className="px-5 py-3.5 text-center"><Toggle on={p.inStock} onClick={() => toggleField(p, "inStock")} /></td>
                          <td className="px-5 py-3.5 text-center"><Toggle on={p.featured} yellow onClick={() => toggleField(p, "featured")} /></td>
                          <td className="px-5 py-3.5">
                            <div className="flex items-center justify-end gap-2">
                              <button onClick={() => openEdit(p)} className="p-1.5 text-zinc-600 hover:text-white transition-colors"><Edit2 size={13} /></button>
                              <button onClick={() => deleteProduct(p.id)} className="p-1.5 text-zinc-600 hover:text-red-400 transition-colors"><Trash2 size={13} /></button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </>
        )}

        {/* ── ORDERS TAB ── */}
        {tab === "orders" && (
          <>
            {orderStats && (
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <StatCard icon={ShoppingBag} label="Total Orders" value={orderStats.total} />
                <StatCard icon={DollarSign} label="Total Revenue" value={formatPrice(orderStats.totalRevenue)} sub="Excl. cancelled" />
                <StatCard icon={TrendingUp} label="Avg Order" value={formatPrice(orderStats.avgOrderValue)} />
                <StatCard icon={Clock} label="Pending" value={orderStats.byStatus["pending"] ?? 0} sub={`${orderStats.byStatus["processing"] ?? 0} processing`} />
              </div>
            )}

            {/* Status breakdown */}
            {orderStats && Object.keys(orderStats.byStatus).length > 0 && (
              <div className="bg-zinc-900 border border-zinc-800 p-6">
                <div className="text-xs tracking-widest uppercase text-zinc-500 mb-5">By Status</div>
                <div className="flex flex-wrap gap-3">
                  {["all", ...ORDER_STATUSES].map((s) => {
                    const count = s === "all" ? orderStats.total : (orderStats.byStatus[s] ?? 0);
                    return (
                      <button key={s} onClick={() => setStatusFilter(s)}
                        className={`px-4 py-2 border text-xs tracking-widest uppercase transition-colors ${statusFilter === s ? "border-white text-white" : "border-zinc-800 text-zinc-500 hover:border-zinc-600 hover:text-zinc-300"}`}>
                        {count} {s}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Orders search + list */}
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="relative flex-1 max-w-sm">
                  <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" />
                  <input value={orderSearch} onChange={(e) => setOrderSearch(e.target.value)} placeholder="Search by name, email, or order ID…"
                    className="w-full bg-zinc-900 border border-zinc-800 text-white pl-9 pr-4 py-2.5 text-sm focus:outline-none focus:border-zinc-600 placeholder-zinc-600" />
                </div>
                <div className="relative">
                  <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}
                    className="appearance-none bg-zinc-900 border border-zinc-800 text-white px-4 pr-8 py-2.5 text-sm focus:outline-none focus:border-zinc-600">
                    <option value="all">All Statuses</option>
                    {ORDER_STATUSES.map((s) => <option key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</option>)}
                  </select>
                  <ChevronDown size={12} className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500 pointer-events-none" />
                </div>
                <div className="text-xs text-zinc-600 self-center tracking-wider">{filteredOrders.length} ORDERS</div>
              </div>

              {ordersLoading ? (
                <div className="py-24 text-center text-zinc-600 text-sm tracking-widest">LOADING…</div>
              ) : filteredOrders.length === 0 ? (
                <div className="py-24 text-center">
                  <div className="text-zinc-600 text-sm tracking-widest mb-4">NO ORDERS FOUND</div>
                  {orders.length === 0 && (
                    <button onClick={handleSeedOrders} disabled={seedingOrders}
                      className="border border-zinc-700 text-zinc-400 px-6 py-3 text-xs tracking-widest uppercase hover:bg-zinc-900 transition-colors">
                      {seedingOrders ? "Seeding…" : "Seed Sample Orders"}
                    </button>
                  )}
                </div>
              ) : (
                <div className="border border-zinc-800 divide-y divide-zinc-900">
                  {filteredOrders.map((order) => (
                    <div key={order.id}>
                      <div className="flex items-center gap-4 px-5 py-4 hover:bg-zinc-900/40 transition-colors">
                        <button onClick={() => setExpandedOrder(expandedOrder === order.id ? null : order.id)}
                          className="text-zinc-600 hover:text-white transition-colors">
                          <ChevronRight size={14} className={`transition-transform ${expandedOrder === order.id ? "rotate-90" : ""}`} />
                        </button>
                        <div className="text-zinc-600 font-mono text-xs w-8">#{order.id}</div>
                        <div className="flex-1 min-w-0">
                          <div className="text-white text-sm">{order.customerName}</div>
                          <div className="text-zinc-500 text-xs">{order.customerEmail}</div>
                        </div>
                        <div className="text-zinc-400 text-xs hidden md:block">{formatDate(order.createdAt)}</div>
                        <div className="text-xs hidden sm:block">{order.items.length} item{order.items.length !== 1 ? "s" : ""}</div>
                        <div className="font-mono text-sm text-zinc-300 w-20 text-right">{formatPrice(order.totalInCents)}</div>

                        {/* Status badge / editor */}
                        {editingOrderStatus === order.id ? (
                          <div className="relative">
                            <select defaultValue={order.status} autoFocus
                              onBlur={() => setEditingOrderStatus(null)}
                              onChange={(e) => updateOrderStatus(order.id, e.target.value as OrderStatus)}
                              className="appearance-none bg-zinc-900 border border-zinc-600 text-white px-3 pr-7 py-1 text-xs focus:outline-none">
                              {ORDER_STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
                            </select>
                            <ChevronDown size={10} className="absolute right-2 top-1/2 -translate-y-1/2 text-zinc-500 pointer-events-none" />
                          </div>
                        ) : (
                          <button onClick={() => setEditingOrderStatus(order.id)}
                            className={`text-xs border px-2 py-0.5 tracking-wider uppercase transition-colors hover:opacity-80 ${STATUS_STYLES[order.status]}`}>
                            {order.status}
                          </button>
                        )}

                        <button onClick={() => deleteOrder(order.id)} className="p-1.5 text-zinc-600 hover:text-red-400 transition-colors"><Trash2 size={13} /></button>
                      </div>

                      {/* Expanded items */}
                      {expandedOrder === order.id && (
                        <div className="bg-zinc-950 border-t border-zinc-900 px-14 py-4 space-y-3">
                          {order.notes && (
                            <div className="text-xs text-zinc-500 italic mb-3">Note: {order.notes}</div>
                          )}
                          {order.items.length === 0 ? (
                            <div className="text-xs text-zinc-600 tracking-wider">No items recorded</div>
                          ) : (
                            <table className="w-full text-xs">
                              <thead>
                                <tr className="text-zinc-600 border-b border-zinc-900">
                                  <th className="text-left pb-2 font-normal tracking-wider uppercase">Item</th>
                                  <th className="text-left pb-2 font-normal tracking-wider uppercase">Category</th>
                                  <th className="text-center pb-2 font-normal tracking-wider uppercase">Qty</th>
                                  <th className="text-right pb-2 font-normal tracking-wider uppercase">Price</th>
                                  <th className="text-right pb-2 font-normal tracking-wider uppercase">Subtotal</th>
                                </tr>
                              </thead>
                              <tbody className="divide-y divide-zinc-900">
                                {order.items.map((item) => (
                                  <tr key={item.id}>
                                    <td className="py-2 text-zinc-300">{item.productName}</td>
                                    <td className="py-2 text-zinc-600 uppercase tracking-wider">{CATEGORY_LABELS[item.category] ?? item.category}</td>
                                    <td className="py-2 text-center text-zinc-400">{item.quantity}</td>
                                    <td className="py-2 text-right font-mono text-zinc-400">{formatPrice(item.priceInCents)}</td>
                                    <td className="py-2 text-right font-mono text-zinc-300">{formatPrice(item.priceInCents * item.quantity)}</td>
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          )}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </>
        )}
      </div>

      {/* Edit Product Modal */}
      {editModal && (
        <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4">
          <div className="bg-zinc-900 border border-zinc-800 w-full max-w-md">
            <div className="flex items-center justify-between px-6 py-4 border-b border-zinc-800">
              <div className="text-xs tracking-widest uppercase text-zinc-400">Edit Product</div>
              <button onClick={() => setEditModal(null)} className="text-zinc-600 hover:text-white"><X size={16} /></button>
            </div>
            <div className="p-6 space-y-4">
              {[
                { label: "Name", key: "name", type: "text", value: editForm.name },
                { label: "Price (cents)", key: "priceInCents", type: "number", value: editForm.priceInCents },
              ].map(({ label, key, type, value }) => (
                <div key={key}>
                  <label className="text-xs tracking-widest uppercase text-zinc-500 block mb-1.5">{label}</label>
                  <input type={type} value={value}
                    onChange={(e) => setEditForm((f) => ({ ...f, [key]: type === "number" ? Number(e.target.value) : e.target.value }))}
                    className="w-full bg-black border border-zinc-800 text-white px-4 py-2.5 text-sm focus:outline-none focus:border-zinc-600" />
                  {key === "priceInCents" && <div className="text-xs text-zinc-600 mt-1">{formatPrice(editForm.priceInCents)}</div>}
                </div>
              ))}
              <div>
                <label className="text-xs tracking-widest uppercase text-zinc-500 block mb-1.5">Category</label>
                <div className="relative">
                  <select value={editForm.category} onChange={(e) => setEditForm((f) => ({ ...f, category: e.target.value }))}
                    className="w-full appearance-none bg-black border border-zinc-800 text-white px-4 pr-8 py-2.5 text-sm focus:outline-none focus:border-zinc-600">
                    {Object.entries(CATEGORY_LABELS).map(([c, l]) => <option key={c} value={c}>{l}</option>)}
                  </select>
                  <ChevronDown size={12} className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500 pointer-events-none" />
                </div>
              </div>
              <div className="flex gap-6">
                {(["inStock", "featured"] as const).map((field) => (
                  <label key={field} className="flex items-center gap-2 cursor-pointer"
                    onClick={() => setEditForm((f) => ({ ...f, [field]: !f[field] }))}>
                    <Toggle on={editForm[field]} yellow={field === "featured"} onClick={() => {}} />
                    <span className="text-xs tracking-wider uppercase text-zinc-400">{field === "inStock" ? "In Stock" : "Featured"}</span>
                  </label>
                ))}
              </div>
            </div>
            <div className="flex gap-3 px-6 pb-6">
              <button onClick={saveEdit} disabled={saving}
                className="flex-1 bg-white text-black py-2.5 text-xs tracking-widest uppercase hover:bg-zinc-200 transition-colors disabled:opacity-50">
                {saving ? "Saving…" : "Save Changes"}
              </button>
              <button onClick={() => setEditModal(null)}
                className="flex-1 border border-zinc-700 text-zinc-400 py-2.5 text-xs tracking-widest uppercase hover:bg-zinc-800 transition-colors">
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add Product Modal */}
      {addModal && (
        <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4">
          <div className="bg-zinc-900 border border-zinc-800 w-full max-w-md">
            <div className="flex items-center justify-between px-6 py-4 border-b border-zinc-800">
              <div className="text-xs tracking-widest uppercase text-zinc-400">Add Product</div>
              <button onClick={() => setAddModal(false)} className="text-zinc-600 hover:text-white"><X size={16} /></button>
            </div>
            <div className="p-6 space-y-4">
              {[
                { label: "Name", key: "name", type: "text", value: addForm.name, placeholder: "" },
                { label: "Price (cents)", key: "priceInCents", type: "number", value: addForm.priceInCents, placeholder: "" },
                { label: "Image Key", key: "imageKey", type: "text", value: addForm.imageKey, placeholder: "e.g. design-hoodie-black" },
              ].map(({ label, key, type, value, placeholder }) => (
                <div key={key}>
                  <label className="text-xs tracking-widest uppercase text-zinc-500 block mb-1.5">{label}</label>
                  <input type={type} value={value} placeholder={placeholder}
                    onChange={(e) => setAddForm((f) => ({ ...f, [key]: type === "number" ? Number(e.target.value) : e.target.value }))}
                    className="w-full bg-black border border-zinc-800 text-white px-4 py-2.5 text-sm focus:outline-none focus:border-zinc-600 placeholder-zinc-700" />
                  {key === "priceInCents" && <div className="text-xs text-zinc-600 mt-1">{formatPrice(addForm.priceInCents)}</div>}
                </div>
              ))}
              <div>
                <label className="text-xs tracking-widest uppercase text-zinc-500 block mb-1.5">Category</label>
                <div className="relative">
                  <select value={addForm.category} onChange={(e) => setAddForm((f) => ({ ...f, category: e.target.value }))}
                    className="w-full appearance-none bg-black border border-zinc-800 text-white px-4 pr-8 py-2.5 text-sm focus:outline-none focus:border-zinc-600">
                    {Object.entries(CATEGORY_LABELS).map(([c, l]) => <option key={c} value={c}>{l}</option>)}
                  </select>
                  <ChevronDown size={12} className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500 pointer-events-none" />
                </div>
              </div>
            </div>
            <div className="flex gap-3 px-6 pb-6">
              <button onClick={saveAdd} disabled={saving}
                className="flex-1 bg-white text-black py-2.5 text-xs tracking-widest uppercase hover:bg-zinc-200 transition-colors disabled:opacity-50">
                {saving ? "Adding…" : "Add Product"}
              </button>
              <button onClick={() => setAddModal(false)}
                className="flex-1 border border-zinc-700 text-zinc-400 py-2.5 text-xs tracking-widest uppercase hover:bg-zinc-800 transition-colors">
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add Order Modal */}
      {addOrderModal && (
        <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4">
          <div className="bg-zinc-900 border border-zinc-800 w-full max-w-md">
            <div className="flex items-center justify-between px-6 py-4 border-b border-zinc-800">
              <div className="text-xs tracking-widest uppercase text-zinc-400">New Order</div>
              <button onClick={() => setAddOrderModal(false)} className="text-zinc-600 hover:text-white"><X size={16} /></button>
            </div>
            <div className="p-6 space-y-4">
              {[
                { label: "Customer Name", key: "customerName", value: addOrderForm.customerName },
                { label: "Customer Email", key: "customerEmail", value: addOrderForm.customerEmail },
                { label: "Notes", key: "notes", value: addOrderForm.notes },
              ].map(({ label, key, value }) => (
                <div key={key}>
                  <label className="text-xs tracking-widest uppercase text-zinc-500 block mb-1.5">{label}</label>
                  <input value={value}
                    onChange={(e) => setAddOrderForm((f) => ({ ...f, [key]: e.target.value }))}
                    className="w-full bg-black border border-zinc-800 text-white px-4 py-2.5 text-sm focus:outline-none focus:border-zinc-600" />
                </div>
              ))}
              <div>
                <label className="text-xs tracking-widest uppercase text-zinc-500 block mb-1.5">Status</label>
                <div className="relative">
                  <select value={addOrderForm.status} onChange={(e) => setAddOrderForm((f) => ({ ...f, status: e.target.value as OrderStatus }))}
                    className="w-full appearance-none bg-black border border-zinc-800 text-white px-4 pr-8 py-2.5 text-sm focus:outline-none focus:border-zinc-600">
                    {ORDER_STATUSES.map((s) => <option key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</option>)}
                  </select>
                  <ChevronDown size={12} className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500 pointer-events-none" />
                </div>
              </div>
            </div>
            <div className="flex gap-3 px-6 pb-6">
              <button onClick={saveAddOrder} disabled={saving}
                className="flex-1 bg-white text-black py-2.5 text-xs tracking-widest uppercase hover:bg-zinc-200 transition-colors disabled:opacity-50">
                {saving ? "Creating…" : "Create Order"}
              </button>
              <button onClick={() => setAddOrderModal(false)}
                className="flex-1 border border-zinc-700 text-zinc-400 py-2.5 text-xs tracking-widest uppercase hover:bg-zinc-800 transition-colors">
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
