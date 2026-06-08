// importo el modelo
const Venta = require("../models/venta.model");
const VentaProducto = require("../models/venta_producto.model");


const buscarVentasDB = async () => {
    return await Venta.findAll();
};

const buscarVentaPorIdDB = async (id) => {
    return await Venta.findByPk(id);
};

const crearVentaDB = async (venta, productos) => {

    const ventaCreada = await Venta.create(venta);

    for (const element of productos) {
        await VentaProducto.create({
        venta_id: ventaCreada.id,
        producto_id: element.id,
        cantidad: element.cantidad,
        precio_unitario: element.precio
        })
    }

    return ventaCreada;
};

const descargarExcelVentasDB = async () => {
};


// exporto las funciones para usarlas en el controller
module.exports = {
    buscarVentasDB,
    buscarVentaPorIdDB,
    crearVentaDB,
    descargarExcelVentasDB
};