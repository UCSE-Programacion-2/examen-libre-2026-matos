// Punto de entrada: valida el entorno, conecta la base y levanta el servidor.
import app from './app.js';
import { connectDB } from './config/db.js';
import { validateEnv } from './config/env.js';

const PORT = process.env.PORT || 4000;

try {
  validateEnv();
  await connectDB();
} catch (error) {
  console.error(`No se pudo iniciar la API: ${error.message}`);
  process.exit(1);
}

// En Express 5 el callback de listen recibe el error (por ejemplo, puerto ocupado)
app.listen(PORT, (error) => {
  if (error) {
    console.error(`No se pudo iniciar el servidor: ${error.message}`);
    process.exit(1);
  }
  console.log(`API Termo & Frío en http://localhost:${PORT}`);
});
