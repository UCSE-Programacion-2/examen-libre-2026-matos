// Arma la aplicación Express: middlewares y rutas. No abre el puerto.
import express from 'express';
import healthRoutes from './routes/health.routes.js';

const app = express();

// Convierte el cuerpo JSON de las peticiones en req.body
app.use(express.json());

app.use('/api/health', healthRoutes);

export default app;
