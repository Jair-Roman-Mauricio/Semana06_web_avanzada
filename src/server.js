import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import morgan from "morgan";
import { fileURLToPath } from "url";
import { dirname, join } from "path";
import conectarDB from "./config/db.js";
import productoRoutes from "./routes/productoRoutes.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

dotenv.config({ path: join(__dirname, "../.env") });

const app = express();

// conectar a MongoDB
conectarDB();

// middlewares
app.use(cors());
app.use(morgan("dev"));
app.use(express.json());

// static frontend
app.use(express.static(join(__dirname, "../public")));

// rutas
app.use("/api/productos", productoRoutes);

// puerto
const PORT = process.env.PORT || 4000;

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
