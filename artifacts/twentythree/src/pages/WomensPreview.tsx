import { useState } from "react";

import africanKente from "@/assets/african-kente.png";
import africanAnkara from "@/assets/african-ankara.png";
import africanBogolan from "@/assets/african-bogolan.png";
import africanMaasai from "@/assets/african-maasai.png";
import setDragon from "@/assets/set-dragon.png";
import setTech from "@/assets/set-tech.png";
import setBurgundy from "@/assets/set-burgundy.png";
import setColorblock from "@/assets/set-colorblock.png";
import setDenimDecon from "@/assets/set-denim-decon.png";
import safariKhaki from "@/assets/safari-khaki.png";
import safariOlive from "@/assets/safari-olive.png";
import safariTobacco from "@/assets/safari-tobacco.png";
import safariTan from "@/assets/safari-tan.png";
import safariMilitary from "@/assets/safari-military.png";
import designHoodieBlack from "@/assets/design-hoodie-black.png";
import designHoodieCream from "@/assets/design-hoodie-cream.png";
import designJacketBlack from "@/assets/design-jacket-black.png";
import designCrewneckGrey from "@/assets/design-crewneck-grey.png";
import bagRustBarrel from "@/assets/bag-rust-barrel.png";
import bagCognacMessenger from "@/assets/bag-cognac-messenger.png";

const NEW_DESIGNS = [
  {
    id: 1,
    name: "Kente Power Blazer Set",
    price: "$595",
    tag: "CULTURAL HERITAGE",
    badge: "NEW",
    img: africanKente,
    desc: "Gold-woven Kente precision cut into a structured blazer and wide-leg trouser. Authority dressed in culture.",
  },
  {
    id: 2,
    name: "Ankara Statement Coord",
    price: "$555",
    tag: "WAX PRINT EXCLUSIVE",
    badge: "NEW",
    img: africanAnkara,
    desc: "Bold African wax print reborn as a coordinated power set. Pattern that speaks before you do.",
  },
  {
    id: 3,
    name: "Bogolan Earth Wrap",
    price: "$510",
    tag: "MUD CLOTH SERIES",
    badge: "NEW",
    img: africanBogolan,
    desc: "Authentic Bogolan mud cloth reimagined as a draped wrap silhouette. Earthy, rare, impossible to replicate.",
  },
  {
    id: 4,
    name: "Maasai Edge Skirt Set",
    price: "$525",
    tag: "WARRIOR PLAID",
    badge: "NEW",
    img: africanMaasai,
    desc: "Maasai shuka plaid deconstructed into a high-low skirt and structured crop. Heritage on your own terms.",
  },
  {
    id: 5,
    name: "Dragon Scale Moto Jacket",
    price: "$680",
    tag: "STATEMENT PIECE",
    badge: "RARE",
    img: setDragon,
    desc: "Iridescent dragon-scale print moto jacket. One piece, full look. Not for the faint of presence.",
  },
  {
    id: 6,
    name: "Tech Bodycon Coord",
    price: "$545",
    tag: "FUTUREWEAR",
    badge: "NEW",
    img: setTech,
    desc: "Sleek technical fabrication in a sculpted two-piece. Built for movement. Designed for impact.",
  },
  {
    id: 7,
    name: "Burgundy Femme Power Set",
    price: "$490",
    tag: "TONAL LUXURY",
    badge: "NEW",
    img: setBurgundy,
    desc: "Deep burgundy tonal watermark coord. Rich, intentional, and unmistakably 23.",
  },
  {
    id: 8,
    name: "Colorblock Power Suit",
    price: "$560",
    tag: "BOLD ARCHITECTURE",
    badge: "NEW",
    img: setColorblock,
    desc: "Sharp colorblock construction built like a suit, worn like armour. The room notices.",
  },
  {
    id: 9,
    name: "Denim Femme Decon Set",
    price: "$515",
    tag: "RECONSTRUCTED DENIM",
    badge: "NEW",
    img: setDenimDecon,
    desc: "Deconstructed denim two-piece with raw edges and structural precision. Distressed luxury.",
  },
  {
    id: 10,
    name: "Safari Khaki Luxe Co-ord",
    price: "$480",
    tag: "EXPEDITION LUXE",
    badge: "NEW",
    img: safariKhaki,
    desc: "Classic khaki expedition silhouette refined for the modern woman. Safari energy, luxury finish.",
  },
  {
    id: 11,
    name: "Olive Linen Femme Set",
    price: "$465",
    tag: "LINEN SERIES",
    badge: "NEW",
    img: safariOlive,
    desc: "Breathable linen-cotton blend in tonal olive. Effortless structure for any climate.",
  },
  {
    id: 12,
    name: "Tobacco & Ivory Femme",
    price: "$455",
    tag: "RESORT VARSITY",
    badge: "NEW",
    img: safariTobacco,
    desc: "Tobacco tones with ivory contrast detail. A resort set that earns its place at every table.",
  },
  {
    id: 13,
    name: "Tan Heritage Co-ord",
    price: "$445",
    tag: "TWILL HERITAGE",
    badge: "NEW",
    img: safariTan,
    desc: "Heritage tan twill structured into a feminine two-piece. Timeless construction, modern intention.",
  },
  {
    id: 14,
    name: "Military Edge Femme",
    price: "$495",
    tag: "FIELD DIVISION",
    badge: "NEW",
    img: safariMilitary,
    desc: "Military field construction recut for women. Structured, sharp, and impossible to ignore.",
  },
  {
    id: 15,
    name: "Noir Oversized Femme Hoodie",
    price: "$320",
    tag: "PREMIUM HEAVYWEIGHT",
    badge: "NEW",
    img: designHoodieBlack,
    desc: "Heavyweight noir hoodie with an oversized, confidence-first drop shoulder. The uniform.",
  },
  {
    id: 16,
    name: "Cream Vintage Femme Hoodie",
    price: "$305",
    tag: "VINTAGE WASH",
    badge: "NEW",
    img: designHoodieCream,
    desc: "Vintage-washed cream hoodie with a lived-in softness that only gets better. Premium forever-piece.",
  },
  {
    id: 17,
    name: "Noir Femme Moto Jacket",
    price: "$395",
    tag: "STRUCTURED EDGE",
    badge: "NEW",
    img: designJacketBlack,
    desc: "Structured noir track jacket with a feminine cut. Sharp shoulders, clean lines, full authority.",
  },
  {
    id: 18,
    name: "Shadow Crewneck",
    price: "$235",
    tag: "MINIMAL LUXURY",
    badge: "NEW",
    img: designCrewneckGrey,
    desc: "Charcoal crewneck built in premium fleece. Minimal by design. Maximum by standard.",
  },
  {
    id: 19,
    name: "Rust Barrel Mini Bag",
    price: "$255",
    tag: "COMPACT LUXURY",
    badge: "NEW",
    img: bagRustBarrel,
    desc: "Compact rust barrel bag with structured form and polished hardware. Small bag, big presence.",
  },
  {
    id: 20,
    name: "Cognac Lady Messenger",
    price: "$295",
    tag: "STRUCTURED CARRY",
    badge: "NEW",
    img: bagCognacMessenger,
    desc: "Rich cognac leather-finish messenger with adjustable strap and 23 branded hardware. Carry everything.",
  },
];

