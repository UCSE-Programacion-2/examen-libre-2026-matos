// Arma la aplicación Express: middlewares y rutas. No abre el puerto.
import express from 'express';
import { errorHandler, notFoundHandler } from './middlewares/error.middleware.js';
import authRoutes from './routes/auth.routes.js';
import healthRoutes from './routes/health.routes.js';

const app = express();

// Convierte el cuerpo JSON de las peticiones en req.body
app.use(express.json());

app.use('/api/health', healthRoutes);
app.use('/api/auth', authRoutes);

// Van al final: solo se llega si ninguna ruta respondió o hubo un error
app.use(notFoundHandler);
app.use(errorHandler);

export default app;
