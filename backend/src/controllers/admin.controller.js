//importo los metodos del service de productos
const {
    buscarProductosDB,
    buscarProductosPorIdDB
} = require("../services/producto.service");

const renderLogin = (req, res) => {
    res.render("login.ejs");
};

const renderDashboardProductos = async (req, res) => {
    //const productos = await buscarProductosDB();

    // productos de prueba para ver el render
    const productos = [
        {
        "id": 1,
        "nombre": "Agenda Prestamistas",
        "categoria": "agendas",
        "precio": 22500,
        "activo": true,
        "descripcion": "Agenda personalizada especial para quienes se encargan de otorgar prestamos.",
        "imagen": "sdad"
    },

    {
        "id": 4,
        "nombre": "util escolar",
        "categoria": "utiles",
        "precio": 11600,
        "activo": false,
        "descripcion": "Agenda personalizada para quienes son fanaticos de la pelicula del principito. Incluye ojoas personalizadas con el personaje, y tematica del mismo, a tu gusto",
        "imagen": "saaas"
    },

    {
        "id": 10,
        "nombre": "Agenda Universitaria",
        "categoria": "agendas",
        "precio": 15000,
        "activo": true,
        "descripcion": "Agenda personalizada para univesitarios. Especial para anotar fechas importantes.",
        "imagen": "ñañaña"
    }]

    res.render("dashboard-productos.ejs", { productos: productos });
};

const renderCrearProducto = (req, res) => {
    res.render("crear-producto.ejs");
};

const renderModificarProducto = async (req, res) => {
    const {id} = req.params; 
    const productoAModificar = await buscarProductosPorIdDB(id);
    
    res.render("modificar-producto.ejs", { producto: productoAModificar});
};

// exporto las funciones para usarlas en el router
module.exports = {
    renderLogin,
    renderDashboardProductos,
    renderCrearProducto,
    renderModificarProducto
};