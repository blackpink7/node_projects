import { z } from 'zod';

export const createOrderSchema = z.object({
  userId: z.number({ error: "userId raqam bo'lishi kerak" }).int().positive(),
  items: z
    .array(
      z.object({
        productId: z.number().int().positive(),
        quantity: z.number().int().min(1, "quantity kamida 1 bo'lishi kerak"),
      })
    )
    .min(1, "Buyurtmada kamida bitta mahsulot bo'lishi kerak"),
});

export type CreateOrderInput = z.infer<typeof createOrderSchema>;