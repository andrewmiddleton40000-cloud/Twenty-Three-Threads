import { Router, type IRouter } from "express";
import { db, ordersTable, orderItemsTable } from "@workspace/db";
import { eq, desc, sql } from "drizzle-orm";

const router: IRouter = Router();

router.get("/orders", async (_req, res) => {
  try {
    const orders = await db
      .select()
      .from(ordersTable)
      .orderBy(desc(ordersTable.createdAt));
    const items = await db.select().from(orderItemsTable);
    const result = orders.map((o) => ({
      ...o,
      items: items.filter((i) => i.orderId === o.id),
    }));
    res.json(result);
  } catch {
    res.status(500).json({ error: "Failed to fetch orders" });
  }
});

router.get("/orders/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);
    const [order] = await db.select().from(ordersTable).where(eq(ordersTable.id, id));
    if (!order) return res.status(404).json({ error: "Order not found" });
    const items = await db.select().from(orderItemsTable).where(eq(orderItemsTable.orderId, id));
    return res.json({ ...order, items });
  } catch {
    return res.status(500).json({ error: "Failed to fetch order" });
  }
});

router.post("/orders", async (req, res) => {
  try {
    const { customerName, customerEmail, status, totalInCents, notes, items } = req.body;
    const [order] = await db
      .insert(ordersTable)
      .values({ customerName, customerEmail, status: status ?? "pending", totalInCents, notes })
      .returning();
    if (items && Array.isArray(items) && items.length > 0) {
      await db.insert(orderItemsTable).values(
        items.map((it: { productId?: number; productName: string; category: string; quantity?: number; priceInCents: number }) => ({
          orderId: order.id,
          productId: it.productId ?? null,
          productName: it.productName,
          category: it.category,
          quantity: it.quantity ?? 1,
          priceInCents: it.priceInCents,
        }))
      );
    }
    const insertedItems = await db.select().from(orderItemsTable).where(eq(orderItemsTable.orderId, order.id));
    res.status(201).json({ ...order, items: insertedItems });
  } catch {
    res.status(500).json({ error: "Failed to create order" });
  }
});

router.put("/orders/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);
    const { status, notes } = req.body;
    const updates: Record<string, unknown> = { updatedAt: new Date() };
    if (status !== undefined) updates.status = status;
    if (notes !== undefined) updates.notes = notes;
    const [updated] = await db
      .update(ordersTable)
      .set(updates)
      .where(eq(ordersTable.id, id))
      .returning();
    if (!updated) return res.status(404).json({ error: "Order not found" });
    const items = await db.select().from(orderItemsTable).where(eq(orderItemsTable.orderId, id));
    return res.json({ ...updated, items });
  } catch {
    return res.status(500).json({ error: "Failed to update order" });
  }
});

router.delete("/orders/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);
    const [deleted] = await db.delete(ordersTable).where(eq(ordersTable.id, id)).returning();
    if (!deleted) return res.status(404).json({ error: "Order not found" });
    return res.json({ success: true });
  } catch {
    return res.status(500).json({ error: "Failed to delete order" });
  }
});

router.get("/admin/order-stats", async (_req, res) => {
  try {
    const orders = await db.select().from(ordersTable);
    const total = orders.length;
    const totalRevenue = orders
      .filter((o) => o.status !== "cancelled")
      .reduce((sum, o) => sum + o.totalInCents, 0);
    const byStatus: Record<string, number> = {};
    for (const o of orders) {
      byStatus[o.status] = (byStatus[o.status] ?? 0) + 1;
    }
    const avgOrderValue = total > 0 ? Math.round(totalRevenue / (total - (byStatus["cancelled"] ?? 0) || 1)) : 0;
    res.json({ total, totalRevenue, avgOrderValue, byStatus });
  } catch {
    res.status(500).json({ error: "Failed to fetch order stats" });
  }
});

router.post("/admin/seed-orders", async (_req, res) => {
  try {
    const existing = await db.select().from(ordersTable);
    if (existing.length > 0) {
      return res.json({ message: "Orders already seeded", count: existing.length });
    }
    const sampleOrders = [
      { customerName: "Amara Diallo", customerEmail: "amara@example.com", status: "delivered" as const, totalInCents: 70500, notes: null,
        items: [{ productName: "Signature Hoodie", category: "apparel", quantity: 1, priceInCents: 28500 }, { productName: "Color Block Set", category: "sets", quantity: 1, priceInCents: 42000 }] },
      { customerName: "Kofi Mensah", customerEmail: "kofi@example.com", status: "shipped" as const, totalInCents: 49000, notes: "Gift wrap please",
        items: [{ productName: "Kente Heritage Set", category: "africa", quantity: 1, priceInCents: 49000 }] },
      { customerName: "Zara Okonkwo", customerEmail: "zara@example.com", status: "processing" as const, totalInCents: 36500, notes: null,
        items: [{ productName: "23 Lightning Tee", category: "tees", quantity: 2, priceInCents: 11500 }, { productName: "23 Black Cinch", category: "draws", quantity: 1, priceInCents: 6500 }, { productName: "23 Quilted Chain Bag", category: "bags", quantity: 0, priceInCents: 7000 }] },
      { customerName: "Emeka Nwosu", customerEmail: "emeka@example.com", status: "pending" as const, totalInCents: 64000, notes: "Size L",
        items: [{ productName: "Silk Palazzo Set", category: "sets", quantity: 1, priceInCents: 64000 }] },
      { customerName: "Fatima Al-Hassan", customerEmail: "fatima@example.com", status: "delivered" as const, totalInCents: 93500, notes: null,
        items: [{ productName: "Iridescent Dragon Set", category: "sets", quantity: 1, priceInCents: 58000 }, { productName: "23 Cognac Messenger", category: "bags", quantity: 1, priceInCents: 25500 }, { productName: "23 Cap", category: "accessories", quantity: 1, priceInCents: 8500 }, { productName: "23 Beanie", category: "accessories", quantity: 1, priceInCents: 6500 } ] },
      { customerName: "Tunde Adeyemi", customerEmail: "tunde@example.com", status: "cancelled" as const, totalInCents: 38000, notes: "Changed mind",
        items: [{ productName: "Heritage Tan Twill", category: "safari", quantity: 1, priceInCents: 38000 }] },
      { customerName: "Nkechi Eze", customerEmail: "nkechi@example.com", status: "shipped" as const, totalInCents: 55500, notes: null,
        items: [{ productName: "Ndebele Geometric", category: "africa", quantity: 1, priceInCents: 47000 }, { productName: "23 Socks", category: "accessories", quantity: 2, priceInCents: 4250 }] },
      { customerName: "Segun Bello", customerEmail: "segun@example.com", status: "processing" as const, totalInCents: 46000, notes: "Express shipping",
        items: [{ productName: "Military Field Division", category: "safari", quantity: 1, priceInCents: 46000 }] },
    ];
    for (const { items, ...orderData } of sampleOrders) {
      const [order] = await db.insert(ordersTable).values(orderData).returning();
      if (items.length > 0) {
        await db.insert(orderItemsTable).values(items.map((it) => ({ orderId: order.id, ...it })));
      }
    }
    return res.json({ message: "Orders seeded", count: sampleOrders.length });
  } catch (err) {
    return res.status(500).json({ error: "Failed to seed orders" });
  }
});

export default router;