type FilterKey = "all" | "heritage" | "sets" | "resort" | "essentials" | "bags";

const FILTERS: { key: FilterKey; label: string }[] = [
  { key: "all", label: "ALL 20" },
  { key: "heritage", label: "HERITAGE" },
  { key: "sets", label: "SETS" },
  { key: "resort", label: "RESORT" },
  { key: "essentials", label: "ESSENTIALS" },
  { key: "bags", label: "BAGS" },
];

const FILTER_MAP: Record<FilterKey, number[]> = {
  all: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20],
  heritage: [1, 2, 3, 4],
  sets: [5, 6, 7, 8, 9],
  resort: [10, 11, 12, 13, 14],
  essentials: [15, 16, 17, 18],
  bags: [19, 20],
};

export default function WomensPreview() {
  const [activeFilter, setActiveFilter] = useState<FilterKey>("all");
  const [hovered, setHovered] = useState<number | null>(null);

  const visible = new Set(FILTER_MAP[activeFilter]);
  const shown = NEW_DESIGNS.filter((d) => visible.has(d.id));

  return (
    <div className="min-h-screen bg-[#0D0D0D] text-[#EDEDED] font-sans">
      {/* Noise overlay */}
      <div className="fixed inset-0 z-50 pointer-events-none opacity-[0.03] mix-blend-overlay bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />

      {/* Header */}
      <div className="sticky top-0 z-40 bg-[#0D0D0D]/95 backdrop-blur-md border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
          <div>
            <div className="flex items-center gap-3 mb-0.5">
              <span className="text-2xl font-black tracking-tighter" style={{ fontFamily: "Montserrat, sans-serif" }}>23</span>
              <span className="text-xs font-bold text-[#A6FF00] border border-[#A6FF00] px-2 py-0.5 tracking-widest">× FEM</span>
            </div>
            <p className="text-[10px] tracking-[0.4em] text-white/40">DESIGN PREVIEW — AWAITING APPROVAL</p>
          </div>
          <div className="text-right">
            <p className="text-2xl font-black tracking-tighter" style={{ fontFamily: "Montserrat, sans-serif" }}>20</p>
            <p className="text-[10px] tracking-widest text-white/40">NEW DESIGNS</p>
          </div>
        </div>
      </div>

      {/* Hero strip */}
      <div className="border-b border-white/10 bg-[#A6FF00]/5">
        <div className="max-w-7xl mx-auto px-6 py-10 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <p className="text-[10px] tracking-[0.5em] text-[#A6FF00] mb-3">23 × FEM — NEW DROP PREVIEW</p>
            <h1 className="text-5xl md:text-7xl font-black tracking-tighter leading-none" style={{ fontFamily: "Montserrat, sans-serif" }}>
              20 NEW<br />
              <span className="text-transparent" style={{ WebkitTextStroke: "2px rgba(255,255,255,0.7)" }}>
                DESIGNS
              </span>
            </h1>
          </div>
          <p className="text-sm text-white/50 max-w-sm leading-relaxed">
            Twenty exclusive new pieces for the 23 × FEM women's collection. Heritage, sets, resort, essentials, and bags — each one rare by design.
          </p>
        </div>
      </div>

      {/* Filter tabs */}
      <div className="max-w-7xl mx-auto px-6 py-6 flex flex-wrap gap-2 border-b border-white/10">
        {FILTERS.map((f) => (
          <button
            key={f.key}
            onClick={() => setActiveFilter(f.key)}
            className={`text-[11px] font-bold tracking-widest px-5 py-2.5 transition-all duration-200 ${
              activeFilter === f.key
                ? "bg-[#A6FF00] text-black"
                : "border border-white/20 text-white/50 hover:border-[#A6FF00] hover:text-[#A6FF00]"
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="max-w-7xl mx-auto px-6 py-10">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-px bg-white/5">
          {shown.map((design) => (
            <div
              key={design.id}
              className="bg-[#0D0D0D] group cursor-default relative"
              onMouseEnter={() => setHovered(design.id)}
              onMouseLeave={() => setHovered(null)}
            >
              {/* Image */}
              <div className="relative aspect-square overflow-hidden">
                <img
                  src={design.img}
                  alt={design.name}
                  className={`w-full h-full object-cover transition-all duration-700 ${
                    hovered === design.id ? "scale-110 grayscale-0" : "scale-100 grayscale-[30%]"
                  }`}
                />
                <div
                  className={`absolute inset-0 transition-all duration-500 ${
                    hovered === design.id ? "bg-black/10" : "bg-black/30"
                  }`}
                />

                {/* Number badge */}
                <div className="absolute top-3 left-3 bg-[#0D0D0D]/80 text-[#A6FF00] text-[10px] font-black px-2 py-0.5 tracking-widest">
                  {String(design.id).padStart(2, "0")}
                </div>

                {/* NEW/RARE badge */}
                <div className={`absolute top-3 right-3 text-[10px] font-black px-2 py-0.5 tracking-widest ${
                  design.badge === "RARE" ? "bg-white text-black" : "bg-[#A6FF00] text-black"
                }`}>
                  {design.badge}
                </div>

                {/* Hover description */}
                <div
                  className={`absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/95 via-black/70 to-transparent p-4 transition-all duration-500 ${
                    hovered === design.id ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3"
                  }`}
                >
                  <p className="text-[11px] text-white/80 leading-relaxed">{design.desc}</p>
                </div>
              </div>

              {/* Info */}
              <div className="p-4 border-t border-white/10">
                <p className="text-[9px] tracking-[0.35em] text-[#A6FF00] mb-1.5">{design.tag}</p>
                <div className="flex items-start justify-between gap-2">
                  <h3
                    className={`text-[13px] font-black tracking-tight leading-snug transition-colors duration-300 ${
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

      {/* Bottom summary */}
      <div className="border-t border-white/10 mt-6">
        <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-2 md:grid-cols-5 gap-6">
          {[
            { label: "HERITAGE", count: 4, note: "Ankara · Kente · Bogolan · Maasai" },
            { label: "SETS", count: 5, note: "Dragon · Tech · Burgundy · Colorblock · Denim" },
            { label: "RESORT", count: 5, note: "Khaki · Olive · Tobacco · Tan · Military" },
            { label: "ESSENTIALS", count: 4, note: "2 Hoodies · Jacket · Crewneck" },
            { label: "BAGS", count: 2, note: "Rust Barrel · Cognac Messenger" },
          ].map((cat) => (
            <div key={cat.label} className="border border-white/10 p-5">
              <div className="flex items-center justify-between mb-3">
                <p className="text-[10px] tracking-widest text-white/40">{cat.label}</p>
                <span className="text-xl font-black text-[#A6FF00]" style={{ fontFamily: "Montserrat, sans-serif" }}>
                  {cat.count}
                </span>
              </div>
              <p className="text-[10px] text-white/30 leading-relaxed">{cat.note}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Approval strip */}
      <div className="bg-[#A6FF00]/10 border-t border-[#A6FF00]/30">
        <div className="max-w-7xl mx-auto px-6 py-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            <p className="text-[10px] tracking-[0.5em] text-[#A6FF00] mb-1">AWAITING YOUR APPROVAL</p>
            <p className="text-sm text-white/60">Review all 20 designs above — confirm to add them to the Women's Collection.</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="border border-[#A6FF00] text-[#A6FF00] text-[11px] font-black tracking-widest px-6 py-3">
              20 DESIGNS READY
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
