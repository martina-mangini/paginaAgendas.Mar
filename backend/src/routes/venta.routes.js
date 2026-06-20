//importo las funciones del controller
const {
    buscarVentas,
    buscarVentaPorId,
    crearVenta,
    descargarVentas,
} = require("../controllers/venta.controller");

//importo los middlewares de validación
const {
    validarIdVenta,
    validarCrearVenta
} = require("../middlewares/venta.middleware");

//defino router
const ventaRouter = require("express").Router();

ventaRouter.get("/", buscarVentas);

ventaRouter.get("/:id", validarIdVenta, buscarVentaPorId);

ventaRouter.post("/", validarCrearVenta, crearVenta);

ventaRouter.get("/descargar/excel", descargarVentas);

//exporto el router para usarlo desde el main
module.exports = ventaRouter;
