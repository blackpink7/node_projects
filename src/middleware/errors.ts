import { Request, Response, NextFunction } from 'express';

export class AppError extends Error {
  constructor(
    message: string,
    public status = 500,
    public details?: { field: string; message: string }[]
  ) {
    super(message);
  }
}

export function notFound(req: Request, res: Response) {
  res.status(404).json({ error: "Bunday yo'l mavjud emas" });
}

export function errorHandler(err: any, req: Request, res: Response, next: NextFunction) {
  console.error('❌', err.cause?.message ?? err.message);

  if (err instanceof AppError) {
    res.status(err.status).json({
      error: err.message,
      ...(err.details && { details: err.details }),
    });
    return;
  }

  const code = err.cause?.code;
  if (typeof code === 'string' && code.startsWith('23')) {
    res.status(400).json({ error: "Ma'lumot bazaning qoidalariga mos emas" });
    return;
  }

  res.status(500).json({ error: 'Ichki server xatosi' });
}