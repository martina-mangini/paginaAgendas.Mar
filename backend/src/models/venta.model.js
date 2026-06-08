// importo la conexion de la DB
const conexion = require("../db/sequelize.js");
const { DataTypes } = require("sequelize");


const VentaModel = conexion.define("Venta", {
    id: {
        autoIncrement: true,
        type: DataTypes.INTEGER,
        unique: true, 
        primaryKey: true,
        allowNull: false
    },
    fecha: {
        type: DataTypes.STRING,
    },
    nombre_usuario: {
        type: DataTypes.STRING,
    },
    precio_total: {
        type: DataTypes.INTEGER,
    }
});

//SINCRONIZAR MODELO CON BD
(async () => {
    await VentaModel.sync();
})();

//exporto el modelo para usarlo en el service
module.exports = VentaModel;