// Carga usuarios ficticios y el catálogo. Uso: npm run seed
// Es idempotente: actualiza lo que ya existe en lugar de duplicarlo.
import bcrypt from 'bcryptjs';
import mongoose from 'mongoose';
import { connectDB } from '../config/db.js';
import { validateEnv } from '../config/env.js';
import Product from '../models/Product.js';
import User from '../models/User.js';

// Datos 100% ficticios (Ley 25.326). Las claves de prueba figuran en el README.
const USERS = [
  {
    name: 'Admin Demo',
    email: 'admin@termo-y-frio.test',
    password: 'AdminPassword123!',
    role: 'admin',
  },
  {
    name: 'Cliente Demo',
    email: 'cliente@termo-y-frio.test',
    password: 'ClientePassword123!',
    role: 'user',
  },
];

function product(category, name, price, duracionOPeso, aptoSinTACC, stock, description) {
  const isSauna = category === 'sesiones-sauna';
  return {
    name,
    price,
    category,
    description,
    image: `assets/img/${category}.svg`,
    rubro: isSauna ? 'sauna' : 'heladeria',
    temperaturaModo: isSauna ? 'calor' : 'frio',
    duracionOPeso,
    aptoSinTACC,
    stock,
  };
}

// Mismos datos que docs/catalogo-base.md
const PRODUCTS = [
  product(
    'sesiones-sauna',
    'Sesión Sauna Seco 45 min',
    9500,
    '45 min',
    false,
    12,
    'Sauna finlandés de calor seco (80–90 °C) con banco de madera de lenga y reposo final.',
  ),
  product(
    'sesiones-sauna',
    'Circuito Sauna Húmedo + Ducha Escocesa',
    14000,
    '75 min',
    false,
    10,
    'Baño de vapor con aromaterapia seguido de duchas alternadas de agua caliente y fría.',
  ),
  product(
    'sesiones-sauna',
    'Pase Pareja Relax Térmico',
    26000,
    '90 min',
    false,
    6,
    'Circuito completo para dos: sauna seco, sauna húmedo, ducha escocesa e infusión de cortesía.',
  ),
  product(
    'sesiones-sauna',
    'Kit Toalla + Esencia de Eucalipto',
    7800,
    '1 kit',
    true,
    25,
    'Toalla de algodón, ojotas descartables y esencia natural de eucalipto, libre de alérgenos.',
  ),
  product(
    'sesiones-sauna',
    'Pase Mensual Sauna Seco (8 sesiones)',
    62000,
    '8 sesiones',
    false,
    15,
    'Ocho sesiones de sauna seco de 45 min para usar en un mes, con reserva previa.',
  ),
  product(
    'sesiones-sauna',
    'Sesión Express Sauna 25 min',
    6000,
    '25 min',
    false,
    20,
    'Sesión corta de sauna seco para el mediodía, ideal antes de volver al trabajo.',
  ),
  product(
    'helados-artesanales',
    'Pote 1/4 kg Pistacho & Chocolate Amargo',
    5200,
    '250 g',
    true,
    40,
    'Pistacho siciliano y chocolate amargo 70 % de cacao, elaborados en el día.',
  ),
  product(
    'helados-artesanales',
    'Pote 1/2 kg Dulce de Leche Granizado',
    9000,
    '500 g',
    false,
    35,
    'Dulce de leche artesanal con escamas de chocolate (las escamas contienen TACC).',
  ),
  product(
    'helados-artesanales',
    'Pote 1 kg Libre Elección',
    16500,
    '1 kg',
    true,
    30,
    'Hasta 4 sabores a elección; se informa al cliente cuáles no son aptos Sin TACC.',
  ),
  product(
    'helados-artesanales',
    'Paleta Artesanal Frutilla al Agua',
    2400,
    '1 unidad',
    true,
    60,
    'Paleta de frutilla natural al agua, sin lácteos ni gluten.',
  ),
  product(
    'postres-frios',
    'Torta Helada Cookies & Cream',
    21000,
    '1,2 kg',
    false,
    8,
    'Base de galletas de chocolate y helado de crema americana con trozos de cookies.',
  ),
  product(
    'postres-frios',
    'Caja Bombón Escocés x6',
    8700,
    '6 unidades',
    false,
    20,
    'Bombones de helado de crema bañados en chocolate semiamargo.',
  ),
  product(
    'postres-frios',
    'Almendrado Artesanal Familiar',
    15500,
    '1 kg',
    true,
    10,
    'Helado de crema con praliné de almendras, para 8 porciones.',
  ),
  product(
    'postres-frios',
    'Vaso Affogato Frío de Especialidad',
    4300,
    '1 vaso',
    true,
    25,
    'Bocha de helado de crema con espresso de especialidad frío.',
  ),
];

// upsert: si no existe lo crea, si existe lo actualiza
const UPSERT = { upsert: true, runValidators: true };

async function seed() {
  for (const { password, ...user } of USERS) {
    const hash = await bcrypt.hash(password, 10);
    await User.updateOne({ email: user.email }, { ...user, password: hash }, UPSERT);
  }

  for (const item of PRODUCTS) {
    await Product.updateOne({ name: item.name }, item, UPSERT);
  }

  const users = await User.countDocuments();
  const products = await Product.countDocuments();
  console.log(`Seed completo: ${users} usuarios y ${products} productos`);
}

try {
  validateEnv();
  await connectDB();
  await seed();
} catch (error) {
  console.error(`El seed falló: ${error.message}`);
  process.exitCode = 1;
} finally {
  await mongoose.disconnect();
}
