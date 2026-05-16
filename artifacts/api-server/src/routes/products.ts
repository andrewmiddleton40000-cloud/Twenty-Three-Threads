import { Router, type IRouter } from "express";
import { db, productsTable } from "@workspace/db";
import { eq } from "drizzle-orm";

const router: IRouter = Router();

router.get("/products", async (_req, res) => {
  try {
    const products = await db.select().from(productsTable).orderBy(productsTable.id);
    res.json(products);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch products" });
  }
});

router.get("/products/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);
    const [product] = await db.select().from(productsTable).where(eq(productsTable.id, id));
    if (!product) return res.status(404).json({ error: "Product not found" });
    return res.json(product);
  } catch (err) {
    return res.status(500).json({ error: "Failed to fetch product" });
  }
});

router.post("/products", async (req, res) => {
  try {
    const { name, priceInCents, category, imageKey, inStock, featured } = req.body;
    const [created] = await db
      .insert(productsTable)
      .values({ name, priceInCents, category, imageKey, inStock: inStock ?? true, featured: featured ?? false })
      .returning();
    res.status(201).json(created);
  } catch (err) {
    res.status(500).json({ error: "Failed to create product" });
  }
});

router.put("/products/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);
    const { name, priceInCents, category, imageKey, inStock, featured } = req.body;
    const updates: Record<string, unknown> = {};
    if (name !== undefined) updates.name = name;
    if (priceInCents !== undefined) updates.priceInCents = priceInCents;
    if (category !== undefined) updates.category = category;
    if (imageKey !== undefined) updates.imageKey = imageKey;
    if (inStock !== undefined) updates.inStock = inStock;
    if (featured !== undefined) updates.featured = featured;

    const [updated] = await db
      .update(productsTable)
      .set(updates)
      .where(eq(productsTable.id, id))
      .returning();
    if (!updated) return res.status(404).json({ error: "Product not found" });
    return res.json(updated);
  } catch (err) {
    return res.status(500).json({ error: "Failed to update product" });
  }
});

router.delete("/products/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);
    const [deleted] = await db
      .delete(productsTable)
      .where(eq(productsTable.id, id))
      .returning();
    if (!deleted) return res.status(404).json({ error: "Product not found" });
    return res.json({ success: true });
  } catch (err) {
    return res.status(500).json({ error: "Failed to delete product" });
  }
});

router.get("/admin/stats", async (_req, res) => {
  try {
    const products = await db.select().from(productsTable);
    const total = products.length;
    const inStock = products.filter((p) => p.inStock).length;
    const featured = products.filter((p) => p.featured).length;
    const byCategory: Record<string, number> = {};
    for (const p of products) {
      byCategory[p.category] = (byCategory[p.category] ?? 0) + 1;
    }
    const prices = products.map((p) => p.priceInCents);
    const avgPrice = prices.length ? Math.round(prices.reduce((a, b) => a + b, 0) / prices.length) : 0;
    const maxPrice = prices.length ? Math.max(...prices) : 0;
    const minPrice = prices.length ? Math.min(...prices) : 0;
    res.json({ total, inStock, outOfStock: total - inStock, featured, byCategory, avgPrice, maxPrice, minPrice });
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch stats" });
  }
});

