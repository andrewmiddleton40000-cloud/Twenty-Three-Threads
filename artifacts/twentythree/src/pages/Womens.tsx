import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingCart, Menu, X, ArrowRight, ArrowLeft } from "lucide-react";
import { useCart } from "@/context/CartContext";
import CartDrawer from "@/components/CartDrawer";
import { Link, useLocation } from "wouter";
import { PRODUCTS } from "@/data/products";

import africanNdebele from "@/assets/african-ndebele.png";
import setCreamGold from "@/assets/set-cream-gold.png";
import safariRose from "@/assets/safari-rose.png";
import africanAdire from "@/assets/african-adire.png";

const LADIES_PRODUCT_IDS = new Set([
  103, 104, 105, 106, 107, 108, 109, 110, 111, 112, 113, 114, 115,
  61, 62, 63, 64, 65, 71, 72, 73, 74,
  11, 23, 42, 53,
]);

type FemTab = "all" | "ready-to-wear" | "intimates" | "bags";

const READY_TO_WEAR_IDS = new Set([103, 104, 105, 106, 107, 110, 111, 114, 115, 11, 23]);
const INTIMATES_IDS = new Set([61, 62, 63, 64, 65, 71, 72, 73, 74, 112, 113]);
const BAGS_IDS = new Set([108, 109, 42, 53]);

const FEATURED = {
  name: "Ndebele Structured Set",
  price: "$590",
  tag: "23 × FEM — EXCLUSIVE DROP",
  copy: "Geometric precision. Cultural power. A two-piece that commands every room it enters.",
  img: africanNdebele,
  id: 115,
};

const LOOKBOOK = [
  { img: setCreamGold, label: "SILK" },
  { img: safariRose, label: "RESORT" },
  { img: africanAdire, label: "HERITAGE" },
];

const FadeIn = ({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-80px" }}
    transition={{ duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] }}
  >
    {children}
  </motion.div>
);

