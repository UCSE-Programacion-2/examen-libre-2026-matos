// Orígenes del navegador que pueden llamar a la API.
// FRONTEND_ORIGIN acepta uno o varios, separados por coma.
const LOCAL_PORTS = [3000, 5173, 5500];

const DEFAULT_ORIGINS = LOCAL_PORTS.flatMap((port) => [
  `http://localhost:${port}`,
  `http://127.0.0.1:${port}`,
]);

export function getAllowedOrigins() {
  const fromEnv = (process.env.FRONTEND_ORIGIN ?? '')
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean);

  return [...new Set([...fromEnv, ...DEFAULT_ORIGINS])];
}

export const corsOptions = {
  origin: getAllowedOrigins(),
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'],
  // Authorization hace falta para mandar el token JWT
  allowedHeaders: ['Content-Type', 'Authorization'],
};
