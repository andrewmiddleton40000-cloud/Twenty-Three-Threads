import { useState, useEffect } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { ShoppingCart, Menu, X, ArrowRight, Instagram, Twitter, Plus, Search } from "lucide-react";
import { useCart } from "@/context/CartContext";
import CartDrawer from "@/components/CartDrawer";
import { SiTiktok } from "react-icons/si";
import { Link } from "wouter";

// Images
import heroImg from "@/assets/hero.png";
import collection1 from "@/assets/collection-1.png";
import collection2 from "@/assets/collection-2.png";
import collection3 from "@/assets/collection-3.png";
import campaign1 from "@/assets/campaign-1.png";
import campaign2 from "@/assets/campaign-2.png";

import {
  PRODUCTS, parsePriceToCents,
  designHoodieBlack, designTeeWhite, designJacketBlack,
  setColorblock, setDragon, setBurgundy,
  safariKhaki, safariOlive, safariTan,
  africanAnkara, africanKente, africanNdebele,
  bagBlackDuffle, bagCognacMessenger, bagQuiltedBlack,
  drawBlackCinch, drawWhiteBold, drawNavyGold,
  underwearMenTigerBrief, underwearLadiesLaceHighwaist, underwearMenCobaltTrunks,
  acc1, acc2, acc3, acc4, acc5,
  shortsRippedCharcoal, shortsCleanOlive, longsRippedIndigo,
  longsCleanWideBlack, shortsRippedBleachedWhite, longsCleanTrackCobalt,
  hatSnapbackBlackLime, hatBucketNewspaper, hatFedoraBurgundy,
  warmerBeanieForestGreen, warmerBalaclavaBlack,
} from "@/data/products";


// Reference brand boards
import brandBoard1 from "@assets/file_000000009090720aa56c51267c3bf560_1779088849205.png";
import brandBoard2 from "@assets/file_000000002c6471f48808ad469c524d6f_1779088849258.png";

const NAV_LINKS = ["SHOP", "COLLECTIONS", "ABOUT", "LOOKBOOK"];
const WOMEN_LINK = "WOMEN";

const ACCESSORIES_ITEMS = [
  { id: 1, name: "23 Cap", price: "$85", img: acc1 },
  { id: 2, name: "23 Beanie", price: "$65", img: acc2 },
  { id: 3, name: "23 Duffle Bag", price: "$195", img: acc3 },
  { id: 4, name: "23 Socks", price: "$35", img: acc4 },
  { id: 5, name: "23 Crossbody Bag", price: "$145", img: acc5 },
];

const COLLECTIONS = [
  {
    id: 1,
    name: "APPAREL",
    img: collection1,
    subtitle: "6 PIECES",
    preview: [designHoodieBlack, designTeeWhite, designJacketBlack],
  },
  {
    id: 2,
    name: "SETS",
    img: collection2,
    subtitle: "6 SETS — SHIRTS & TROUSERS",
    preview: [setColorblock, setDragon, setBurgundy],
  },
  {
    id: 3,
    name: "SAFARI",
    img: collection3,
    subtitle: "6 HERITAGE SETS",
    preview: [safariKhaki, safariOlive, safariTan],
  },
  {
    id: 4,
    name: "AFRICAN HERITAGE",
    img: collection2,
    subtitle: "6 CULTURAL SETS",
    preview: [africanAnkara, africanKente, africanNdebele],
  },
  {
    id: 6,
    name: "BAGS",
    img: collection1,
    subtitle: "10 STYLES",
    preview: [bagBlackDuffle, bagCognacMessenger, bagQuiltedBlack],
  },
  {
    id: 7,
    name: "DRAWSTRING BAGS",
    img: collection3,
    subtitle: "5 STYLES",
    preview: [drawBlackCinch, drawWhiteBold, drawNavyGold],
  },
  {
    id: 8,
    name: "UNDERWEAR",
    img: collection2,
    subtitle: "19 STYLES — MEN & LADIES",
    preview: [underwearMenTigerBrief, underwearLadiesLaceHighwaist, underwearMenCobaltTrunks],
  },
  {
    id: 5,
    name: "ACCESSORIES",
    img: collection3,
    subtitle: "8 PIECES",
    preview: [acc1, acc2, acc3],
  },
  {
    id: 9,
    name: "BOTTOMS",
    img: collection1,
    subtitle: "18 STYLES — SHORTS & LONGS · RIPPED & CLEAN",
    preview: [shortsRippedCharcoal, longsRippedIndigo, longsCleanTrackCobalt],
  },
  {
    id: 10,
    name: "HEADWEAR",
    img: collection2,
    subtitle: "10 STYLES — CAPS, HATS & WARMERS",
    preview: [hatSnapbackBlackLime, hatBucketNewspaper, warmerBeanieForestGreen],
  },
];

