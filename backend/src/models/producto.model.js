// importo la conexion de la DB
const conexion = require("../db/sequelize.js");
const { DataTypes } = require("sequelize");

// MODELO - ENTIDAD
// Producto -> { id, nombre, categoria, precio, activo, descripcion, imagen }
// id -> autoIncrement: true, unique: true, allowNull: false, primaryKey: true (PARA LAS VENTAS O PEDIDOS)
const ProductoModel = conexion.define("Producto", {
    id: {
        autoIncrement: true,
        type: DataTypes.INTEGER,
        unique: true, 
        primaryKey: true,
        allowNull: false
    },
    nombre: {
        type: DataTypes.STRING,
    },
    categoria: {
        type: DataTypes.STRING,
    },
    precio: {
        type: DataTypes.FLOAT,
    },
    activo: {
        type: DataTypes.BOOLEAN,
        defaultValue: true,
    },
    descripcion: {
        type: DataTypes.STRING,
    },
    imagen: {
        type: DataTypes.STRING,
    }
});

//SINCRONIZAR MODELO CON BD
(async () => {
    await ProductoModel.sync();
})();

//exporto el modelo para usarlo en el service
module.exports = ProductoModel;