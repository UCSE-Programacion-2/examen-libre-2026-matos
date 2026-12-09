// Verifica que existan las variables sin las que la API no puede funcionar.
const REQUIRED = ['MONGO_URI', 'JWT_SECRET'];

export function validateEnv() {
  const missing = REQUIRED.filter((name) => !process.env[name]);

  if (missing.length > 0) {
    throw new Error(`Faltan variables de entorno: ${missing.join(', ')}. Revisá backend/.env`);
  }
}
