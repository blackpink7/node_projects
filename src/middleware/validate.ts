import { Request, Response, NextFunction } from 'express';
import { z } from 'zod';
import { AppError } from './errors.js';

export function validate(schema: z.ZodType, source: 'body' | 'params' | 'query' = 'body') {
  return (req: Request, res: Response, next: NextFunction) => {
    const result = schema.safeParse(req[source]);

    if (!result.success) {
      const details = result.error.issues.map(issue => ({
        field: issue.path.join('.') || source,
        message: issue.message,
      }));
      throw new AppError("Ma'lumot noto'g'ri", 400, details);
    }

    res.locals[source] = result.data;
    next();
  };
}