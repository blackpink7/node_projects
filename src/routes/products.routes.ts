import { Router, Request, Response } from 'express';
import * as productService from '../services/products.service.js';
import { validate } from '../middleware/validate.js';
import { idParamSchema } from '../schemas/common.schema.js';
import { createProductSchema, updateProductSchema } from '../schemas/products.schema.js';

const router = Router();

router.get('/', async (_req: Request, res: Response) => {
  res.json(await productService.getAllProducts());
});

router.get('/:id', validate(idParamSchema, 'params'), async (_req: Request, res: Response) => {
  res.json(await productService.getProductById(res.locals.params.id));
});

router.post('/', validate(createProductSchema), async (_req: Request, res: Response) => {
  res.status(201).json(await productService.createProduct(res.locals.body));
});

router.patch(
  '/:id',
  validate(idParamSchema, 'params'),
  validate(updateProductSchema),
  async (_req: Request, res: Response) => {
    res.json(await productService.updateProduct(res.locals.params.id, res.locals.body));
  }
);

router.delete('/:id', validate(idParamSchema, 'params'), async (_req: Request, res: Response) => {
  await productService.deleteProduct(res.locals.params.id);
  res.status(204).end();
});

export default router;