const FadeIn = ({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-100px" }}
    transition={{ duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] }}
  >
    {children}
  </motion.div>
);

export default function Home() {
  const { addItem, totalItems, openCart } = useCart();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<"all" | "apparel" | "tees" | "sets" | "safari" | "africa" | "bags" | "draws" | "underwear" | "accessories" | "bottoms" | "headwear">("all");
  const [searchQuery, setSearchQuery] = useState("");
  const { scrollYProgress } = useScroll();
  const heroY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const filteredProducts = PRODUCTS.filter(p => {
    const matchesTab = activeTab === "all" || p.category === activeTab;
    const matchesSearch = searchQuery.trim() === "" || p.name.toLowerCase().includes(searchQuery.toLowerCase()) || p.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesTab && matchesSearch;
  });

  const getSectionTitle = () => {
    if (activeTab === "all") return "FULL COLLECTION";
    if (activeTab === "apparel") return "APPAREL";
    if (activeTab === "tees") return "ROUND NECK TEES";
    if (activeTab === "sets") return "SETS";
    if (activeTab === "safari") return "SAFARI";
    if (activeTab === "africa") return "AFRICAN HERITAGE";
    if (activeTab === "bags") return "BAGS";
    if (activeTab === "draws") return "DRAWSTRING BAGS";
    if (activeTab === "underwear") return "UNDERWEAR";
    if (activeTab === "bottoms") return "BOTTOMS";
    if (activeTab === "headwear") return "HEADWEAR";
    return "ACCESSORIES";
  };

  return (
    <div className="relative bg-background min-h-screen text-foreground overflow-hidden selection:bg-primary selection:text-black">
      {/* Noise overlay */}
      <div className="fixed inset-0 z-50 pointer-events-none opacity-[0.03] mix-blend-overlay bg-[url('https://grainy-gradients.vercel.app/noise.svg')]"></div>

      {/* Navbar */}
      <nav
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 border-b border-transparent ${
          isScrolled ? "bg-background/90 backdrop-blur-md border-border/50 py-4" : "bg-transparent py-6"
        }`}
      >
        <div className="container mx-auto px-6 lg:px-12 flex items-center justify-between">
          <div className="flex-1">
            <h1 className="text-3xl lg:text-4xl font-display font-black tracking-tighter cursor-pointer hover:text-primary transition-colors">
              23
            </h1>
          </div>

          <div className="hidden md:flex items-center justify-center gap-8 flex-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                className="text-sm font-medium tracking-widest text-muted-foreground hover:text-primary transition-colors"
              >
                {link}
              </a>
            ))}
            <Link
              href="/womens"
              className="text-sm font-black tracking-widest text-primary border border-primary px-3 py-1 hover:bg-primary hover:text-black transition-all duration-300"
            >
              {WOMEN_LINK}
            </Link>
          </div>

          <div className="flex items-center justify-end gap-6 flex-1">
            <button onClick={openCart} className="hidden md:flex items-center gap-2 group hover:text-primary transition-colors">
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
            <button
              className="absolute top-6 right-6 p-2"
              onClick={() => setIsMenuOpen(false)}
            >
              <X size={32} />
            </button>
            <div className="flex flex-col items-center gap-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0 }}
              >
                <Link
                  href="/womens"
                  onClick={() => setIsMenuOpen(false)}
                  className="text-4xl font-display font-black tracking-tighter text-primary hover:text-primary/80 transition-colors"
                >
                  WOMEN
                </Link>
              </motion.div>
              {NAV_LINKS.map((link, i) => (
                <motion.a
                  key={link}
                  href={`#${link.toLowerCase()}`}
                  onClick={() => setIsMenuOpen(false)}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 * i }}
                  className="text-4xl font-display font-black tracking-tighter hover:text-primary transition-colors"
                >
                  {link}
                </motion.a>
              ))}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="mt-12 text-primary font-bold tracking-widest cursor-pointer"
                onClick={() => { setIsMenuOpen(false); openCart(); }}
              >
                CART [{totalItems}]
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 1. Hero */}
      <section className="relative h-[100dvh] w-full overflow-hidden flex items-center justify-center">
        <motion.div style={{ y: heroY }} className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-background/40 z-10"></div>
          <img src={heroImg} alt="Hero" className="w-full h-full object-cover opacity-80" />
        </motion.div>

        <div className="relative z-10 flex flex-col items-center justify-center text-center px-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
          >
            <h2 className="text-[12rem] lg:text-[20rem] leading-none font-display font-black text-transparent [-webkit-text-stroke:2px_rgba(255,255,255,0.8)] lg:[-webkit-text-stroke:4px_rgba(255,255,255,0.8)] mix-blend-overlay">
              23
            </h2>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="mt-8 flex flex-col items-center max-w-2xl w-full"
          >
            <p className="text-sm md:text-base tracking-[0.3em] font-medium mb-4 text-foreground/80">
              BUILT DIFFERENT. MADE TO LAST.
            </p>
            
            {/* Scrolling Ticker */}
            <div className="w-full overflow-hidden mb-8 border-y border-white/10 py-2">
               <div className="flex whitespace-nowrap animate-marquee">
                 <span className="text-xs tracking-widest text-white/50 uppercase px-4">
                   CAPS · BAGS · SOCKS · BEANIES · GAITERS · WRISTBANDS · CUSTOMIZED FOR YOU ·
                 </span>
                 <span className="text-xs tracking-widest text-white/50 uppercase px-4">
                   CAPS · BAGS · SOCKS · BEANIES · GAITERS · WRISTBANDS · CUSTOMIZED FOR YOU ·
                 </span>
                 <span className="text-xs tracking-widest text-white/50 uppercase px-4">
                   CAPS · BAGS · SOCKS · BEANIES · GAITERS · WRISTBANDS · CUSTOMIZED FOR YOU ·
                 </span>
               </div>
            </div>

            <button className="bg-primary text-black px-12 py-5 text-sm font-bold tracking-widest hover:bg-white hover:text-black transition-all duration-300 flex items-center gap-3">
              SHOP NOW <ArrowRight size={16} />
            </button>
          </motion.div>
        </div>
      </section>

      {/* 2. Brand Manifesto */}
      <section id="about" className="py-32 lg:py-48 px-6 bg-background relative">
        <div className="container mx-auto max-w-5xl text-center relative z-10">
          <FadeIn>
            <p className="font-display text-3xl md:text-5xl lg:text-7xl font-black uppercase leading-[1.1] tracking-tighter">
              23 IS MORE THAN A NUMBER. IT'S A <span className="text-primary">STANDARD.</span> A SYMBOL OF THOSE WHO REFUSE TO BE ORDINARY.
            </p>
          </FadeIn>
        </div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[30vw] font-display font-black text-white/5 pointer-events-none whitespace-nowrap">
          MINDSET
        </div>
      </section>

      {/* 3. Featured Collection / Shop */}
      <section id="shop" className="py-24 bg-card/30">
        <div className="container mx-auto px-6 lg:px-12">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-8">
            <FadeIn>
              <h2 className="text-5xl lg:text-7xl font-display font-black tracking-tighter uppercase whitespace-pre-line">
                {getSectionTitle().replace(' ', '\n')}
              </h2>
            </FadeIn>
            <FadeIn delay={0.2}>
              <a href="#" className="hidden md:flex items-center gap-2 text-sm tracking-widest font-bold hover:text-primary transition-colors border-b border-transparent hover:border-primary pb-1 mt-6 md:mt-0 uppercase">
                VIEW {activeTab === "all" ? "ALL" : activeTab} <ArrowRight size={16} />
              </a>
            </FadeIn>
          </div>

          {/* Search bar */}
          <div className="mb-8">
            <div className="relative max-w-md">
              <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search products..."
                className="w-full bg-card border border-border text-foreground placeholder:text-muted-foreground text-sm tracking-wide pl-11 pr-10 py-3 focus:outline-none focus:border-primary transition-colors"
              />
              <AnimatePresence>
                {searchQuery && (
                  <motion.button
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    onClick={() => setSearchQuery("")}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                  >
                    <X size={14} />
                  </motion.button>
                )}
              </AnimatePresence>
            </div>
            <AnimatePresence>
              {searchQuery && (
                <motion.p
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  className="text-xs text-muted-foreground tracking-widest mt-2"
                >
                  {filteredProducts.length === 0
                    ? "No products found"
                    : `${filteredProducts.length} result${filteredProducts.length !== 1 ? "s" : ""} for "${searchQuery}"`}
                </motion.p>
              )}
            </AnimatePresence>
          </div>

          <div className="flex items-center gap-8 mb-12 border-b border-border/50 overflow-x-auto scrollbar-none">
             {[
               { key: "all", label: "ALL" },
               { key: "apparel", label: "APPAREL" },
               { key: "tees", label: "ROUND NECK TEES" },
               { key: "sets", label: "SETS" },
               { key: "safari", label: "SAFARI" },
               { key: "africa", label: "AFRICAN HERITAGE" },
               { key: "bags", label: "BAGS" },
               { key: "draws", label: "DRAWSTRING BAGS" },
               { key: "underwear", label: "UNDERWEAR" },
               { key: "accessories", label: "ACCESSORIES" },
               { key: "bottoms", label: "BOTTOMS" },
               { key: "headwear", label: "HEADWEAR" },
             ].map(({ key, label }) => (
                <button
                   key={key}
                   onClick={() => setActiveTab(key as "all" | "apparel" | "tees" | "sets" | "safari" | "africa" | "bags" | "draws" | "underwear" | "accessories" | "bottoms" | "headwear")}
                   className={`uppercase pb-4 text-sm font-bold tracking-widest transition-colors whitespace-nowrap flex-shrink-0 ${
                      activeTab === key ? "text-primary border-b-2 border-primary" : "text-muted-foreground hover:text-foreground"
                   }`}
                >
                   {label}
                </button>
             ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
            <AnimatePresence mode="popLayout">
              {filteredProducts.map((product, i) => (
                <motion.div 
                  key={product.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                >
                  <Link href={`/product/${product.id}`} className="group cursor-pointer block">
                    <div className="relative aspect-[3/4] bg-card overflow-hidden mb-6">
                      <img
                        src={product.img}
                        alt={product.name}
                        className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center gap-2">
                        <button
                          onClick={(e) => { e.preventDefault(); e.stopPropagation(); addItem({ id: product.id, name: product.name, price: product.price, priceInCents: parsePriceToCents(product.price), category: product.category, img: product.img }); }}
                          className="bg-primary text-black px-8 py-3 font-bold tracking-widest text-xs translate-y-4 group-hover:translate-y-0 transition-transform duration-300 hover:bg-white"
                        >
                          ADD TO CART
                        </button>
                        <span className="text-white text-xs tracking-widest translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-75 opacity-80">
                          TAP TO VIEW DETAILS
                        </span>
                      </div>
                    </div>
                    <div className="flex justify-between items-start">
                      <h3 className="text-lg font-bold tracking-wide uppercase">{product.name}</h3>
                      <span className="text-muted-foreground">{product.price}</span>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
          
          <div className="mt-12 md:hidden">
             <a href="#" className="flex items-center gap-2 text-sm tracking-widest font-bold hover:text-primary transition-colors uppercase">
                VIEW {activeTab === "all" ? "ALL" : activeTab} <ArrowRight size={16} />
              </a>
          </div>
        </div>
      </section>

      {/* NEW Section - Accessories */}
      <section id="accessories" className="py-32 bg-background overflow-hidden">
        <div className="container mx-auto px-6 lg:px-12 mb-16">
          {/* Header */}
          <div className="flex items-end justify-between">
            <div>
              <FadeIn>
                <p className="text-xs tracking-[0.3em] text-primary mb-3 font-bold">CUSTOMIZED FOR YOU</p>
                <h2 className="text-5xl lg:text-7xl font-display font-black tracking-tighter">
                  ACCESSORIES<br />LINE
                </h2>
              </FadeIn>
            </div>
            <FadeIn delay={0.2}>
              <p className="hidden md:block max-w-xs text-muted-foreground text-sm leading-relaxed">
                Every accessory is crafted to the same uncompromising standard as our apparel. The "23" mark, done right.
              </p>
            </FadeIn>
          </div>
        </div>

        {/* Horizontal scroll strip — 5 accessories */}
        <div className="flex gap-6 px-6 lg:px-12 overflow-x-auto pb-8 scrollbar-none snap-x snap-mandatory">
          {ACCESSORIES_ITEMS.map((item, i) => (
            <FadeIn key={item.id} delay={i * 0.1}>
              <div className="group flex-shrink-0 w-72 snap-start cursor-pointer">
                <div className="relative aspect-square bg-card overflow-hidden mb-5">
                  <img src={item.img} alt={item.name} className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-105" />
                  <div className="absolute bottom-0 left-0 right-0 h-1 bg-primary scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
                </div>
                <div className="flex justify-between items-center">
                  <div>
                    <p className="font-bold tracking-wide uppercase text-sm">{item.name}</p>
                    <p className="text-primary font-bold text-sm mt-1">{item.price}</p>
                  </div>
                  <button
                    onClick={() => addItem({ id: item.id + 1000, name: item.name, price: item.price, priceInCents: parsePriceToCents(item.price), category: "accessories", img: item.img })}
                    className="w-10 h-10 border border-border flex items-center justify-center hover:bg-primary hover:text-black hover:border-primary transition-colors"
                  >
                    <Plus size={16} />
                  </button>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>

        {/* Bottom strip with brand statement */}
        <div className="mt-24 px-6 lg:px-12">
          <div className="border-t border-border pt-12 flex flex-col md:flex-row gap-8 md:items-center justify-between">
            <p className="text-4xl md:text-6xl font-display font-black tracking-tighter">
              BUILT TO CARRY<br />THE STANDARD.
            </p>
            <p className="text-muted-foreground max-w-sm text-sm leading-relaxed">
              From caps to bags to socks — every piece is an extension of the 23 identity. Customized details, uncompromising quality.
            </p>
            <a href="#" className="flex items-center gap-2 text-sm font-bold tracking-widest hover:text-primary transition-colors border-b border-border hover:border-primary pb-1 self-start md:self-auto">
              SHOP ALL ACCESSORIES <ArrowRight size={16} />
            </a>
          </div>
        </div>
      </section>

      {/* 4. Collections Nav */}
      <section id="collections" className="py-32 bg-background">
        <div className="container mx-auto px-6 lg:px-12">
          <FadeIn>
            <div className="flex items-end justify-between mb-16">
              <h2 className="text-5xl lg:text-7xl font-display font-black tracking-tighter">
                COLLECTIONS
              </h2>
              <p className="hidden md:block text-xs tracking-[0.3em] text-muted-foreground font-bold pb-2">
                SS 2025
              </p>
            </div>
          </FadeIn>
          <FadeIn delay={0.1}>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
              {COLLECTIONS.map((collection) => (
                <div key={collection.id} className="relative aspect-[4/5] group overflow-hidden bg-card cursor-pointer">
                  {/* Background image */}
                  <img
                    src={collection.img}
                    alt={collection.name}
                    className="object-cover w-full h-full opacity-60 transition-all duration-1000 group-hover:scale-110 group-hover:opacity-20"
                  />

                  {/* Preview thumbnails — slide up on hover */}
                  {collection.preview.length > 0 && (
                    <div className="absolute inset-x-0 bottom-0 h-2/3 flex gap-2 px-4 pb-4 items-end opacity-0 translate-y-6 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]">
                      {collection.preview.map((src, pi) => (
                        <div
                          key={pi}
                          className="flex-1 aspect-[3/4] overflow-hidden bg-card/80 border border-white/10"
                          style={{ transitionDelay: `${pi * 60}ms` }}
                        >
                          <img
                            src={src}
                            alt=""
                            className="object-cover w-full h-full opacity-90 scale-110 group-hover:scale-100 transition-transform duration-700"
                          />
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Text overlay */}
                  <div className="absolute inset-0 flex flex-col justify-between p-8">
                    <div className="flex justify-between items-start">
                      <span className="text-xs tracking-widest font-bold text-white/50">
                        {collection.subtitle}
                      </span>
                      <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-500 w-8 h-8 border border-white/30 flex items-center justify-center">
                        <ArrowRight size={14} />
                      </span>
                    </div>
                    <div>
                      <h3 className="text-4xl font-display font-black tracking-tighter group-hover:text-primary transition-colors duration-300 mb-3">
                        {collection.name}
                      </h3>
                      <span className="opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 inline-block border-b border-white pb-1 text-xs tracking-widest font-bold">
                        EXPLORE COLLECTION
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* 5. Lookbook / Campaign */}
      <section id="lookbook" className="py-24 bg-background">
        <div className="w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 px-4">
            <FadeIn>
               <div className="relative aspect-[4/3] lg:aspect-video overflow-hidden">
                 <img src={campaign1} alt="Campaign 1" className="object-cover w-full h-full" />
               </div>
            </FadeIn>
            <FadeIn delay={0.2}>
               <div className="relative aspect-[4/3] lg:aspect-video overflow-hidden">
                 <img src={campaign2} alt="Campaign 2" className="object-cover w-full h-full" />
                 <div className="absolute inset-0 flex items-center justify-center bg-black/30 opacity-0 hover:opacity-100 transition-opacity duration-500">
                    <p className="font-display text-4xl font-black tracking-tighter">CAMPAIGN 01</p>
                 </div>
               </div>
            </FadeIn>
          </div>
          
          <div className="mt-24 px-6 lg:px-12">
             <FadeIn>
                <div className="max-w-4xl mx-auto">
                   <p className="text-2xl md:text-4xl font-light leading-relaxed text-muted-foreground">
                     "23 is a mindset. It represents discipline, ambition and the pursuit of greatness. We create timeless pieces for those who move different and stand for something. No limits. No rules."
                   </p>
                   <p className="mt-8 font-bold tracking-widest text-sm text-primary">QUIET STRENGTH. TIMELESS STANDARD.</p>
                   
                   <FadeIn delay={0.2}>
                     <div className="mt-12 flex flex-wrap gap-3">
                       {["CAPS", "BEANIES", "BAGS", "SOCKS", "GAITERS", "WRISTBANDS"].map((item) => (
                         <span key={item} className="border border-border px-5 py-2 text-xs font-bold tracking-widest hover:border-primary hover:text-primary cursor-pointer transition-colors">
                           {item}
                         </span>
                       ))}
                     </div>
                   </FadeIn>
                </div>
             </FadeIn>
          </div>
        </div>
      </section>
      
      {/* 6. Brand Story / Identity Reference */}
      <section className="py-32 bg-card/20 overflow-hidden">
        <div className="container mx-auto px-6 lg:px-12">
          <FadeIn>
            <h2 className="text-4xl font-display font-black tracking-tighter mb-16 uppercase">Visual Language</h2>
          </FadeIn>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
             <FadeIn delay={0.1}>
                <div className="space-y-8">
                  <div className="border-l-2 border-primary pl-6">
                    <h3 className="text-xl font-bold tracking-widest mb-2">MINIMAL LUXURY</h3>
                    <p className="text-muted-foreground">Clean, architectural, premium silence. Deep black, charcoal, and off-white.</p>
                  </div>
                  <div className="border-l-2 border-border pl-6 opacity-60 hover:opacity-100 hover:border-primary transition-all duration-300">
                    <h3 className="text-xl font-bold tracking-widest mb-2">FUTURISTIC / TECHWEAR</h3>
                    <p className="text-muted-foreground">Dark graphite with neon lime green highlights. Technical, forward-facing.</p>
                  </div>
                  <div className="border-l-2 border-border pl-6 opacity-60 hover:opacity-100 hover:border-primary transition-all duration-300">
                    <h3 className="text-xl font-bold tracking-widest mb-2">VINTAGE SPORTS</h3>
                    <p className="text-muted-foreground">Warmth and heritage. Burgundy, deep cream, bone, and gold accents.</p>
                  </div>
                  <div className="border-l-2 border-border pl-6 opacity-60 hover:opacity-100 hover:border-primary transition-all duration-300">
                    <h3 className="text-xl font-bold tracking-widest mb-2">ACCESSORIES</h3>
                    <p className="text-muted-foreground">Every cap, bag, and sock carries the same discipline as our apparel. Zero compromise.</p>
                  </div>
                </div>
             </FadeIn>
             <FadeIn delay={0.3}>
                <div className="relative">
                   <div className="absolute -inset-4 bg-primary/5 blur-2xl rounded-full"></div>
                   <img src={brandBoard2} alt="Brand Identity" className="relative z-10 w-full rounded-sm border border-white/10 shadow-2xl" />
                </div>
             </FadeIn>
          </div>
        </div>
      </section>

      {/* 7. Social Proof */}
      <section className="py-24 bg-primary text-black">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12 text-center divide-y-0 md:divide-x divide-black/20">
            <div className="pt-8 md:pt-0">
              <p className="text-5xl lg:text-7xl font-display font-black tracking-tighter mb-2">10K+</p>
              <p className="font-bold tracking-widest text-sm">PIECES SOLD</p>
            </div>
            <div className="pt-8 md:pt-0">
              <p className="text-5xl lg:text-7xl font-display font-black tracking-tighter mb-2">GLOBAL</p>
              <p className="font-bold tracking-widest text-sm">WORLDWIDE DELIVERY</p>
            </div>
            <div className="pt-8 md:pt-0">
              <p className="text-5xl lg:text-7xl font-display font-black tracking-tighter mb-2">2024</p>
              <p className="font-bold tracking-widest text-sm">ESTABLISHED</p>
            </div>
            <div className="pt-8 md:pt-0">
              <p className="text-5xl lg:text-7xl font-display font-black tracking-tighter mb-2">8</p>
              <p className="font-bold tracking-widest text-sm">ACCESSORIES STYLES</p>
            </div>
          </div>
        </div>
      </section>

      {/* 8. Footer */}
      <footer className="bg-background pt-32 pb-12 border-t border-border">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 mb-24">
            <div className="lg:col-span-5">
              <h2 className="text-6xl font-display font-black tracking-tighter mb-6">23</h2>
              <p className="text-muted-foreground max-w-sm mb-8">
                LEGACY IS EARNED. WEAR IT PROUD. THE PURSUIT OF GREATNESS STARTS HERE.
              </p>
              <div className="flex gap-4">
                <a href="#" className="w-10 h-10 rounded-full border border-border flex items-center justify-center hover:bg-primary hover:text-black hover:border-primary transition-colors">
                  <Instagram size={18} />
                </a>
                <a href="#" className="w-10 h-10 rounded-full border border-border flex items-center justify-center hover:bg-primary hover:text-black hover:border-primary transition-colors">
                  <Twitter size={18} />
                </a>
                <a href="#" className="w-10 h-10 rounded-full border border-border flex items-center justify-center hover:bg-primary hover:text-black hover:border-primary transition-colors">
                  <SiTiktok size={16} />
                </a>
              </div>
            </div>

            <div className="lg:col-span-2">
              <h4 className="font-bold tracking-widest text-sm mb-6 uppercase text-primary">Shop</h4>
              <ul className="space-y-4 text-muted-foreground">
                <li><a href="#" className="hover:text-white transition-colors">All Products</a></li>
                <li><a href="#" className="hover:text-white transition-colors">New Arrivals</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Apparel</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Accessories</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Custom Orders</a></li>
              </ul>
            </div>

            <div className="lg:col-span-2">
              <h4 className="font-bold tracking-widest text-sm mb-6 uppercase text-primary">Brand</h4>
              <ul className="space-y-4 text-muted-foreground">
                <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Lookbook</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Stockists</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
              </ul>
            </div>

            <div className="lg:col-span-3">
              <h4 className="font-bold tracking-widest text-sm mb-6 uppercase text-primary">Newsletter</h4>
              <p className="text-muted-foreground mb-4 text-sm">Join the 23 collective. Early access, exclusive drops.</p>
              <form className="flex border-b border-border pb-2 focus-within:border-primary transition-colors">
                <input
                  type="email"
                  placeholder="EMAIL ADDRESS"
                  className="bg-transparent border-none outline-none w-full text-sm placeholder:text-muted-foreground/50 text-white"
                />
                <button type="submit" className="text-primary hover:text-white font-bold tracking-widest text-xs">
                  JOIN
                </button>
              </form>
            </div>
          </div>

          <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-border/50 text-xs text-muted-foreground font-medium tracking-wider">
            <p>&copy; {new Date().getFullYear()} TWENTYTHREE. ALL RIGHTS RESERVED.</p>
            <div className="flex gap-6 mt-4 md:mt-0">
              <a href="#" className="hover:text-white transition-colors">PRIVACY</a>
              <a href="#" className="hover:text-white transition-colors">TERMS</a>
              <a href="#" className="hover:text-white transition-colors">SHIPPING</a>
            </div>
          </div>
        </div>
      </footer>

      <CartDrawer />
    </div>
  );
}
