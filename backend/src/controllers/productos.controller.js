//importo los metodos del service
const {
    buscarProductosDB,
    buscarProductosPorIdDB,
    crearProductoDB,
    modificarProductoDB,
} = require("../services/producto.service");

const buscarProductos = async (req, res, next) => {
    try {
        const productos = await buscarProductosDB();
        res.send(productos);
    } catch (error) {
        next(error);
    }
};

const buscarProductosPorId = async (req, res, next) => {
    try {
        const { id } = req.params;
        const producto = await buscarProductosPorIdDB(id);
        res.send(producto);
    } catch (error) {
        next(error);
    }
};

const crearProducto = async (req, res, next) => {
    try {
        const { nombre, categoria, precio, descripcion } = req.body;
        // multer guarda el nombre del archivo en req.file.filename
        const imagen = req.file.filename;
        const producto = { nombre, categoria, precio, descripcion, imagen };

        const productoCreado = await crearProductoDB(producto);
        res.send(productoCreado);
    } catch (error) {
        next(error);
    }
};

const modificarProducto = async (req, res, next) => {
    try {
        const { nombre, precio } = req.body;
        const { id } = req.params;
        const producto = { nombre, precio };

        if (req.file) { // si es que el multer atrapó una nueva imagen, la guarda
            producto.imagen = req.file.filename;
        }

        const productoModificado = await modificarProductoDB(id, producto);
        res.send(productoModificado);
    } catch (error) {
        next(error);
    }
};

const desactivarProducto = async (req, res, next) => {
    try {
        const { id } = req.params;
        const productoInactivo = await modificarProductoDB(id, { activo: false });
        res.send(productoInactivo);
    } catch (error) {
        next(error);
    }
};

const reactivarProducto = async (req, res, next) => {
    try {
        const { id } = req.params;
        const productoActivo = await modificarProductoDB(id, { activo: true });
        res.send(productoActivo);
    } catch (error) {
        next(error);
    }
};

// exporto las funciones para usarlas en el router
module.exports = {
    buscarProductos,
    buscarProductosPorId,
    crearProducto,
    modificarProducto,
    desactivarProducto,
    reactivarProducto,
};
