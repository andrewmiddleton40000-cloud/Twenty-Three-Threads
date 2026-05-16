import { useState } from "react";

// ── 7 AI-Generated brand-new designs ──────────────────────────────────────────
import ladiesBlazerIvory from "@/assets/ladies-blazer-ivory-coord.png";
import ladiesEmeraldDress from "@/assets/ladies-emerald-wrap-dress.png";
import ladiesCorsetPalazzo from "@/assets/ladies-corset-crop-palazzo.png";
import ladiesGoldSlip from "@/assets/ladies-gold-satin-slip.png";
import ladiesPlumSuit from "@/assets/ladies-plum-blazer-suit.png";
import ladiesRustCoord from "@/assets/ladies-rust-pleated-coord.png";
import ladiesWhiteBiker from "@/assets/ladies-white-biker-set.png";

// ── 5 Unused g-string assets (never in catalog) ───────────────────────────────
import gstringBlack from "@/assets/gstring-black-23.png";
import gstringBurgundy from "@/assets/gstring-burgundy-23.png";
import gstringGreen from "@/assets/gstring-green-23.png";
import gstringNude from "@/assets/gstring-nude-23.png";
import gstringWhite from "@/assets/gstring-white-23.png";

// ── 5 Unused tee colorways (never in catalog) ─────────────────────────────────
import teeLavender from "@/assets/tee-lavender.png";
import teeForestGreen from "@/assets/tee-forest-green.png";
import teeNavy from "@/assets/tee-navy.png";
import teeBlack23 from "@/assets/tee-black-23.png";
import teeTieDye from "@/assets/tee-tiedye-cream.png";

// ── 3 Unused product images ───────────────────────────────────────────────────
import product1 from "@/assets/product-1.png";
import product2 from "@/assets/product-2.png";
import product3 from "@/assets/product-3.png";

type FilterKey = "all" | "ai-exclusive" | "intimates" | "tees" | "lifestyle";

