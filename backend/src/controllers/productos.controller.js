//importo los metodos del service
const {
    buscarProductosDB,
    buscarProductosPorIdDB,
    crearProductoDB,
    modificarProductoDB,
    eliminarProductoDB
} = require("../services/producto.service");

const buscarProductos = async (req,res) => {
    const productos = await buscarProductosDB();

    res.send(productos);
};

const buscarProductosPorId = async (req,res) => {
    const {id} = req.params;

    const producto = await buscarProductosPorIdDB(id);
    res.send(producto);
};

const crearProducto = async (req,res) => {
    const {nombre, categoria, precio, descripcion} = req.body;
    // multer guarda el nombre del archivo en req.file.filename
    const imagen = req.file.filename;

    const producto = {nombre, categoria, precio, descripcion, imagen};

    const productoCreado = await crearProductoDB(producto);
    res.send(productoCreado);
};

const modificarProducto = async (req,res) => {
    const {nombre, precio} = req.body;
    const {id} = req.params;
    const producto = {nombre, precio};

    if (req.file){  // si es que el multer atrapó una nueva imagen, la guarda
        producto.imagen = req.file.filename;
    }

    const productoModificado = await modificarProductoDB(id, producto)
    res.send(productoModificado);
};

const desactivarProducto = async (req,res) => {
    const {id} = req.params;

    const productoInactivo = await modificarProductoDB(id, { activo: false });
    res.send(productoInactivo);
};

const reactivarProducto = async (req, res) => {
    const {id} = req.params;
    
    const productoActivo = await modificarProductoDB(id, { activo: true });
    res.send(productoActivo);
};

// const eliminarProducto = async (req,res) => {
//     const {id} = req.params;

//     const productoEliminado = await eliminarProductoDB(id);
//     res.send(productoEliminado);
// };

// exporto las funciones para usarlas en el router
module.exports = {
    buscarProductos,
    buscarProductosPorId,
    crearProducto,
    modificarProducto,
    desactivarProducto,
    reactivarProducto,
    //eliminarProducto
};