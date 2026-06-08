//importo las funciones del controller
const {
    buscarVentas,
    buscarVentaPorId,
    crearVenta,
    descargarVentas,
} = require("../controllers/venta.controller");

//defino router
const ventaRouter = require("express").Router();

ventaRouter.get("/", buscarVentas);

ventaRouter.get("/:id", buscarVentaPorId);

ventaRouter.post("/", crearVenta);

ventaRouter.get("/descargar/excel", descargarVentas);


//exporto el router para usarlo desde el main
module.exports = ventaRouter;