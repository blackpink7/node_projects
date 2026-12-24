import { Router, Request, Response } from 'express';
import * as orderService from '../services/orders.service.js';
import { validate } from '../middleware/validate.js';
import { idParamSchema } from '../schemas/common.schema.js';
import { createOrderSchema } from '../schemas/orders.schema.js';

const router = Router();

router.post('/', validate(createOrderSchema), async (req: Request, res: Response) => {
  const order = await orderService.createOrder(res.locals.body);
  res.status(201).json(order);
});

router.get('/:id', validate(idParamSchema, 'params'), async (req: Request, res: Response) => {
  res.json(await orderService.getOrderById(res.locals.params.id));
});

export default router;