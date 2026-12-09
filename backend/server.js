// Punto de entrada: levanta el servidor HTTP.
import app from './app.js';

const PORT = process.env.PORT || 4000;

// En Express 5 el callback de listen recibe el error (por ejemplo, puerto ocupado)
app.listen(PORT, (error) => {
  if (error) {
    console.error(`No se pudo iniciar el servidor: ${error.message}`);
    process.exit(1);
  }
  console.log(`API Termo & Frío en http://localhost:${PORT}`);
});
