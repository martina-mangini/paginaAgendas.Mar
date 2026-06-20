const bcrypt = require("bcryptjs");

const {
    buscarProductosDB,
    buscarProductosPorIdDB
} = require("../services/producto.service");

const {
    crearUsuarioDB,
    buscarUsuarioPorEmailDB
} = require("../services/usuario.service");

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

const crearUsuario = async (req, res, next) => {
    try {
        const { email, contraseña } = req.body;
        const usuario = await crearUsuarioDB(email, contraseña);
        res.send(usuario);
    } catch (error) {
        next(error);
    }
};

const procesarLogin = async (req, res, next) => {
    try {
        const { email, contraseña } = req.body;

        const usuario = await buscarUsuarioPorEmailDB(email);

        if (!usuario) {
            const error = new Error("Usuario o contraseña incorrectos");
            error.status = 401;
            return next(error);
        }

        const contraseñaValida = await bcrypt.compare(contraseña, usuario.contraseña);

        if (!contraseñaValida) {
            const error = new Error("Usuario o contraseña incorrectos");
            error.status = 401;
            return next(error);
        }

        res.json({ ok: true });
        
    } catch (error) {
        next(error);
    }
};

module.exports = {
    renderLogin,
    renderDashboardProductos,
    renderCrearProducto,
    renderModificarProducto,
    crearUsuario,
    procesarLogin
};
