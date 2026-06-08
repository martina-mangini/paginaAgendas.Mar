// importo la conexion de la DB
const conexion = require("../db/sequelize.js");
const { DataTypes } = require("sequelize");


const VentaProductoModel = conexion.define("Venta_Producto", {
    venta_id: {
        type: DataTypes.INTEGER,
    },
    producto_id: {
        type: DataTypes.INTEGER,
    },
    cantidad: {
        type: DataTypes.INTEGER,
    },
    precio_unitario: {
        type: DataTypes.FLOAT,
    }
});

//SINCRONIZAR MODELO CON BD
(async () => {
    await VentaProductoModel.sync();
})();

//exporto el modelo para usarlo en el service
module.exports = VentaProductoModel;