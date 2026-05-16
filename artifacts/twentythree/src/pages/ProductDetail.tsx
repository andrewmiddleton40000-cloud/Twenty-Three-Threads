import { useState } from "react";
import { useParams, useLocation } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ShoppingCart, Check, ChevronDown } from "lucide-react";
import { getProductById, getRelatedProducts, parsePriceToCents, CATEGORY_LABELS } from "@/data/products";
import { useCart } from "@/context/CartContext";
import CartDrawer from "@/components/CartDrawer";
import { Link } from "wouter";

export default function ProductDetail() {
  const { id } = useParams<{ id: string }>();
  const [, navigate] = useLocation();
  const product = getProductById(Number(id));
  const { addItem, totalItems, openCart } = useCart();

  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [added, setAdded] = useState(false);
  const [sizeError, setSizeError] = useState(false);
  const [detailsOpen, setDetailsOpen] = useState(false);

  if (!product) {
    return (
      <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center gap-6">
        <div className="text-6xl font-black tracking-tighter">404</div>
        <p className="text-zinc-500 tracking-widest text-sm uppercase">Product not found</p>
        <Link href="/" className="border border-zinc-700 text-zinc-400 px-6 py-3 text-xs tracking-widest uppercase hover:bg-zinc-900 transition-colors">
          Back to Shop
        </Link>
      </div>
    );
  }

  const related = getRelatedProducts(product);
  const needsSize = product.sizes.length > 0;
  const categoryLabel = CATEGORY_LABELS[product.category] ?? product.category;

  const handleAddToCart = () => {
    if (needsSize && !selectedSize) {
      setSizeError(true);
      setTimeout(() => setSizeError(false), 1500);
      return;
    }
    addItem({
      id: product.id,
      name: product.name + (selectedSize ? ` — ${selectedSize}` : ""),
      price: product.price,
      priceInCents: parsePriceToCents(product.price),
      category: product.category,
      img: product.img,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Noise overlay */}
      <div className="fixed inset-0 z-50 pointer-events-none opacity-[0.03] mix-blend-overlay bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />

      {/* Sticky nav */}
      <nav className="sticky top-0 z-40 bg-background/90 backdrop-blur-md border-b border-border/50 px-6 lg:px-12 py-4 flex items-center justify-between">
        <button
          onClick={() => navigate("/")}
          className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors group"
        >
          <ArrowLeft size={16} className="group-hover:-translate-x-0.5 transition-transform" />
          <span className="text-xs font-bold tracking-widest uppercase">Back</span>
        </button>

        <div className="text-2xl font-display font-black tracking-tighter cursor-pointer" onClick={() => navigate("/")}>23</div>

        <button onClick={openCart} className="flex items-center gap-2 group hover:text-primary transition-colors">
          <span className="text-xs font-bold tracking-widest">CART [{totalItems}]</span>
          <ShoppingCart size={18} />
        </button>
      </nav>

      {/* Main content */}
      <div className="container mx-auto px-6 lg:px-12 py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">

          {/* ── LEFT: Image ── */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="relative"
          >
            <div className="aspect-[3/4] bg-card overflow-hidden sticky top-24">
              <motion.img
                src={product.img}
                alt={product.name}
                className="w-full h-full object-cover"
                whileHover={{ scale: 1.04 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              />
              {/* Category badge */}
              <div className="absolute top-4 left-4">
                <span className="bg-black/70 backdrop-blur-sm text-white text-xs tracking-widest uppercase px-3 py-1.5 border border-white/10">
                  {categoryLabel}
                </span>
              </div>
            </div>
          </motion.div>

          {/* ── RIGHT: Details ── */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col gap-8 lg:pt-4"
          >
            {/* Breadcrumb */}
            <div className="flex items-center gap-2 text-xs text-muted-foreground tracking-widest uppercase">
              <Link href="/" className="hover:text-foreground transition-colors">Shop</Link>
              <span>/</span>
              <Link href={`/?cat=${product.category}`} className="hover:text-foreground transition-colors">{categoryLabel}</Link>
            </div>

            {/* Name + Price */}
            <div>
              <h1 className="text-4xl lg:text-5xl font-display font-black tracking-tighter uppercase leading-tight mb-4">
                {product.name}
              </h1>
              <div className="text-3xl font-light text-primary tracking-tight">{product.price}</div>
            </div>

            {/* Description */}
            <p className="text-muted-foreground leading-relaxed text-sm lg:text-base">
              {product.description}
            </p>

            {/* Size selector */}
            {needsSize && (
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-bold tracking-widest uppercase">
                    Select Size
                    {selectedSize && <span className="text-primary ml-2">— {selectedSize}</span>}
                  </span>
                  <span className="text-xs text-muted-foreground tracking-wider cursor-pointer hover:text-foreground transition-colors">Size Guide</span>
                </div>
                <AnimatePresence>
                  {sizeError && (
                    <motion.p
                      initial={{ opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="text-red-400 text-xs tracking-wide mb-2"
                    >
                      Please select a size before adding to cart.
                    </motion.p>
                  )}
                </AnimatePresence>
                <div className="grid grid-cols-6 gap-2">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => { setSelectedSize(size); setSizeError(false); }}
                      className={`py-3 text-xs font-bold tracking-widest border transition-all duration-200 ${
                        selectedSize === size
                          ? "bg-primary text-black border-primary"
                          : "border-border text-muted-foreground hover:border-foreground hover:text-foreground"
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Add to cart */}
            <motion.button
              onClick={handleAddToCart}
              className={`w-full py-5 text-sm font-bold tracking-widest uppercase flex items-center justify-center gap-3 transition-all duration-300 ${
                added
                  ? "bg-green-500 text-black"
                  : "bg-primary text-black hover:bg-white"
              }`}
              whileTap={{ scale: 0.98 }}
            >
              <AnimatePresence mode="wait">
                {added ? (
                  <motion.span
                    key="added"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    className="flex items-center gap-2"
                  >
                    <Check size={16} /> Added to Cart
                  </motion.span>
                ) : (
                  <motion.span
                    key="add"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    className="flex items-center gap-2"
                  >
                    <ShoppingCart size={16} /> Add to Cart
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>

            {/* Product details accordion */}
            <div className="border-t border-border pt-6">
              <button
                onClick={() => setDetailsOpen((v) => !v)}
                className="w-full flex items-center justify-between text-left group"
              >
                <span className="text-xs font-bold tracking-widest uppercase">Product Details</span>
                <ChevronDown
                  size={16}
                  className={`text-muted-foreground transition-transform duration-300 ${detailsOpen ? "rotate-180" : ""}`}
                />
              </button>
              <AnimatePresence>
                {detailsOpen && (
                  <motion.ul
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="pt-4 space-y-2">
                      {product.details.map((d, i) => (
                        <li key={i} className="text-sm text-muted-foreground flex items-center gap-2">
                          <span className="w-1 h-1 bg-primary rounded-full flex-shrink-0" />
                          {d}
                        </li>
                      ))}
                    </div>
                  </motion.ul>
                )}
              </AnimatePresence>
            </div>

            {/* Shipping note */}
            <p className="text-xs text-muted-foreground tracking-wide border-t border-border pt-4">
              Free shipping on orders over $300 · Returns within 14 days · Ships within 3–5 business days
            </p>
          </motion.div>
        </div>

        {/* ── Related Products ── */}
        {related.length > 0 && (
          <div className="mt-24 lg:mt-32">
            <div className="flex items-end justify-between mb-10">
              <h2 className="text-3xl lg:text-4xl font-display font-black tracking-tighter uppercase">
                You May Also Like
              </h2>
              <Link href="/" className="text-xs font-bold tracking-widest uppercase text-muted-foreground hover:text-foreground transition-colors hidden md:block">
                View All →
              </Link>
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
              {related.map((rel, i) => (
                <motion.div
                  key={rel.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.08, duration: 0.5 }}
                >
                  <Link href={`/product/${rel.id}`}>
                    <div className="group cursor-pointer">
                      <div className="relative aspect-[3/4] bg-card overflow-hidden mb-3">
                        <img
                          src={rel.img}
                          alt={rel.name}
                          className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                          <span className="text-white text-xs font-bold tracking-widest uppercase translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                            View Details
                          </span>
                        </div>
                      </div>
                      <p className="text-sm font-bold tracking-wide uppercase leading-tight">{rel.name}</p>
                      <p className="text-muted-foreground text-sm mt-1">{rel.price}</p>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        )}
      </div>

      <CartDrawer />
    </div>
  );
}
