// importo el modelo
const Venta = require("../models/venta.model");
const VentaProducto = require("../models/venta_producto.model");
const { Venta: Compra, Producto: Articulo } = require("../relaciones");


const buscarVentasDB = async () => {
    return await Venta.findAll({ include: [{ model: Articulo, as: "DetalledeArticulos", through: { as: "DetalledeVenta",attributes: ["cantidad", "precio_unitario"]} }] });
};

const buscarVentaPorIdDB = async (id) => {
    return await Venta.findByPk(id, { include: [{ model: Articulo, as: "DetalledeArticulos", through: { as: "DetalledeVenta",attributes: ["cantidad", "precio_unitario"] } }] });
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