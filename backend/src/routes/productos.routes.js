//importo las funciones del controller
const {
    buscarProductos,
    buscarProductosPorId,
    crearProducto,
    modificarProducto,
    desactivarProducto,
    reactivarProducto,
    eliminarProducto
} = require("../controllers/productos.controller");

//importo el multer
const multerMW = require("../multer");

//defino router
const productoRouter = require("express").Router();

productoRouter.get("/", buscarProductos);

productoRouter.get("/:id", buscarProductosPorId);

productoRouter.post("/", multerMW.single("imagen"), crearProducto);

productoRouter.put("/:id", multerMW.single("imagen"), modificarProducto);

productoRouter.delete("/:id/desactivar", desactivarProducto);

productoRouter.patch("/:id/reactivar", reactivarProducto);

//productoRouter.delete("/:id", eliminarProducto);

//exporto el router para usarlo desde el main
module.exports = productoRouter;