import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import dotenv from 'dotenv';
import rateLimit from 'express-rate-limit';
import { json, urlencoded } from 'express';
import swaggerUi from 'swagger-ui-express';
import swaggerJsdoc from 'swagger-jsdoc';
import { createProxyMiddleware } from 'http-proxy-middleware';
import authRoutes from './routes/authRoutes';
import menuRoutes from './routes/menuRoutes';
import orderRoutes from './routes/orderRoutes';
import adminRoutes from './routes/adminRoutes';
import reservationRoutes from './routes/reservationRoutes';
import { errorHandler } from './middleware/errorHandler';

dotenv.config();

const app = express();
const port = process.env.PORT || 4000;

const specs = swaggerJsdoc({
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Restaurant Management API',
      version: '1.0.0',
      description: 'API documentation for restaurant management platform',
    },
    servers: [
      { url: `http://localhost:${port}` },
    ],
  },
  apis: ['./src/routes/*.ts'],
});

app.use(helmet());
app.use(cors({ origin: process.env.FRONTEND_URL || 'http://localhost:3000' }));
app.use(json());
app.use(urlencoded({ extended: true }));
app.use(morgan('combined'));

app.use(rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 120,
  standardHeaders: true,
  legacyHeaders: false,
}));

app.get('/', (_req, res) => {
  res.json({ status: 'ok', message: 'Restaurant platform backend running.' });
});

app.use('/api/auth', authRoutes);
app.use('/api/menu', menuRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/reservations', reservationRoutes);
app.use('/api/docs', swaggerUi.serve, swaggerUi.setup(specs));

// Proxy all non-/api requests to the frontend container so the app is reachable on one host port
const frontendTarget = process.env.FRONTEND_INTERNAL_URL || 'http://frontend:3000';
app.use((req, _res, next) => {
  const path = req.path || '';
  if (path.startsWith('/api') || path.startsWith('/socket.io') || path.startsWith('/api/docs')) return next();
  return next();
});
app.use('*', createProxyMiddleware({
  target: frontendTarget,
  changeOrigin: true,
  ws: true,
  logLevel: 'silent',
}));

app.use(errorHandler);

app.listen(port, () => {
  console.log(`Backend listening on port ${port}`);
});