const NEW_DESIGNS = [
  // ── AI-Generated Exclusive (7) ──────────────────────────────────────────────
  {
    id: 1,
    name: "Ivory Power Blazer Coord",
    price: "$620",
    tag: "AI EXCLUSIVE · READY-TO-WEAR",
    badge: "EXCLUSIVE",
    filter: "ai-exclusive" as FilterKey,
    img: ladiesBlazerIvory,
    desc: "Ivory structured blazer and matching wide-leg trouser. Tailored authority — built for the woman who runs the room.",
  },
  {
    id: 2,
    name: "Emerald Wrap Dress",
    price: "$480",
    tag: "AI EXCLUSIVE · DRESS",
    badge: "EXCLUSIVE",
    filter: "ai-exclusive" as FilterKey,
    img: ladiesEmeraldDress,
    desc: "Deep emerald satin wrap midi. One silhouette. Unforgettable entry.",
  },
  {
    id: 3,
    name: "Corset Crop Palazzo Set",
    price: "$545",
    tag: "AI EXCLUSIVE · COORD",
    badge: "EXCLUSIVE",
    filter: "ai-exclusive" as FilterKey,
    img: ladiesCorsetPalazzo,
    desc: "Black structured corset top meets cream palazzo trouser. Contrast by design. Power by nature.",
  },
  {
    id: 4,
    name: "Gold Satin Slip Dress",
    price: "$465",
    tag: "AI EXCLUSIVE · DRESS",
    badge: "EXCLUSIVE",
    filter: "ai-exclusive" as FilterKey,
    img: ladiesGoldSlip,
    desc: "Champagne gold bias-cut slip. The kind of dress that needs no explanation.",
  },
  {
    id: 5,
    name: "Plum Blazer Suit",
    price: "$590",
    tag: "AI EXCLUSIVE · SUIT",
    badge: "RARE",
    filter: "ai-exclusive" as FilterKey,
    img: ladiesPlumSuit,
    desc: "Plum structured blazer and wide-leg trouser luxury suit. Commanding. Precise. Unmistakably 23.",
  },
  {
    id: 6,
    name: "Rust Pleated Coord",
    price: "$510",
    tag: "AI EXCLUSIVE · COORD",
    badge: "EXCLUSIVE",
    filter: "ai-exclusive" as FilterKey,
    img: ladiesRustCoord,
    desc: "Burnt rust satin pleated midi skirt and cropped jacket. Movement and structure in the same breath.",
  },
  {
    id: 7,
    name: "White Biker Jacket Set",
    price: "$575",
    tag: "AI EXCLUSIVE · STREETWEAR",
    badge: "EXCLUSIVE",
    filter: "ai-exclusive" as FilterKey,
    img: ladiesWhiteBiker,
    desc: "White leather biker jacket over fitted white mini. Streetwear severity. Zero compromise.",
  },
  // ── Intimates — G-Strings (5) ───────────────────────────────────────────────
  {
    id: 8,
    name: "23 Signature G-String — Noir",
    price: "$45",
    tag: "INTIMATES · SIGNATURE",
    badge: "NEW",
    filter: "intimates" as FilterKey,
    img: gstringBlack,
    desc: "Noir micro brief with 23 branded waistband. The detail no one sees — except you.",
  },
  {
    id: 9,
    name: "23 Signature G-String — Burgundy",
    price: "$45",
    tag: "INTIMATES · SIGNATURE",
    badge: "NEW",
    filter: "intimates" as FilterKey,
    img: gstringBurgundy,
    desc: "Rich burgundy g-string with 23 signature waistband. Understated luxury at the foundation.",
  },
  {
    id: 10,
    name: "23 Signature G-String — Lime",
    price: "$45",
    tag: "INTIMATES · SIGNATURE",
    badge: "NEW",
    filter: "intimates" as FilterKey,
    img: gstringGreen,
    desc: "Neon lime g-string with the 23 brand mark. Bold even before the first layer goes on.",
  },
  {
    id: 11,
    name: "23 Signature G-String — Nude",
    price: "$45",
    tag: "INTIMATES · SIGNATURE",
    badge: "NEW",
    filter: "intimates" as FilterKey,
    img: gstringNude,
    desc: "Seamless nude micro brief with 23 branding. Invisible under anything. Anything but ordinary.",
  },
  {
    id: 12,
    name: "23 Signature G-String — White",
    price: "$45",
    tag: "INTIMATES · SIGNATURE",
    badge: "NEW",
    filter: "intimates" as FilterKey,
    img: gstringWhite,
    desc: "Clean white g-string with signature 23 waistband detail. The purest foundation.",
  },
  // ── Tee Colorways (5) ───────────────────────────────────────────────────────
  {
    id: 13,
    name: "23 Lavender Signature Tee",
    price: "$110",
    tag: "TEES · COLORWAY DROP",
    badge: "NEW",
    filter: "tees" as FilterKey,
    img: teeLavender,
    desc: "Soft lavender with 23 graphic print. Rare colorway — muted luxury for the ones who know.",
  },
  {
    id: 14,
    name: "23 Forest Green Signature Tee",
    price: "$110",
    tag: "TEES · COLORWAY DROP",
    badge: "NEW",
    filter: "tees" as FilterKey,
    img: teeForestGreen,
    desc: "Deep forest green heavyweight tee. Grounded. Rare. Unmistakably 23.",
  },
  {
    id: 15,
    name: "23 Navy Signature Tee",
    price: "$105",
    tag: "TEES · COLORWAY DROP",
    badge: "NEW",
    filter: "tees" as FilterKey,
    img: teeNavy,
    desc: "Classic navy tee with 23 branding. The everyday elevated — navy done right.",
  },
  {
    id: 16,
    name: "23 Tonal Black Signature Tee",
    price: "$115",
    tag: "TEES · COLORWAY DROP",
    badge: "NEW",
    filter: "tees" as FilterKey,
    img: teeBlack23,
    desc: "Tonal black on black — 23 graphic barely visible, deeply intentional. For the understated.",
  },
  {
    id: 17,
    name: "23 Tie-Dye Cream Tee",
    price: "$130",
    tag: "TEES · LIMITED RUN",
    badge: "LIMITED",
    filter: "tees" as FilterKey,
    img: teeTieDye,
    desc: "Hand-dyed cream tie-dye with 23 print overlay. No two exactly alike. Rare by nature.",
  },
  // ── Lifestyle (3) ───────────────────────────────────────────────────────────
  {
    id: 18,
    name: "23 FEM Lifestyle Drop I",
    price: "$195",
    tag: "LIFESTYLE · DROP 01",
    badge: "NEW",
    filter: "lifestyle" as FilterKey,
    img: product1,
    desc: "The first of the 23 × FEM lifestyle series. Premium construction. Rare availability.",
  },
  {
    id: 19,
    name: "23 FEM Lifestyle Drop II",
    price: "$185",
    tag: "LIFESTYLE · DROP 02",
    badge: "NEW",
    filter: "lifestyle" as FilterKey,
    img: product2,
    desc: "Second piece in the FEM lifestyle drop. Precision made. Limited run.",
  },
  {
    id: 20,
    name: "23 FEM Lifestyle Drop III",
    price: "$210",
    tag: "LIFESTYLE · DROP 03",
    badge: "NEW",
    filter: "lifestyle" as FilterKey,
    img: product3,
    desc: "Third and final piece of the debut FEM lifestyle drop. The complete trilogy.",
  },
];

