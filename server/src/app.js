import cors from 'cors';
import express from 'express';
import { authRouter } from './routes/auth.routes.js';
import { helpRouter } from './routes/help.routes.js';
import { orderRouter } from './routes/order.routes.js';
import { paymentRouter } from './routes/payment.routes.js';
import { productRouter } from './routes/product.routes.js';
import { errorHandler, notFound } from './middleware/error.js';

export const app = express();

app.use(cors({
  origin: process.env.CLIENT_URL?.split(',') || ['http://localhost:4200'],
  credentials: true
}));
app.use(express.json({ limit: '1mb' }));

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', service: 'mishti-farmer-api' });
});

app.use('/api/auth', authRouter);
app.use('/api/products', productRouter);
app.use('/api/orders', orderRouter);
app.use('/api/help', helpRouter);
app.use('/api/payments', paymentRouter);

app.use(notFound);
app.use(errorHandler);
