import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, CheckCircle } from "lucide-react";
import { useCart } from "@/context/CartContext";

const API_BASE = `${import.meta.env.BASE_URL}api`.replace(/\/+/g, "/");

function formatPrice(cents: number) {
  return `$${(cents / 100).toLocaleString("en-US", { minimumFractionDigits: 0 })}`;
}

type Props = { isOpen: boolean; onClose: () => void };

export default function CheckoutModal({ isOpen, onClose }: Props) {
  const { items, totalCents, clearCart } = useCart();
  const [form, setForm] = useState({ name: "", email: "", notes: "" });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim()) {
      setError("Name and email are required.");
      return;
    }
    setError("");
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE}/orders`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customerName: form.name.trim(),
          customerEmail: form.email.trim(),
          status: "pending",
          totalInCents: totalCents,
          notes: form.notes.trim() || null,
          items: items.map((item) => ({
            productName: item.name,
            category: item.category,
            quantity: item.quantity,
            priceInCents: item.priceInCents,
          })),
        }),
      });
      if (!res.ok) throw new Error("Order failed");
      setSuccess(true);
      clearCart();
      setForm({ name: "", email: "", notes: "" });
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    setSuccess(false);
    setError("");
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/70 z-[60]"
            onClick={handleClose}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-[70] flex items-center justify-center p-4"
          >
            <div className="bg-zinc-950 border border-zinc-800 w-full max-w-md text-white">
              <div className="flex items-center justify-between px-6 py-5 border-b border-zinc-800">
                <div className="text-xs tracking-[0.3em] uppercase font-bold">Checkout</div>
                <button onClick={handleClose} className="text-zinc-500 hover:text-white transition-colors">
                  <X size={18} />
                </button>
              </div>

              {success ? (
                <div className="px-6 py-16 flex flex-col items-center text-center gap-4">
                  <CheckCircle size={40} className="text-green-400" />
                  <div className="text-xl font-bold tracking-wide">Order Placed</div>
                  <p className="text-zinc-400 text-sm leading-relaxed">
                    Thank you for your order. We'll be in touch shortly.
                  </p>
                  <button
                    onClick={handleClose}
                    className="mt-4 bg-white text-black px-8 py-3 text-xs font-bold tracking-widest uppercase hover:bg-zinc-200 transition-colors"
                  >
                    Continue Shopping
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit}>
                  {/* Order summary */}
                  <div className="px-6 py-4 border-b border-zinc-900 bg-zinc-900/50">
                    <div className="text-xs tracking-widest uppercase text-zinc-500 mb-3">Order Summary</div>
                    <div className="space-y-1.5 max-h-32 overflow-y-auto">
                      {items.map((item) => (
                        <div key={item.id} className="flex justify-between text-xs text-zinc-400">
                          <span>{item.name} × {item.quantity}</span>
                          <span className="font-mono">{formatPrice(item.priceInCents * item.quantity)}</span>
                        </div>
                      ))}
                    </div>
                    <div className="flex justify-between mt-3 pt-3 border-t border-zinc-800 text-sm font-bold">
                      <span>Total</span>
                      <span className="font-mono">{formatPrice(totalCents)}</span>
                    </div>
                  </div>

                  <div className="p-6 space-y-4">
                    {[
                      { label: "Full Name", key: "name", type: "text", placeholder: "Your name" },
                      { label: "Email", key: "email", type: "email", placeholder: "your@email.com" },
                      { label: "Notes (optional)", key: "notes", type: "text", placeholder: "Size preferences, special requests…" },
                    ].map(({ label, key, type, placeholder }) => (
                      <div key={key}>
                        <label className="text-xs tracking-widest uppercase text-zinc-500 block mb-1.5">{label}</label>
                        <input
                          type={type}
                          value={form[key as keyof typeof form]}
                          onChange={(e) => setForm((f) => ({ ...f, [key]: e.target.value }))}
                          placeholder={placeholder}
                          className="w-full bg-black border border-zinc-800 text-white px-4 py-2.5 text-sm focus:outline-none focus:border-zinc-500 placeholder-zinc-700"
                        />
                      </div>
                    ))}

                    {error && (
                      <p className="text-red-400 text-xs tracking-wide">{error}</p>
                    )}

                    <button
                      type="submit"
                      disabled={loading || items.length === 0}
                      className="w-full bg-[#b5f23d] text-black py-4 text-xs font-bold tracking-widest uppercase hover:bg-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed mt-2"
                    >
                      {loading ? "Placing Order…" : `Place Order · ${formatPrice(totalCents)}`}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
