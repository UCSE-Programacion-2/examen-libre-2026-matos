// Arma la aplicación Express: middlewares y rutas. No abre el puerto.
import cors from 'cors';
import express from 'express';
import { corsOptions } from './config/cors.js';
import { errorHandler, notFoundHandler } from './middlewares/error.middleware.js';
import authRoutes from './routes/auth.routes.js';
import healthRoutes from './routes/health.routes.js';
import productRoutes from './routes/products.routes.js';

const app = express();

// Permite que el frontend (otro origen) llame a la API, incluido el preflight OPTIONS
app.use(cors(corsOptions));

// Convierte el cuerpo JSON de las peticiones en req.body
app.use(express.json());

app.use('/api/health', healthRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);

// Van al final: solo se llega si ninguna ruta respondió o hubo un error
app.use(notFoundHandler);
app.use(errorHandler);

export default app;
