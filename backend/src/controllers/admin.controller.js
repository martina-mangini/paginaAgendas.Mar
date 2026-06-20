//importo los metodos del service de productos
const {
    buscarProductosDB,
    buscarProductosPorIdDB
} = require("../services/producto.service");

const renderLogin = (req, res) => {
    res.render("login.ejs");
};

const renderDashboardProductos = async (req, res, next) => {
    try {
        const productos = await buscarProductosDB();
        res.render("dashboard-productos.ejs", { productos: productos });
    } catch (error) {
        next(error);
    }
};

const renderCrearProducto = (req, res) => {
    res.render("crear-producto.ejs");
};

const renderModificarProducto = async (req, res, next) => {
    try {
        const { id } = req.params;
        const productoAModificar = await buscarProductosPorIdDB(id);
        res.render("modificar-producto.ejs", { producto: productoAModificar });
    } catch (error) {
        next(error);
    }
};

// exporto las funciones para usarlas en el router
module.exports = {
    renderLogin,
    renderDashboardProductos,
    renderCrearProducto,
    renderModificarProducto
};
