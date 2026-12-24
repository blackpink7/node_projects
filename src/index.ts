import express from 'express';
import productsRouter from './routes/products.routes.js';
import ordersRouter from './routes/orders.routes.js';
import { notFound, errorHandler } from './middleware/errors.js';

const app = express();
app.use(express.json());

app.get('/', (req, res) => {
  res.json({ status: 'ok', message: 'Server ishlayapti 🚀' });
});

app.use('/products', productsRouter);
app.use('/orders', ordersRouter);

app.use(notFound);
app.use(errorHandler);

const PORT = Number(process.env.PORT) || 3000;
app.listen(PORT, () => console.log(`Server ishlayapti: http://localhost:${PORT}`));