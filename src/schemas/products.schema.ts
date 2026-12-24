import { z } from 'zod';

export const createProductSchema = z.object({
  name: z.string({ error: "name matn bo'lishi kerak" }).trim().min(1, "name bo'sh bo'lmasligi kerak").max(100),
  price: z.number({ error: "price raqam bo'lishi kerak" }).int().nonnegative("price manfiy bo'lmasligi kerak"),
  category: z.string({ error: "category matn bo'lishi kerak" }).trim().min(1),
  inStock: z.boolean().optional(),
});

export const updateProductSchema = createProductSchema.partial();

export type CreateProductInput = z.infer<typeof createProductSchema>;
export type UpdateProductInput = z.infer<typeof updateProductSchema>;