router.post("/admin/seed", async (_req, res) => {
  try {
    const existing = await db.select().from(productsTable);
    if (existing.length > 0) {
      return res.json({ message: "Already seeded", count: existing.length });
    }
    const seedData = [
      { name: "Signature Hoodie", priceInCents: 28500, category: "apparel", imageKey: "design-hoodie-black" },
      { name: "Track Jacket", priceInCents: 32000, category: "apparel", imageKey: "design-jacket-black" },
      { name: "Core Tee", priceInCents: 9500, category: "apparel", imageKey: "design-tee-white" },
      { name: "Athletic Shorts", priceInCents: 14500, category: "apparel", imageKey: "design-shorts-black" },
      { name: "Vintage Hoodie", priceInCents: 26500, category: "apparel", imageKey: "design-hoodie-cream" },
      { name: "Crewneck", priceInCents: 18500, category: "apparel", imageKey: "design-crewneck-grey" },
      { name: "23 Lightning Tee", priceInCents: 11500, category: "tees", imageKey: "tee-black-lightning" },
      { name: "23 Stripe Panel Tee", priceInCents: 11000, category: "tees", imageKey: "tee-white-stripe" },
      { name: "23 Green Sleeve Print", priceInCents: 12000, category: "tees", imageKey: "tee-green-sleeve" },
      { name: "23 Burgundy Bold", priceInCents: 11500, category: "tees", imageKey: "tee-burgundy-bold" },
      { name: "23 Sand Panel Tee", priceInCents: 12000, category: "tees", imageKey: "tee-sand-panel" },
      { name: "23 Navy Gold Tape", priceInCents: 13000, category: "tees", imageKey: "tee-navy-gold" },
      { name: "23 Rust Varsity", priceInCents: 12500, category: "tees", imageKey: "tee-rust-varsity" },
      { name: "23 Charcoal Oversized", priceInCents: 11000, category: "tees", imageKey: "tee-charcoal-oversized" },
      { name: "23 Cobalt Racer", priceInCents: 12000, category: "tees", imageKey: "tee-cobalt-racer" },
      { name: "23 Plum Gold Foil", priceInCents: 14500, category: "tees", imageKey: "tee-plum-foil" },
      { name: "Color Block Set", priceInCents: 42000, category: "sets", imageKey: "set-colorblock" },
      { name: "Iridescent Dragon Set", priceInCents: 58000, category: "sets", imageKey: "set-dragon" },
      { name: "Tonal Watermark Set", priceInCents: 46000, category: "sets", imageKey: "set-burgundy" },
      { name: "Techwear Set", priceInCents: 49500, category: "sets", imageKey: "set-tech" },
      { name: "Silk Palazzo Set", priceInCents: 64000, category: "sets", imageKey: "set-cream-gold" },
      { name: "Deconstructed Denim Set", priceInCents: 51000, category: "sets", imageKey: "set-denim-decon" },
      { name: "Classic Khaki Expedition", priceInCents: 39500, category: "safari", imageKey: "safari-khaki" },
      { name: "Olive Linen Luxury", priceInCents: 42500, category: "safari", imageKey: "safari-olive" },
      { name: "Heritage Tan Twill", priceInCents: 38000, category: "safari", imageKey: "safari-tan" },
      { name: "Military Field Division", priceInCents: 46000, category: "safari", imageKey: "safari-military" },
      { name: "Desert Rose Resort", priceInCents: 41000, category: "safari", imageKey: "safari-rose" },
      { name: "Tobacco & Ivory Varsity", priceInCents: 44000, category: "safari", imageKey: "safari-tobacco" },
      { name: "Ankara Wax Print", priceInCents: 45500, category: "africa", imageKey: "african-ankara" },
      { name: "Kente Heritage Set", priceInCents: 49000, category: "africa", imageKey: "african-kente" },
      { name: "Bogolan Mud Cloth", priceInCents: 42000, category: "africa", imageKey: "african-bogolan" },
      { name: "Ndebele Geometric", priceInCents: 47000, category: "africa", imageKey: "african-ndebele" },
      { name: "Maasai Shuka Plaid", priceInCents: 43500, category: "africa", imageKey: "african-maasai" },
      { name: "Adire Indigo Set", priceInCents: 44500, category: "africa", imageKey: "african-adire" },
      { name: "23 Black Duffle", priceInCents: 19500, category: "bags", imageKey: "bag-black-duffle" },
      { name: "23 Tan Leather Tote", priceInCents: 22500, category: "bags", imageKey: "bag-tan-tote" },
      { name: "23 Black Backpack", priceInCents: 24500, category: "bags", imageKey: "bag-black-backpack" },
      { name: "23 Olive Gold Sling", priceInCents: 17500, category: "bags", imageKey: "bag-olive-sling" },
      { name: "23 Burgundy Duffel", priceInCents: 21000, category: "bags", imageKey: "bag-burgundy-duffel" },
      { name: "23 Cognac Messenger", priceInCents: 25500, category: "bags", imageKey: "bag-cognac-messenger" },
      { name: "23 White Gym Bag", priceInCents: 18500, category: "bags", imageKey: "bag-white-gym" },
      { name: "23 Quilted Chain Bag", priceInCents: 29500, category: "bags", imageKey: "bag-quilted-black" },
      { name: "23 Rust Barrel Bag", priceInCents: 19500, category: "bags", imageKey: "bag-rust-barrel" },
      { name: "23 Camo Tactical Duffel", priceInCents: 22000, category: "bags", imageKey: "bag-camo-duffel" },
      { name: "23 Black Cinch", priceInCents: 6500, category: "draws", imageKey: "draw-black-cinch" },
      { name: "23 Green Reflective", priceInCents: 7500, category: "draws", imageKey: "draw-green-reflective" },
      { name: "23 White Bold", priceInCents: 6500, category: "draws", imageKey: "draw-white-bold" },
      { name: "23 Navy Gold", priceInCents: 8000, category: "draws", imageKey: "draw-navy-gold" },
      { name: "23 Sand & Leather", priceInCents: 8500, category: "draws", imageKey: "draw-sand-leather" },
      { name: "23 Black Boxer Brief", priceInCents: 4500, category: "underwear", imageKey: "underwear-black-boxer" },
      { name: "23 Grey Boxer Brief", priceInCents: 4500, category: "underwear", imageKey: "underwear-grey-boxer" },
      { name: "23 Navy Gold Boxer", priceInCents: 5000, category: "underwear", imageKey: "underwear-navy-boxer" },
      { name: "23 White Boxer Brief", priceInCents: 4500, category: "underwear", imageKey: "underwear-white-boxer" },
      { name: "23 Burgundy Boxer", priceInCents: 4500, category: "underwear", imageKey: "underwear-burgundy-boxer" },
      { name: "23 Ladies Black Brief", priceInCents: 4000, category: "underwear", imageKey: "underwear-ladies-black" },
      { name: "23 Ladies Grey Boyshort", priceInCents: 4000, category: "underwear", imageKey: "underwear-ladies-grey" },
      { name: "23 Ladies Blush Brief", priceInCents: 4000, category: "underwear", imageKey: "underwear-ladies-blush" },
      { name: "23 Ladies Navy Gold", priceInCents: 4500, category: "underwear", imageKey: "underwear-ladies-navy" },
      { name: "23 Ladies White Brief", priceInCents: 4000, category: "underwear", imageKey: "underwear-ladies-white" },
      { name: "23 Cobalt Trunks", priceInCents: 5500, category: "underwear", imageKey: "underwear-men-cobalt-trunks" },
      { name: "23 Tiger Print Brief", priceInCents: 6000, category: "underwear", imageKey: "underwear-men-tiger-brief" },
      { name: "23 Camo Boxer Shorts", priceInCents: 6500, category: "underwear", imageKey: "underwear-men-camo-boxer" },
      { name: "23 Gold Compression", priceInCents: 7500, category: "underwear", imageKey: "underwear-men-gold-compression" },
      { name: "23 Color Block Brief", priceInCents: 5500, category: "underwear", imageKey: "underwear-men-colorblock-brief" },
      { name: "23 Lace High-Waist", priceInCents: 5500, category: "underwear", imageKey: "underwear-ladies-lace-highwaist" },
      { name: "23 Green Brazilian", priceInCents: 4500, category: "underwear", imageKey: "underwear-ladies-green-brazilian" },
      { name: "23 Geo Hipster", priceInCents: 5000, category: "underwear", imageKey: "underwear-ladies-geo-hipster" },
      { name: "23 Velvet Cheeky", priceInCents: 5500, category: "underwear", imageKey: "underwear-ladies-velvet-cheeky" },
      { name: "23 Cap", priceInCents: 8500, category: "accessories", imageKey: "acc-1" },
      { name: "23 Beanie", priceInCents: 6500, category: "accessories", imageKey: "acc-2" },
      { name: "23 Duffle Bag", priceInCents: 19500, category: "accessories", imageKey: "acc-3" },
      { name: "23 Socks", priceInCents: 3500, category: "accessories", imageKey: "acc-4" },
      { name: "23 Crossbody Bag", priceInCents: 14500, category: "accessories", imageKey: "acc-5" },
      { name: "23 Neck Gaiter", priceInCents: 4500, category: "accessories", imageKey: "acc-4" },
    ];
    const inserted = await db.insert(productsTable).values(seedData).returning();
    return res.json({ message: "Seeded successfully", count: inserted.length });
  } catch (err) {
    return res.status(500).json({ error: "Failed to seed products" });
  }
});

export default router;
