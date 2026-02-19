import cors from 'cors';
import express from 'express';
import rateLimit from 'express-rate-limit';
import imeiRoutes from './routes/imeiRoutes.js';
import { env } from './config/env.js';
import { errorHandler, notFound } from './middleware/errorHandler.js';

const app = express();

app.use(cors({ origin: env.frontendOrigin === '*' ? true : env.frontendOrigin }));
app.use(express.json({ limit: '100kb' }));
app.use(rateLimit({ windowMs: 15 * 60 * 1000, limit: 150 }));

app.get('/health', (req, res) => {
  res.status(200).json({ status: 'ok' });
});

app.use('/', imeiRoutes);
app.use(notFound);
app.use(errorHandler);

export default app;
