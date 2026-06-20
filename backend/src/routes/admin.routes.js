const {
    renderDashboardProductos,
    renderLogin,
    renderCrearProducto,
    renderModificarProducto,
    crearUsuario,
    procesarLogin
} = require("../controllers/admin.controller");

const adminRouter = require("express").Router();

adminRouter.get("/", renderLogin);

adminRouter.post("/", procesarLogin);

adminRouter.post("/usuarios", crearUsuario);

adminRouter.get("/productos", renderDashboardProductos);

adminRouter.get("/productos/crear", renderCrearProducto);

adminRouter.get("/productos/modificar/:id", renderModificarProducto);

module.exports = adminRouter;
