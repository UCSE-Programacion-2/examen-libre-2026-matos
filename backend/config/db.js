// Conexión a MongoDB con Mongoose.
import dns from 'node:dns';
import mongoose from 'mongoose';

export async function connectDB() {
  // Opcional: en algunas PC, Node no puede resolver direcciones mongodb+srv
  // con el DNS local (error querySrv ECONNREFUSED). Acá se indica otro DNS.
  if (process.env.DNS_SERVERS) {
    dns.setServers(process.env.DNS_SERVERS.split(','));
  }

  const { connection } = await mongoose.connect(process.env.MONGO_URI, {
    // Si el servidor no responde en 10 s, fallar en vez de quedar esperando
    serverSelectionTimeoutMS: 10000,
  });

  // Se muestra el nombre de la base, nunca la cadena (tiene la contraseña)
  console.log(`MongoDB conectado (base: ${connection.name})`);
}
