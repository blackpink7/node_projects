import { eq, inArray } from 'drizzle-orm';
import { db } from '../db.js';
import { products, orders, orderItems, users } from '../schema.js';
import { AppError } from '../middleware/errors.js';
import type { CreateOrderInput } from '../schemas/orders.schema.js';

export async function getOrderById(id: number) {
  const order = await db.query.orders.findFirst({
    where: eq(orders.id, id),
    with: {
      user: { columns: { id: true, name: true, phone: true } },
      items: { with: { product: { columns: { name: true } } } },
    },
  });
  if (!order) throw new AppError('Buyurtma topilmadi', 404);
  return order;
}

export async function createOrder({ userId, items: rawItems }: CreateOrderInput) {
  // Bir xil mahsulot bir necha marta kelsa, miqdorlarni qo'shamiz
  const merged = new Map<number, number>();
  for (const i of rawItems) merged.set(i.productId, (merged.get(i.productId) ?? 0) + i.quantity);
  const items = [...merged].map(([productId, quantity]) => ({ productId, quantity }));

  const orderId = await db.transaction(async (tx) => {
    const [user] = await tx.select({ id: users.id }).from(users).where(eq(users.id, userId));
    if (!user) throw new AppError('Foydalanuvchi topilmadi', 404);

    const found = await tx
      .select()
      .from(products)
      .where(inArray(products.id, items.map(i => i.productId)));

    if (found.length !== items.length) {
      throw new AppError('Mahsulot topilmadi', 404);
    }

    const outOfStock = found.filter(p => !p.inStock).map(p => p.name);
    if (outOfStock.length > 0) {
      throw new AppError(`Omborda yo'q: ${outOfStock.join(', ')}`, 400);
    }

    const priceMap = new Map(found.map(p => [p.id, p.price]));
    const total = items.reduce((sum, i) => sum + priceMap.get(i.productId)! * i.quantity, 0);

    const [order] = await tx.insert(orders).values({ userId, total }).returning();

    await tx.insert(orderItems).values(
      items.map(i => ({
        orderId: order.id,
        productId: i.productId,
        quantity: i.quantity,
        price: priceMap.get(i.productId)!,
      }))
    );

    return order.id;
  });

  return getOrderById(orderId);
}
