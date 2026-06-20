//importo las funciones del controller
const {
    buscarProductos,
    buscarProductosPorId,
    crearProducto,
    modificarProducto,
    desactivarProducto,
    reactivarProducto,
} = require("../controllers/productos.controller");

//importo el multer
const multerMW = require("../multer");

//importo los middlewares de validación
const {
    validarIdProducto,
    validarCrearProducto,
    validarModificarProducto
} = require("../middlewares/producto.middleware");

//defino router
const productoRouter = require("express").Router();

productoRouter.get("/", buscarProductos);

productoRouter.get("/:id", validarIdProducto, buscarProductosPorId);

productoRouter.post("/", multerMW.single("imagen"), validarCrearProducto, crearProducto);

productoRouter.put("/:id", validarIdProducto, multerMW.single("imagen"), validarModificarProducto, modificarProducto);

productoRouter.delete("/:id/desactivar", validarIdProducto, desactivarProducto);

productoRouter.patch("/:id/reactivar", validarIdProducto, reactivarProducto);

//exporto el router para usarlo desde el main
module.exports = productoRouter;