const FILTERS: { key: FilterKey; label: string; count: number }[] = [
  { key: "all", label: "ALL 20", count: 20 },
  { key: "ai-exclusive", label: "AI EXCLUSIVES", count: 7 },
  { key: "intimates", label: "INTIMATES", count: 5 },
  { key: "tees", label: "TEES", count: 5 },
  { key: "lifestyle", label: "LIFESTYLE", count: 3 },
];

export default function WomensPreview() {
  const [activeFilter, setActiveFilter] = useState<FilterKey>("all");
  const [hovered, setHovered] = useState<number | null>(null);

  const shown =
    activeFilter === "all"
      ? NEW_DESIGNS
      : NEW_DESIGNS.filter((d) => d.filter === activeFilter);

  const badgeColor = (badge: string) => {
    if (badge === "RARE") return "bg-white text-black";
    if (badge === "LIMITED") return "bg-yellow-400 text-black";
    if (badge === "EXCLUSIVE") return "bg-[#A6FF00] text-black";
    return "bg-[#A6FF00] text-black";
  };

  return (
    <div className="min-h-screen bg-[#0D0D0D] text-[#EDEDED] font-sans">
      <div className="fixed inset-0 z-50 pointer-events-none opacity-[0.03] mix-blend-overlay bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />

      {/* Header */}
      <div className="sticky top-0 z-40 bg-[#0D0D0D]/95 backdrop-blur-md border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
          <div>
            <div className="flex items-center gap-3 mb-0.5">
              <span className="text-2xl font-black tracking-tighter" style={{ fontFamily: "Montserrat, sans-serif" }}>
                23
              </span>
              <span className="text-xs font-bold text-[#A6FF00] border border-[#A6FF00] px-2 py-0.5 tracking-widest">
                × FEM
              </span>
            </div>
            <p className="text-[10px] tracking-[0.4em] text-white/40">
              DESIGN PREVIEW — AWAITING YOUR APPROVAL
            </p>
          </div>
          <div className="text-right">
            <p className="text-3xl font-black tracking-tighter" style={{ fontFamily: "Montserrat, sans-serif" }}>
              20
            </p>
            <p className="text-[10px] tracking-widest text-white/40">ORIGINAL DESIGNS</p>
          </div>
        </div>
      </div>

      {/* Hero */}
      <div className="border-b border-white/10 bg-gradient-to-b from-[#A6FF00]/5 to-transparent">
        <div className="max-w-7xl mx-auto px-6 py-12 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div>
            <p className="text-[10px] tracking-[0.5em] text-[#A6FF00] mb-4">
              23 × FEM — NEW DROP PREVIEW
            </p>
            <h1
              className="text-6xl md:text-8xl font-black tracking-tighter leading-none"
              style={{ fontFamily: "Montserrat, sans-serif" }}
            >
              20 NEW
              <br />
              <span
                className="text-transparent"
                style={{ WebkitTextStroke: "2px rgba(255,255,255,0.7)" }}
              >
                ORIGINALS
              </span>
            </h1>
          </div>
          <div className="max-w-sm">
            <p className="text-sm text-white/50 leading-relaxed mb-4">
              7 AI-exclusive apparel designs · 5 signature g-strings · 5 new tee colorways · 3 lifestyle drops. Zero duplicates from the existing catalog.
            </p>
            <div className="flex flex-wrap gap-2">
              {["AI EXCLUSIVE", "INTIMATES", "TEES", "LIFESTYLE"].map((t) => (
                <span key={t} className="text-[10px] border border-white/20 px-2 py-1 text-white/40 tracking-widest">
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="max-w-7xl mx-auto px-6 py-5 flex flex-wrap gap-2 border-b border-white/10">
        {FILTERS.map((f) => (
          <button
            key={f.key}
            onClick={() => setActiveFilter(f.key)}
            className={`text-[11px] font-bold tracking-widest px-5 py-2.5 transition-all duration-200 flex items-center gap-2 ${
              activeFilter === f.key
                ? "bg-[#A6FF00] text-black"
                : "border border-white/20 text-white/50 hover:border-[#A6FF00] hover:text-[#A6FF00]"
            }`}
          >
            {f.label}
            <span className={`text-[10px] ${activeFilter === f.key ? "text-black/60" : "text-white/30"}`}>
              ({f.count})
            </span>
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="max-w-7xl mx-auto px-6 py-10">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-px bg-white/5">
          {shown.map((design) => (
            <div
              key={design.id}
              className="bg-[#0D0D0D] group cursor-default"
              onMouseEnter={() => setHovered(design.id)}
              onMouseLeave={() => setHovered(null)}
            >
              <div className="relative aspect-square overflow-hidden">
                <img
                  src={design.img}
                  alt={design.name}
                  className={`w-full h-full object-cover transition-all duration-700 ${
                    hovered === design.id ? "scale-110" : "scale-100"
                  }`}
                />
                <div
                  className={`absolute inset-0 transition-all duration-500 ${
                    hovered === design.id ? "bg-black/10" : "bg-black/20"
                  }`}
                />

                {/* Number */}
                <div className="absolute top-3 left-3 bg-[#0D0D0D]/80 text-[#A6FF00] text-[10px] font-black px-2 py-0.5 tracking-widest">
                  {String(design.id).padStart(2, "0")}
                </div>

                {/* Badge */}
                <div className={`absolute top-3 right-3 text-[10px] font-black px-2 py-0.5 tracking-widest ${badgeColor(design.badge)}`}>
                  {design.badge}
                </div>

                {/* Hover desc */}
                <div
                  className={`absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/95 via-black/60 to-transparent p-4 transition-all duration-500 ${
                    hovered === design.id ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3"
                  }`}
                >
                  <p className="text-[11px] text-white/80 leading-relaxed">{design.desc}</p>
                </div>
              </div>

              {/* Info */}
              <div className="p-4 border-t border-white/10">
                <p className="text-[9px] tracking-[0.3em] text-[#A6FF00] mb-1.5 truncate">{design.tag}</p>
                <div className="flex items-start justify-between gap-2">
                  <h3
                    className={`text-[12px] font-black tracking-tight leading-snug transition-colors duration-300 ${
                      hovered === design.id ? "text-[#A6FF00]" : "text-white"
                    }`}
                    style={{ fontFamily: "Montserrat, sans-serif" }}
                  >
                    {design.name}
                  </h3>
                  <span className="text-sm font-black text-[#A6FF00] shrink-0">{design.price}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Summary */}
      <div className="border-t border-white/10 mt-4">
        <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: "AI EXCLUSIVES", count: 7, note: "Blazer Coord · Wrap Dress · Corset Palazzo · Gold Slip · Plum Suit · Rust Coord · White Biker", color: "text-[#A6FF00]" },
            { label: "INTIMATES", count: 5, note: "Signature G-Strings — Noir · Burgundy · Lime · Nude · White", color: "text-pink-400" },
            { label: "TEES", count: 5, note: "Lavender · Forest Green · Navy · Tonal Black · Tie-Dye Cream", color: "text-blue-400" },
            { label: "LIFESTYLE", count: 3, note: "FEM Drop I · Drop II · Drop III", color: "text-orange-400" },
          ].map((cat) => (
            <div key={cat.label} className="border border-white/10 p-5">
              <div className="flex items-center justify-between mb-2">
                <p className="text-[10px] tracking-widest text-white/40">{cat.label}</p>
                <span className={`text-2xl font-black ${cat.color}`} style={{ fontFamily: "Montserrat, sans-serif" }}>
                  {cat.count}
                </span>
              </div>
              <p className="text-[10px] text-white/30 leading-relaxed">{cat.note}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Approval bar */}
      <div className="bg-[#A6FF00]/10 border-t border-[#A6FF00]/30">
        <div className="max-w-7xl mx-auto px-6 py-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            <p className="text-[10px] tracking-[0.5em] text-[#A6FF00] mb-1">AWAITING YOUR APPROVAL</p>
            <p className="text-sm text-white/60">
              All 20 designs are original — no duplicates from the existing catalog. Approve to upload to the Women's Collection.
            </p>
          </div>
          <div className="border border-[#A6FF00] text-[#A6FF00] text-[11px] font-black tracking-widest px-6 py-3 shrink-0">
            20 ORIGINALS READY
          </div>
        </div>
      </div>
    </div>
  );
}
