import mongoose from "mongoose";

const productoSchema = new mongoose.Schema({
  nombre: {
    type: String,
    required: [true, "El nombre es obligatorio"]
  },
  precio: {
    type: Number,
    required: [true, "El precio es obligatorio"]
  },
  stock: {
    type: Number,
    required: [true, "El stock es obligatorio"]
  },
  categoria: {
    type: Number,
    required: [true, "La categoría es obligatoria"]
  },
  fechaCreacion: {
    type: Date,
    default: Date.now
  }
});

export default mongoose.model("Producto", productoSchema);
