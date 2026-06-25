// importo el modelo
const Venta = require("../models/venta.model");
const VentaProducto = require("../models/venta_producto.model");
const ExcelJS = require("exceljs");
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

    const ventas = await Venta.findAll();

    const libro_excel = new ExcelJS.Workbook();

    const hoja_excel = libro_excel.addWorksheet("Ventas");

    hoja_excel.columns = [
        { header: "ID", key: "id", width: 10 },
        { header: "Fecha", key: "fecha", width: 30 },
        { header: "Usuario", key: "nombre_usuario", width: 30 },
        { header: "Precio Total", key: "precio_total", width: 20 }
    ];

    ventas.forEach((venta) => {
        hoja_excel.addRow({
            id: venta.id,
            fecha: venta.fecha,
            nombre_usuario: venta.nombre_usuario,
            precio_total: venta.precio_total
        });
    });

    return libro_excel;
};

// exporto las funciones para usarlas en el controller
module.exports = {
    buscarVentasDB,
    buscarVentaPorIdDB,
    crearVentaDB,
    descargarExcelVentasDB
};