export default function Womens() {
  const { addItem, totalItems, openCart } = useCart();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<FemTab>("all");
  const [, navigate] = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const allLadiesProducts = PRODUCTS.filter((p) => LADIES_PRODUCT_IDS.has(p.id));

  const filteredProducts = allLadiesProducts.filter((p) => {
    if (activeTab === "all") return true;
    if (activeTab === "ready-to-wear") return READY_TO_WEAR_IDS.has(p.id);
    if (activeTab === "intimates") return INTIMATES_IDS.has(p.id);
    if (activeTab === "bags") return BAGS_IDS.has(p.id);
    return true;
  });

  const tabs: { key: FemTab; label: string }[] = [
    { key: "all", label: "ALL" },
    { key: "ready-to-wear", label: "READY-TO-WEAR" },
    { key: "intimates", label: "INTIMATES" },
    { key: "bags", label: "BAGS" },
  ];

  return (
    <div className="relative bg-background min-h-screen text-foreground overflow-hidden selection:bg-primary selection:text-black">
      <div className="fixed inset-0 z-50 pointer-events-none opacity-[0.03] mix-blend-overlay bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />

      {/* Navbar */}
      <nav
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 border-b border-transparent ${
          isScrolled ? "bg-background/90 backdrop-blur-md border-border/50 py-4" : "bg-transparent py-6"
        }`}
      >
        <div className="container mx-auto px-6 lg:px-12 flex items-center justify-between">
          <div className="flex-1">
            <Link href="/">
              <h1 className="text-3xl lg:text-4xl font-display font-black tracking-tighter cursor-pointer hover:text-primary transition-colors">
                23
              </h1>
            </Link>
          </div>

          <div className="hidden md:flex items-center justify-center gap-2 flex-1">
            <span className="text-xs font-bold tracking-[0.3em] text-primary border border-primary px-3 py-1">
              23 × FEM
            </span>
            <span className="text-xs tracking-widest text-muted-foreground ml-4">WOMEN'S COLLECTION</span>
          </div>

          <div className="flex items-center justify-end gap-6 flex-1">
            <button
              onClick={openCart}
              className="hidden md:flex items-center gap-2 group hover:text-primary transition-colors"
            >
              <span className="text-xs font-bold tracking-widest">CART [{totalItems}]</span>
              <ShoppingCart size={18} className="group-hover:text-primary transition-colors" />
            </button>
            <button className="md:hidden" onClick={() => setIsMenuOpen(true)}>
              <Menu size={24} />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: "-100%" }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: "-100%" }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-50 bg-background flex flex-col items-center justify-center"
          >
            <button className="absolute top-6 right-6 p-2" onClick={() => setIsMenuOpen(false)}>
              <X size={32} />
            </button>
            <div className="flex flex-col items-center gap-8">
              <Link href="/" onClick={() => setIsMenuOpen(false)}>
                <span className="text-4xl font-display font-black tracking-tighter hover:text-primary transition-colors cursor-pointer">
                  MAIN STORE
                </span>
              </Link>
              <span className="text-4xl font-display font-black tracking-tighter text-primary cursor-pointer">
                WOMEN
              </span>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="mt-12 text-primary font-bold tracking-widest cursor-pointer"
                onClick={() => { setIsMenuOpen(false); openCart(); }}
              >
                CART [{totalItems}]
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero */}
      <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-background via-background/70 to-background z-10" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(166,255,0,0.08)_0%,_transparent_70%)]" />
        </div>

        <div className="relative z-10 flex flex-col items-center text-center px-6 pt-32 pb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mb-6"
          >
            <span className="text-xs font-bold tracking-[0.4em] text-primary border border-primary px-4 py-2 inline-block">
              23 × FEM — WOMEN'S EXCLUSIVE
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, delay: 0.3, ease: "easeOut" }}
            className="text-[5rem] sm:text-[8rem] lg:text-[13rem] leading-none font-display font-black tracking-tighter text-transparent [-webkit-text-stroke:2px_rgba(255,255,255,0.9)] lg:[-webkit-text-stroke:3px_rgba(255,255,255,0.9)]"
          >
            FEM
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="mt-6 text-sm md:text-base tracking-[0.3em] text-foreground/70 max-w-md"
          >
            SHE DOESN'T FOLLOW. SHE SETS THE STANDARD.
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.9 }}
            className="mt-4 text-sm text-muted-foreground max-w-sm leading-relaxed"
          >
            Rare silhouettes. Precision construction. Fabrications built to stop the room.
          </motion.p>

          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.1 }}
            onClick={() => document.getElementById("collection")?.scrollIntoView({ behavior: "smooth" })}
            className="mt-10 bg-primary text-black text-sm font-bold tracking-widest px-8 py-4 hover:bg-primary/90 transition-colors flex items-center gap-3 group"
          >
            SHOP THE COLLECTION
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </motion.button>
        </div>

        {/* Lookbook strip */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.3 }}
          className="relative z-10 w-full max-w-4xl px-6 pb-16 grid grid-cols-3 gap-3"
        >
          {LOOKBOOK.map((item, i) => (
            <div key={i} className="relative aspect-[3/4] overflow-hidden group cursor-pointer">
              <img
                src={item.img}
                alt={item.label}
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 scale-105 group-hover:scale-100"
              />
              <div className="absolute inset-0 bg-background/30 group-hover:bg-transparent transition-all duration-500" />
              <div className="absolute bottom-3 left-3">
                <span className="text-xs font-bold tracking-widest text-foreground/80">{item.label}</span>
              </div>
            </div>
          ))}
        </motion.div>
      </section>

      {/* Featured Drop */}
      <section className="py-20 border-t border-border/30">
        <div className="container mx-auto px-6 lg:px-12">
          <FadeIn>
            <div className="flex items-center gap-4 mb-12">
              <div className="h-px flex-1 bg-border/40" />
              <span className="text-xs font-bold tracking-[0.4em] text-primary">FEATURED DROP</span>
              <div className="h-px flex-1 bg-border/40" />
            </div>
          </FadeIn>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
            <FadeIn>
              <div className="relative aspect-square lg:aspect-auto lg:h-[600px] overflow-hidden">
                <img
                  src={FEATURED.img}
                  alt={FEATURED.name}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-primary text-black text-xs font-black tracking-widest px-3 py-1">
                    EXCLUSIVE
                  </span>
                </div>
              </div>
            </FadeIn>

            <FadeIn delay={0.2}>
              <div className="bg-zinc-900 p-10 lg:p-16 flex flex-col justify-center h-full">
                <p className="text-xs font-bold tracking-[0.4em] text-primary mb-6">{FEATURED.tag}</p>
                <h2 className="text-4xl lg:text-5xl font-display font-black tracking-tighter leading-none mb-6">
                  {FEATURED.name}
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-8 max-w-sm">{FEATURED.copy}</p>

                <div className="flex items-center gap-6 mb-10">
                  <span className="text-3xl font-display font-black">{FEATURED.price}</span>
                  <span className="text-xs text-muted-foreground tracking-widest">LIMITED RUN</span>
                </div>

                <div className="flex flex-col sm:flex-row gap-4">
                  <button
                    onClick={() => {
                      const p = PRODUCTS.find((x) => x.id === FEATURED.id);
                      if (p) addItem({ ...p, selectedSize: p.sizes[0] ?? "ONE SIZE" });
                    }}
                    className="bg-primary text-black text-sm font-black tracking-widest px-8 py-4 hover:bg-primary/90 transition-colors flex items-center justify-center gap-2 group"
                  >
                    ADD TO CART
                    <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                  </button>
                  <Link href={`/product/${FEATURED.id}`}>
                    <button className="border border-border text-sm font-bold tracking-widest px-8 py-4 hover:border-primary hover:text-primary transition-colors w-full">
                      VIEW DETAILS
                    </button>
                  </Link>
                </div>

                <div className="mt-10 pt-8 border-t border-border/40 grid grid-cols-3 gap-4">
                  {["Limited Production", "Precision Cut", "23 × FEM"].map((tag) => (
                    <div key={tag} className="text-center">
                      <div className="w-2 h-2 bg-primary mx-auto mb-2" />
                      <p className="text-xs text-muted-foreground tracking-wide">{tag}</p>
                    </div>
                  ))}
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Collection Grid */}
      <section id="collection" className="py-20 border-t border-border/30">
        <div className="container mx-auto px-6 lg:px-12">
          <FadeIn>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <div>
                <p className="text-xs font-bold tracking-[0.4em] text-primary mb-3">THE COLLECTION</p>
                <h2 className="text-4xl lg:text-6xl font-display font-black tracking-tighter leading-none">
                  {activeTab === "all" && "ALL WOMEN'S"}
                  {activeTab === "ready-to-wear" && "READY-TO-WEAR"}
                  {activeTab === "intimates" && "INTIMATES"}
                  {activeTab === "bags" && "BAGS"}
                </h2>
              </div>
              <p className="text-muted-foreground text-sm tracking-widest">
                {filteredProducts.length} PIECE{filteredProducts.length !== 1 ? "S" : ""}
              </p>
            </div>
          </FadeIn>

          {/* Tabs */}
          <FadeIn delay={0.1}>
            <div className="flex flex-wrap gap-2 mb-12 border-b border-border/30 pb-6">
              {tabs.map((tab) => (
                <button
                  key={tab.key}
                  onClick={() => setActiveTab(tab.key)}
                  className={`text-xs font-bold tracking-widest px-5 py-2.5 transition-all duration-300 ${
                    activeTab === tab.key
                      ? "bg-primary text-black"
                      : "border border-border text-muted-foreground hover:border-primary hover:text-primary"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </FadeIn>

          {/* Grid */}
          <motion.div
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-px bg-border/20"
          >
            <AnimatePresence mode="popLayout">
              {filteredProducts.map((product, i) => (
                <motion.div
                  key={product.id}
                  layout
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.4, delay: i * 0.04 }}
                  className="bg-background group cursor-pointer"
                  onClick={() => navigate(`/product/${product.id}`)}
                >
                  <div className="relative aspect-square overflow-hidden">
                    <img
                      src={product.img}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-background/0 group-hover:bg-background/20 transition-colors duration-500" />

                    {product.category === "ladies" && (
                      <div className="absolute top-3 left-3">
                        <span className="bg-primary text-black text-[10px] font-black tracking-widest px-2 py-0.5">
                          FEM
                        </span>
                      </div>
                    )}

                    <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-500 bg-gradient-to-t from-background/95 to-transparent">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          addItem({ ...product, selectedSize: product.sizes[0] ?? "ONE SIZE" });
                        }}
                        className="w-full bg-primary text-black text-xs font-black tracking-widest py-3 hover:bg-primary/90 transition-colors"
                      >
                        QUICK ADD
                      </button>
                    </div>
                  </div>

                  <div className="p-4 border-t border-border/20">
                    <p className="text-xs text-muted-foreground tracking-widest mb-1 uppercase">
                      {product.category === "ladies" ? "23 × FEM" : product.category}
                    </p>
                    <div className="flex items-center justify-between">
                      <h3 className="text-sm font-bold tracking-tight group-hover:text-primary transition-colors leading-snug">
                        {product.name}
                      </h3>
                      <span className="text-sm font-bold text-primary ml-2 shrink-0">{product.price}</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Manifesto Strip */}
      <section className="py-24 border-t border-border/30 overflow-hidden">
        <FadeIn>
          <div className="flex items-center gap-12 whitespace-nowrap">
            {["EXTRAORDINARY IS THE ONLY STANDARD", "·", "BUILT FOR THE FEW", "·", "23 × FEM", "·", "RARE BY DESIGN", "·"].map(
              (word, i) => (
                <span
                  key={i}
                  className={`text-xs font-black tracking-[0.4em] ${
                    word === "·" ? "text-primary" : "text-muted-foreground/50"
                  }`}
                >
                  {word}
                </span>
              )
            )}
          </div>
        </FadeIn>
      </section>

      {/* Back to Main */}
      <section className="pb-20 border-t border-border/30">
        <div className="container mx-auto px-6 lg:px-12 pt-16 flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <p className="text-xs text-muted-foreground tracking-widest mb-2">EXPLORE MORE</p>
            <h3 className="text-2xl font-display font-black tracking-tighter">SHOP THE FULL COLLECTION</h3>
          </div>
          <Link href="/">
            <button className="border border-border text-sm font-bold tracking-widest px-8 py-4 hover:border-primary hover:text-primary transition-colors flex items-center gap-3 group">
              <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" />
              BACK TO MAIN STORE
            </button>
          </Link>
        </div>
      </section>

      <CartDrawer />
    </div>
  );
}
