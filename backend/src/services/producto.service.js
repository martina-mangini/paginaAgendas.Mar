// importo el modelo
const Producto = require("../models/producto.model");

const buscarProductosDB = async () => {
    return await Producto.findAll();
};

const buscarProductosPorIdDB = async (id) => {
    return await Producto.findByPk(id);
};

const crearProductoDB = async (producto) => {
    return await Producto.create(producto);
};

const modificarProductoDB = async (id, producto) => {
    const prodModificado = await Producto.update(producto, {where:{id}});
    return prodModificado;
};

// const eliminarProductoDB = async (id) => {
//     const prodEliminado = await Producto.destroy({where: {id}});
//     return prodEliminado;
// };

// exporto las funciones para usarlas en el controller
module.exports = {
    buscarProductosDB,
    buscarProductosPorIdDB,
    crearProductoDB,
    modificarProductoDB,
    //eliminarProductoDB
};