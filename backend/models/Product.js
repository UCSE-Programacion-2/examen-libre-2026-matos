import mongoose from 'mongoose';

// Valores permitidos: también los usa el seed y las validaciones
export const CATEGORIES = ['sesiones-sauna', 'helados-artesanales', 'postres-frios'];
export const RUBROS = ['sauna', 'heladeria'];
export const TEMPERATURAS = ['calor', 'frio'];

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: [true, 'El nombre es obligatorio'], trim: true },
    price: {
      type: Number,
      required: [true, 'El precio es obligatorio'],
      min: [0, 'El precio no puede ser negativo'],
    },
    category: { type: String, required: true, enum: CATEGORIES },
    description: { type: String, required: [true, 'La descripción es obligatoria'], trim: true },
    image: { type: String, trim: true, default: '' },
    rubro: { type: String, required: true, enum: RUBROS },
    temperaturaModo: { type: String, required: true, enum: TEMPERATURAS },
    duracionOPeso: { type: String, required: [true, 'Indicá la duración o el peso'], trim: true },
    aptoSinTACC: { type: Boolean, required: true, default: false },
    stock: {
      type: Number,
      required: [true, 'El stock es obligatorio'],
      min: [0, 'El stock no puede ser negativo'],
    },
    // Eliminación lógica: false = dado de baja (sigue guardado, pero no se muestra)
    active: { type: Boolean, default: true },
  },
  { timestamps: true },
);

export default mongoose.model('Product', productSchema);
