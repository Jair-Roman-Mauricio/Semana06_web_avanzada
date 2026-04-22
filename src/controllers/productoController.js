import Producto from "../models/Producto.js";

// CREAR
export const crearProducto = async (req, res) => {
  try {
    const producto = await Producto.create(req.body);

    return res.status(201).json({
      ok: true,
      data: producto
    });

  } catch (error) {
    return res.status(400).json({
      ok: false,
      mensaje: error.message
    });
  }
};

// LISTAR — filtro por categoría, paginación, ordenamiento por precio, búsqueda por nombre
export const obtenerProductos = async (req, res) => {
  try {
    const { page = 1, limit = 5, categoria, nombre, sort = "asc" } = req.query;

    const filtro = {};

    if (categoria !== undefined) filtro.categoria = Number(categoria);
    if (nombre) filtro.nombre = { $regex: nombre, $options: "i" };

    const orden = sort === "desc" ? -1 : 1;
    const skip = (Number(page) - 1) * Number(limit);

    const [productos, total] = await Promise.all([
      Producto.find(filtro)
        .sort({ precio: orden })
        .skip(skip)
        .limit(Number(limit)),
      Producto.countDocuments(filtro)
    ]);

    return res.json({
      ok: true,
      total,
      page: Number(page),
      limit: Number(limit),
      data: productos
    });

  } catch (error) {
    return res.status(500).json({
      ok: false,
      mensaje: "Error del servidor"
    });
  }
};

// OBTENER POR ID
export const obtenerProducto = async (req, res) => {
  try {
    const producto = await Producto.findById(req.params.id);

    if (!producto) {
      return res.status(404).json({
        ok: false,
        mensaje: "Producto no encontrado"
      });
    }

    return res.json({
      ok: true,
      data: producto
    });

  } catch (error) {
    return res.status(400).json({
      ok: false,
      mensaje: "ID inválido"
    });
  }
};

// ACTUALIZAR
export const actualizarProducto = async (req, res) => {
  try {
    const producto = await Producto.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!producto) {
      return res.status(404).json({
        ok: false,
        mensaje: "Producto no encontrado"
      });
    }

    return res.json({
      ok: true,
      data: producto
    });

  } catch (error) {
    return res.status(400).json({
      ok: false,
      mensaje: error.message
    });
  }
};

// ELIMINAR
export const eliminarProducto = async (req, res) => {
  try {
    const producto = await Producto.findByIdAndDelete(req.params.id);

    if (!producto) {
      return res.status(404).json({
        ok: false,
        mensaje: "Producto no encontrado"
      });
    }

    return res.json({
      ok: true,
      mensaje: "Producto eliminado"
    });

  } catch (error) {
    return res.status(400).json({
      ok: false,
      mensaje: "ID inválido"
    });
  }
};
