import { eq } from 'drizzle-orm';
import { db } from '../db.js';
import { products } from '../schema.js';
import { AppError } from '../middleware/errors.js';
import type { CreateProductInput, UpdateProductInput } from '../schemas/products.schema.js';

export async function getAllProducts() {
  return db.select().from(products).orderBy(products.id);
}

export async function getProductById(id: number) {
  const [product] = await db.select().from(products).where(eq(products.id, id));
  if (!product) throw new AppError('Mahsulot topilmadi', 404);
  return product;
}

export async function createProduct(data: CreateProductInput) {
  const [product] = await db.insert(products).values(data).returning();
  return product;
}

export async function updateProduct(id: number, data: UpdateProductInput) {
  if (Object.keys(data).length === 0) {
    throw new AppError("Hech bo'lmasa bitta maydon yuboring", 400);
  }
  const [product] = await db.update(products).set(data).where(eq(products.id, id)).returning();
  if (!product) throw new AppError('Mahsulot topilmadi', 404);
  return product;
}

export async function deleteProduct(id: number) {
  const deleted = await db.delete(products).where(eq(products.id, id)).returning();
  if (deleted.length === 0) throw new AppError('Mahsulot topilmadi', 404);
}