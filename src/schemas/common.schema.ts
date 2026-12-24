import { z } from 'zod';

export const idParamSchema = z.object({
  id: z.coerce
    .number({ error: "ID raqam bo'lishi kerak" })
    .int("ID butun son bo'lishi kerak")
    .positive("ID musbat bo'lishi kerak"),
});