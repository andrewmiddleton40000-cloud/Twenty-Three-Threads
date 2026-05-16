import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Minus, Plus, ShoppingCart } from "lucide-react";
import { useCart } from "@/context/CartContext";
import CheckoutModal from "./CheckoutModal";

function formatPrice(cents: number) {
  return `$${(cents / 100).toLocaleString("en-US", { minimumFractionDigits: 0 })}`;
}

export default function CartDrawer() {
  const { items, isOpen, closeCart, removeItem, updateQty, totalCents, totalItems } = useCart();
  const [checkoutOpen, setCheckoutOpen] = useState(false);

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/60 z-[55]"
              onClick={closeCart}
            />

            {/* Drawer */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="fixed right-0 top-0 bottom-0 w-full max-w-sm bg-zinc-950 border-l border-zinc-800 z-[56] flex flex-col text-white"
            >
              {/* Header */}
              <div className="flex items-center justify-between px-6 py-5 border-b border-zinc-800">
                <div className="flex items-center gap-2">
                  <ShoppingCart size={16} />
                  <span className="text-xs font-bold tracking-[0.3em] uppercase">
                    Cart {totalItems > 0 ? `[${totalItems}]` : ""}
                  </span>
                </div>
                <button onClick={closeCart} className="text-zinc-500 hover:text-white transition-colors">
                  <X size={18} />
                </button>
              </div>

              {/* Items */}
              <div className="flex-1 overflow-y-auto">
                {items.length === 0 ? (
                  <div className="flex flex-col items-center justify-center h-full gap-4 text-center px-8">
                    <ShoppingCart size={32} className="text-zinc-700" />
                    <p className="text-zinc-500 text-sm tracking-wide">Your cart is empty</p>
                  </div>
                ) : (
                  <div className="divide-y divide-zinc-900">
                    {items.map((item) => (
                      <div key={item.id} className="flex gap-4 px-6 py-4">
                        <img
                          src={item.img}
                          alt={item.name}
                          className="w-20 h-24 object-cover flex-shrink-0 bg-zinc-900"
                        />
                        <div className="flex-1 min-w-0">
                          <div className="flex justify-between gap-2">
                            <p className="text-sm font-bold tracking-wide uppercase leading-tight">{item.name}</p>
                            <button
                              onClick={() => removeItem(item.id)}
                              className="text-zinc-600 hover:text-white transition-colors flex-shrink-0"
                            >
                              <X size={14} />
                            </button>
                          </div>
                          <p className="text-xs text-zinc-500 uppercase tracking-widest mt-0.5">{item.category}</p>
                          <div className="flex items-center justify-between mt-3">
                            {/* Qty controls */}
                            <div className="flex items-center border border-zinc-800">
                              <button
                                onClick={() => updateQty(item.id, item.quantity - 1)}
                                className="w-8 h-8 flex items-center justify-center text-zinc-500 hover:text-white hover:bg-zinc-800 transition-colors"
                              >
                                <Minus size={12} />
                              </button>
                              <span className="w-8 text-center text-sm">{item.quantity}</span>
                              <button
                                onClick={() => updateQty(item.id, item.quantity + 1)}
                                className="w-8 h-8 flex items-center justify-center text-zinc-500 hover:text-white hover:bg-zinc-800 transition-colors"
                              >
                                <Plus size={12} />
                              </button>
                            </div>
                            <span className="text-sm font-mono font-bold">
                              {formatPrice(item.priceInCents * item.quantity)}
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Footer */}
              {items.length > 0 && (
                <div className="border-t border-zinc-800 px-6 py-6 space-y-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-zinc-400 tracking-wide">Subtotal</span>
                    <span className="font-mono font-bold">{formatPrice(totalCents)}</span>
                  </div>
                  <p className="text-xs text-zinc-600">Shipping and taxes calculated at checkout.</p>
                  <button
                    onClick={() => { closeCart(); setCheckoutOpen(true); }}
                    className="w-full bg-[#b5f23d] text-black py-4 text-xs font-bold tracking-widest uppercase hover:bg-white transition-colors"
                  >
                    Checkout · {formatPrice(totalCents)}
                  </button>
                  <button
                    onClick={closeCart}
                    className="w-full border border-zinc-800 text-zinc-400 py-3 text-xs font-bold tracking-widest uppercase hover:bg-zinc-900 transition-colors"
                  >
                    Continue Shopping
                  </button>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <CheckoutModal isOpen={checkoutOpen} onClose={() => setCheckoutOpen(false)} />
    </>
  );
}
