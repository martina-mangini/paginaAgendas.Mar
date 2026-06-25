//importo los metodos del service
const {
    buscarVentasDB,
    buscarVentaPorIdDB,
    crearVentaDB,
    descargarExcelVentasDB
} = require("../services/venta.service");

const buscarVentas = async (req, res, next) => {
    try {
        const ventas = await buscarVentasDB();
        res.send(ventas);
    } catch (error) {
        next(error);
    }
};

const buscarVentaPorId = async (req, res, next) => {
    try {
        const { id } = req.params;
        const venta = await buscarVentaPorIdDB(id);
        res.send(venta);
    } catch (error) {
        next(error);
    }
};

const crearVenta = async (req, res, next) => {
    try {
        const { fecha, nombre_usuario, precio_total, productos } = req.body;
        const venta = { fecha, nombre_usuario, precio_total };

        const ventaCreada = await crearVentaDB(venta, productos);
        res.send(ventaCreada);
    } catch (error) {
        next(error);
    }
};

const descargarVentas = async (req, res, next) => {
    try {

        const libro_excel = await descargarExcelVentasDB();

        res.setHeader(
            "Content-Type",
            "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
        );

        res.setHeader(
            "Content-Disposition",
            "attachment; filename=ventas.xlsx"
        );

        await libro_excel.xlsx.write(res);

        res.end();

    } catch (error) {
        next(error);
    }
};

// exporto las funciones para usarlas en el router
module.exports = {
    buscarVentas,
    buscarVentaPorId,
    crearVenta,
    descargarVentas,
};
