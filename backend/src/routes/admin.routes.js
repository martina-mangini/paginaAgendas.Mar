//importo las funciones del controller
const {
    renderDashboardProductos,
    renderLogin,
    renderCrearProducto,
    renderModificarProducto 
} = require("../controllers/admin.controller");

//defino router
const adminRouter = require("express").Router();

adminRouter.get("/", renderLogin);

adminRouter.get("/productos", renderDashboardProductos);

adminRouter.get("/productos/crear", renderCrearProducto);

adminRouter.get("/productos/modificar/:id", renderModificarProducto);

//exporto el router para usarlo desde el main
module.exports = adminRouter;