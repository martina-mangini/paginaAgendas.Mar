//importo los metodos del service
const {
    buscarVentasDB,
    buscarVentaPorIdDB,
    crearVentaDB,
    descargarExcelVentasDB
} = require("../services/venta.service");


const buscarVentas = async (req,res) => {
    const ventas = await buscarVentasDB();

    res.send(ventas);
};

const buscarVentaPorId = async (req,res) => {
    const {id} = req.params;

    const venta = await buscarVentaPorIdDB(id);
    res.send(venta);
};

const crearVenta = async (req,res) => {
    const {fecha, nombre_usuario, precio_total, productos} = req.body;
    const venta = {fecha, nombre_usuario, precio_total};

    const ventaCreada = await crearVentaDB(venta, productos);
    res.send(ventaCreada);
};

const descargarVentas = async (req,res) => {
};

// exporto las funciones para usarlas en el router
module.exports = {
    buscarVentas,
    buscarVentaPorId,
    crearVenta,
    descargarVentas,
};